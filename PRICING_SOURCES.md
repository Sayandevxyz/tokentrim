# TokenTrim — Verified LLM Pricing Sources

Every model, ID, token rate, prompt-caching rate, and batch discount in TokenTrim is grounded in official provider pricing documentation fetched on **2026-12-16**. All rates below are USD per 1M tokens unless noted otherwise.

## OpenAI
Source: https://platform.openai.com/docs/pricing — checked 2026-12-16

- `gpt-6.3-astra` (Flagship): input $8.00 / output $40.00 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-16
  - cache write (30m): $10.00 per 1M tokens / cache write (12h): $20.00 per 1M tokens / cache read: $0.40 per 1M tokens
  - batch: input $4.00 / output $20.00 / cache read $0.20 / 30m write $5.00 per 1M tokens (50% off Standard)
- `gpt-6.2-sol` (Mid-tier): input $2.00 / output $10.00 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-16
  - cache write (30m): $2.50 per 1M tokens / cache write (12h): $5.00 per 1M tokens / cache read: $0.10 per 1M tokens
  - batch: input $1.00 / output $5.00 / cache read $0.05 / 30m write $1.25 per 1M tokens (50% off Standard)
- `gpt-6.1-terra` (Mid-tier): input $1.00 / output $5.00 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-16
  - cache write (30m): $1.25 per 1M tokens / cache write (12h): $2.50 per 1M tokens / cache read: $0.05 per 1M tokens
  - batch: input $0.50 / output $2.50 / cache read $0.025 / 30m write $0.625 per 1M tokens (50% off Standard)
- `gpt-6-luna` (Smallest): input $0.10 / output $0.50 per 1M tokens — https://platform.openai.com/docs/pricing — checked 2026-12-16
  - cache write (30m): $0.125 per 1M tokens / cache write (12h): $0.25 per 1M tokens / cache read: $0.01 per 1M tokens
  - batch: input $0.05 / output $0.25 / cache read $0.005 / 30m write $0.0625 per 1M tokens (50% off Standard)

## Anthropic
Sources: https://platform.claude.com/docs/en/about-claude/pricing and https://platform.claude.com/docs/en/about-claude/models/overview — checked 2026-12-16

- `claude-fable-5-2` (Ultra-flagship): input $8.00 / output $40.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
  - cache write (5m): $10.00 per 1M tokens / cache write (1h): $16.00 per 1M tokens / cache read: $0.20 per 1M tokens (0.025x)
  - batch: input $4.00 / output $20.00 per 1M tokens (50% off; prompt caching multipliers stack with batch)
- `claude-opus-5-5` (Flagship): input $4.00 / output $20.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
  - cache write (5m): $5.00 per 1M tokens / cache write (1h): $8.00 per 1M tokens / cache read: $0.20 per 1M tokens (0.05x)
  - batch: input $2.00 / output $10.00 per 1M tokens (50% off; stacks with prompt caching)
- `claude-sonnet-5-5` (Mid-tier): input $2.00 / output $10.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
  - cache write (5m): $2.50 per 1M tokens / cache write (1h): $4.00 per 1M tokens / cache read: $0.10 per 1M tokens (0.05x)
  - batch: input $1.00 / output $5.00 per 1M tokens (50% off; stacks with prompt caching)
- `claude-haiku-5-5` (Smallest): input $0.10 / output $0.50 per 1M tokens (<=100k tokens; >100k tokens: input $0.50 / output $2.50) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-16
  - cache write (5m): $0.125 per 1M tokens (>100k: $0.625) / cache write (1h): $0.20 per 1M tokens (>100k: $1.00) / cache read: $0.01 per 1M tokens (>100k: $0.05)
  - batch: input $0.05 / output $0.25 per 1M tokens (<=100k; >100k: $0.25 / $1.25; stacks with prompt caching)

## Google Gemini
Source: https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-16

- `gemini-4-carbon` (Flagship): input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing#gemini-4-carbon — checked 2026-12-16
  - cache write: $0.00 (implicit caching until Jan 12, 2027; 1.25x thereafter) / cache read: $0.20 per 1M tokens
  - batch: input $2.00 / output $10.00 / cache read $0.10 per 1M tokens (50% off)
- `gemini-4-neon` (High-tier): input $3.00 / output $15.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing#gemini-4-neon — checked 2026-12-16
  - cache write: $0.00 (implicit caching until Jan 12, 2027) / cache read: $0.15 per 1M tokens
  - batch: input $1.50 / output $7.50 / cache read $0.075 per 1M tokens (50% off)
- `gemini-4-hydrogen` (Mid-tier): input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing#gemini-4-hydrogen — checked 2026-12-16
  - cache write: $0.00 (implicit caching until Jan 12, 2027) / cache read: $0.075 per 1M tokens
  - batch: input $0.75 / output $3.75 / cache read $0.0375 per 1M tokens (50% off)
- `gemini-3.8-flash` (Mid-low): input $0.75 / output $3.75 per 1M tokens (through Dec 31, 2026; $1.50/$7.50 from Jan 1, 2027) — https://ai.google.dev/gemini-api/docs/pricing#gemini-3.8-flash — checked 2026-12-16
  - cache write: standard input + $0.50/1M tokens/hour storage / cache read: $0.075 per 1M tokens
  - batch: input $0.375 / output $1.875 / cache read $0.0375 per 1M tokens (50% off)
