import { CONFIG, TOTAL_REGRAS, DADOS } from '../lib/dados.js'
import { IconBusca, IconX, IconCheck, IconEscudo } from './Icons.jsx'

export default function Hero({ busca, onBusca, inputRef, aceito, onAceitar, favoritosQtd }) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-slate-200 dark:border-white/[0.07]"
    >
      {/* brilho de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(70% 120% at 80% 0%, rgba(47,111,237,0.22), transparent 60%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
        <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_#4f8cff]" />
          Documento oficial
        </span>

        <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
          Regras do <span className="grad-text">{CONFIG.cidade}</span>
        </h1>

        {CONFIG.aviso && (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed muted sm:text-base">{CONFIG.aviso}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Selo>🕓 Atualizado em {CONFIG.atualizado}</Selo>
          <Selo>📋 {TOTAL_REGRAS} regras em {DADOS.length} categorias</Selo>
          {favoritosQtd > 0 && <Selo>⭐ {favoritosQtd} favoritas</Selo>}
        </div>

        {/* busca */}
        <div className="relative mt-7 max-w-xl">
          <IconBusca className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" width={18} height={18} />
          <input
            ref={inputRef}
            value={busca}
            onChange={(e) => onBusca(e.target.value)}
            type="search"
            placeholder="Buscar regra…  (aperte /)"
            className="field pl-11 pr-11 text-[15px] [&::-webkit-search-cancel-button]:hidden"
          />
          {busca && (
            <button
              onClick={() => onBusca('')}
              title="Limpar"
              className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20"
            >
              <IconX width={14} height={14} />
            </button>
          )}
        </div>

        {/* aceite das regras */}
        <div className="mt-5">
          {aceito ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-[13px] font-semibold text-emerald-600 dark:text-emerald-300">
              <IconCheck width={16} height={16} /> Você marcou que leu as regras em {aceito}
            </span>
          ) : (
            <button
              onClick={onAceitar}
              className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-[13px] font-semibold text-brand-300 transition hover:bg-brand/20"
            >
              <IconEscudo width={16} height={16} /> Li e estou de acordo com as regras
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function Selo({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      {children}
    </span>
  )
}
