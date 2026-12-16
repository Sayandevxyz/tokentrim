export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          TokenTrim by Meterline
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Cut LLM spend without guessing.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Deterministic LLM workload cost auditing across major commercial and
          open-weight inference providers.
        </p>
      </header>
    </main>
  );
}
