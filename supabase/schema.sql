-- TokenTrim by Meterline — Supabase Postgres Schema
-- Note: Server routes access these tables via SUPABASE_SERVICE_ROLE_KEY.
-- Public report reads (/r/[slug]) query ONLY `reports` and never include `leads`.

create extension if not exists pgcrypto;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  workload_json jsonb not null,
  report_json jsonb not null,
  current_monthly_spend numeric(12, 2) not null,
  optimised_monthly_spend numeric(12, 2) not null,
  monthly_savings numeric(12, 2) not null,
  annual_savings numeric(12, 2) not null,
  savings_tier text not null check (savings_tier in ('high', 'moderate', 'efficient')),
  created_at timestamptz not null default now()
);

create index if not exists reports_slug_idx on public.reports (slug);
create index if not exists reports_created_at_idx on public.reports (created_at desc);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  report_id uuid references public.reports (id) on delete cascade,
  email text not null,
  company text,
  role text,
  spend_band text,
  intent text not null default 'report' check (intent in ('report', 'price_drop_alert', 'meterline_demo')),
  created_at timestamptz not null default now()
);

create index if not exists leads_report_id_idx on public.leads (report_id);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

create table if not exists public.rate_limits (
  key text primary key,
  count integer not null default 1,
  window_start timestamptz not null default now()
);

create table if not exists public.ai_spend_daily (
  spend_date date primary key,
  estimated_usd numeric(10, 6) not null default 0,
  request_count integer not null default 0,
  updated_at timestamptz not null default now()
);

-- Enable RLS and deny anon access by default (server routes use service role key;
-- public reports are fetched via server component / service role omitting PII).
alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.rate_limits enable row level security;
alter table public.ai_spend_daily enable row level security;

-- Atomic sliding-window rate limiter RPC
create or replace function public.check_and_increment_rate_limit(
  p_key text,
  p_window_seconds integer,
  p_max_count integer
)
returns table (allowed boolean, current_count integer, retry_after_seconds integer)
language plpgsql
security definer
as $$
declare
  v_now timestamptz := now();
  v_row public.rate_limits%rowtype;
  v_elapsed numeric;
begin
  select * into v_row from public.rate_limits where key = p_key for update;

  if not found then
    insert into public.rate_limits (key, count, window_start)
    values (p_key, 1, v_now)
    on conflict (key) do update set
      count = case
        when extract(epoch from (v_now - public.rate_limits.window_start)) >= p_window_seconds then 1
        else public.rate_limits.count + 1
      end,
      window_start = case
        when extract(epoch from (v_now - public.rate_limits.window_start)) >= p_window_seconds then v_now
        else public.rate_limits.window_start
      end
    returning * into v_row;

    return query select true, v_row.count, 0;
    return;
  end if;

  v_elapsed := extract(epoch from (v_now - v_row.window_start));
  if v_elapsed >= p_window_seconds then
    update public.rate_limits
    set count = 1, window_start = v_now
    where key = p_key
    returning * into v_row;
    return query select true, v_row.count, 0;
    return;
  end if;

  if v_row.count >= p_max_count then
    return query select false, v_row.count, greatest(1, ceil(p_window_seconds - v_elapsed)::integer);
    return;
  end if;

  update public.rate_limits
  set count = v_row.count + 1
  where key = p_key
  returning * into v_row;

  return query select true, v_row.count, 0;
end;
$$;

-- Atomic daily AI spend reservation RPC (hard cap below $5/day)
create or replace function public.reserve_ai_spend(
  p_spend_date date,
  p_estimated_cost_usd numeric,
  p_daily_cap_usd numeric
)
returns table (allowed boolean, total_usd numeric, cap_usd numeric)
language plpgsql
security definer
as $$
declare
  v_row public.ai_spend_daily%rowtype;
begin
  insert into public.ai_spend_daily (spend_date, estimated_usd, request_count, updated_at)
  values (p_spend_date, 0, 0, now())
  on conflict (spend_date) do nothing;

  select * into v_row from public.ai_spend_daily where spend_date = p_spend_date for update;

  if (v_row.estimated_usd + p_estimated_cost_usd) > p_daily_cap_usd then
    return query select false, v_row.estimated_usd, p_daily_cap_usd;
    return;
  end if;

  update public.ai_spend_daily
  set estimated_usd = v_row.estimated_usd + p_estimated_cost_usd,
      request_count = v_row.request_count + 1,
      updated_at = now()
  where spend_date = p_spend_date
  returning * into v_row;

  return query select true, v_row.estimated_usd, p_daily_cap_usd;
end;
$$;
