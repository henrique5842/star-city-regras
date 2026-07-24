import { GLOSSARIO } from '../lib/dados.js'

export default function Glossario() {
  return (
    <section id="glossario" className="mt-14 scroll-mt-28 border-t border-slate-200 pt-10 dark:border-white/[0.07]">
      <div className="mb-1.5 flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-gradient-to-br from-brand/20 to-brand-600/5 text-lg">
          📖
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight">Glossário</h2>
      </div>
      <p className="mb-4 pl-[52px] text-sm muted">Os termos que aparecem nas regras, explicados.</p>

      <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {GLOSSARIO.map((g) => (
          <div key={g.termo} className="card p-4">
            <dt className="text-sm font-bold text-brand-300">{g.termo}</dt>
            <dd className="mt-0.5 text-[13.5px] muted">{g.significado}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
