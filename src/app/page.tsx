import { MODEL_CATALOG } from "@/lib/models";

export default function Home() {
  const providerCount = new Set(MODEL_CATALOG.map((m) => m.provider)).size;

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
          Deterministic workload cost auditing across {providerCount} providers
          and {MODEL_CATALOG.length} source-verified Dec 2026 models.
        </p>
      </header>
      <section
        aria-label="Catalog overview"
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
      >
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Verified Model &amp; Pricing Catalog
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Active TokenTrim models and standard per-1M token pricing
            </caption>
            <thead>
              <tr className="border-b border-zinc-200 text-xs uppercase text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th scope="col" className="py-2 pr-4">Provider</th>
                <th scope="col" className="py-2 pr-4">Model</th>
                <th scope="col" className="py-2 pr-4">Tier</th>
                <th scope="col" className="py-2 pr-4">Input / 1M</th>
                <th scope="col" className="py-2 pr-4">Output / 1M</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {MODEL_CATALOG.map((model) => (
                <tr key={model.id}>
                  <td className="py-2 pr-4 font-medium">{model.providerLabel}</td>
                  <td className="py-2 pr-4 font-mono text-xs">{model.displayName}</td>
                  <td className="py-2 pr-4 capitalize">{model.tier}</td>
                  <td className="py-2 pr-4 font-mono">${model.inputPer1M.toFixed(2)}</td>
                  <td className="py-2 pr-4 font-mono">${model.outputPer1M.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