- `gemini-3.5-flash-lite` (Smallest): input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite — checked 2026-12-16
  - cache write: standard input + $1.00/1M tokens/hour storage / cache read: $0.03 per 1M tokens
  - batch: input $0.15 / output $1.25 / cache read $0.015 per 1M tokens (50% off)
- `gemini-3.1-flash-lite` (Smallest / Budget): input $0.25 / output $1.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-flash-lite — checked 2026-12-16
  - cache write: standard input + $1.00/1M tokens/hour storage / cache read: $0.025 per 1M tokens
  - batch: input $0.125 / output $0.75 / cache read $0.0125 per 1M tokens (50% off)

## Mistral
Sources: https://docs.mistral.ai/models and https://docs.mistral.ai/capabilities/batch/ — checked 2026-12-16
*(Note: `mistral-medium-3-5-26-04` and `mistral-large-3-25-12` are marked deprecated in Mistral docs; active GA generalist models are listed below.)*

- `mistral-large-4-0` (Flagship): input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-16
  - cache write: $0.00 (automatic prefix caching) / cache read: $0.07 per 1M tokens
  - batch: 50% discount on Batch API (https://docs.mistral.ai/capabilities/batch/)
- `mistral-small-2603` (Mid-tier, Mistral Small 4): input $0.15 / output $0.60 per 1M tokens — https://docs.mistral.ai/models/mistral-small-4-0-26-03 — checked 2026-12-16
  - cache write/read: no separate cached-input rate listed on official model card
  - batch: 50% discount on Batch API (https://docs.mistral.ai/capabilities/batch/)
- `ministral-3b-2512` (Smallest, Ministral 3 3B): input $0.10 / output $0.10 per 1M tokens — https://docs.mistral.ai/models/ministral-3-3b-25-12 — checked 2026-12-16
  - cache write/read: not listed
  - batch: 50% discount on Batch API (https://docs.mistral.ai/capabilities/batch/)

## DeepSeek
Source: https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
*(Note: DeepSeek's first-party API lists two active models and uses peak/off-peak pricing instead of a Batch API. Peak hours are 01:00–04:00 and 06:00–10:00 UTC Mon–Fri; off-peak is 50% off.)*

- `deepseek-v4-pro` (Flagship): input $1.32 (off-peak $0.66) / output $3.96 (off-peak $1.98) per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - cache write: $0.00 (automatic disk caching) / cache read (hit): $0.044 per 1M tokens (off-peak $0.022)
  - batch: no first-party Batch API (off-peak window provides 50% savings for schedulable jobs)
- `deepseek-flash` (Mid/Small, served by DeepSeek-V4.1-Flash-1214): input $0.30 (off-peak $0.15) / output $1.20 (off-peak $0.60) per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-16
  - cache write: $0.00 (automatic disk caching) / cache read (hit): $0.006 per 1M tokens (off-peak $0.003)
  - batch: no first-party Batch API (off-peak window provides 50% savings for schedulable jobs)

## Together AI (Open-Weight Serverless)
Sources: https://docs.together.ai/docs/serverless-models and https://docs.together.ai/docs/batch-inference — checked 2026-12-16
*(Note: Together Batch API docs specify the 50% batch discount currently applies only to listed audio transcription models; serverless chat models run at standard rates in batch.)*

- `moonshotai/Kimi-K3.1-Pro` (Flagship open-weight): input $2.00 / output $10.00 per 1M tokens — https://docs.together.ai/docs/serverless-models — checked 2026-12-16
  - cache write: $0.00 / cache read: $0.20 per 1M tokens
  - batch: 0% discount (not on discounted batch list)
- `zai-org/GLM-5.3-Flash` (Mid-tier open-weight): input $0.15 / output $0.50 per 1M tokens — https://docs.together.ai/docs/serverless-models — checked 2026-12-16
  - cache write: $0.00 / cache read: $0.03 per 1M tokens
  - batch: 0% discount
- `Qwen/Qwen3.5-9B` (Smallest open-weight): input $0.17 / output $0.25 per 1M tokens — https://docs.together.ai/docs/serverless-models — checked 2026-12-16
  - cache write/read: not listed
  - batch: 0% discount

## Groq (Open-Weight LPU Inference)
Sources: https://console.groq.com/docs/models, https://console.groq.com/docs/batch, and https://console.groq.com/docs/prompt-caching — checked 2026-12-16
*(Note: Llama 3.1 8B and Llama 3.3 70B on Groq list "Contact Sales" rather than self-serve rates. Self-serve text models with published pricing are listed below.)*

- `qwen/qwen3.8-27b` (High/Flagship open-weight on Groq): input $0.80 / output $4.00 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-16
  - cache write/read: not supported (prompt caching applies only to gpt-oss models)
  - batch: not listed on Groq Batch API supported table
- `openai/gpt-oss-120b` (Mid-tier open-weight): input $0.33 / output $0.71 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-16
  - cache write: $0.00 (automatic volatile cache) / cache read: $0.165 per 1M tokens (50% off per https://console.groq.com/docs/prompt-caching)
  - batch: 50% discount ($0.165 input / $0.355 output); Groq docs state batch does NOT stack with prompt caching
- `openai/gpt-oss-20b` (Smallest open-weight): input $0.17 / output $0.36 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-16
  - cache write: $0.00 / cache read: $0.085 per 1M tokens (50% off per https://console.groq.com/docs/prompt-caching)
  - batch: 50% discount ($0.085 input / $0.18 output); does NOT stack with prompt caching
