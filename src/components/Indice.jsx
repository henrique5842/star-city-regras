import { IconLista } from './Icons.jsx'

// Índice lateral (vira barra horizontal no celular). "itens" = [{id, numero, nome, qtd}]
export default function Indice({ itens, ativo }) {
  return (
    <aside className="no-print lg:sticky lg:top-[112px] lg:h-fit">
      <div className="mb-3 hidden items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 lg:flex">
        <IconLista width={15} height={15} /> Índice
      </div>

      <nav className="flex gap-1.5 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:overflow-visible lg:pb-0">
        {itens.map((it) => {
          const on = ativo === it.id
          return (
            <a
              key={it.id}
              href={'#' + it.id}
              className={
                'flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-[13.5px] font-semibold transition lg:whitespace-normal ' +
                (on
                  ? 'bg-brand/12 text-slate-900 dark:text-white lg:border-l-2 lg:border-brand lg:rounded-l-none'
                  : 'border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white lg:border-0 lg:border-l-2 lg:border-transparent lg:rounded-l-none')
              }
            >
              <span className={'text-[11px] font-bold tabular-nums ' + (on ? 'text-brand-300' : 'text-slate-500')}>
                {it.numero}
              </span>
              <span className="flex-1">{it.nome}</span>
              {it.qtd != null && (
                <span className="hidden text-[11px] font-medium text-slate-500 lg:inline">{it.qtd}</span>
              )}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
