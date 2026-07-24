import { PUNICOES_USADAS } from '../lib/dados.js'
import { IconEstrela } from './Icons.jsx'

const CORES = {
  amarelo: 'text-amber-500 dark:text-amber-300',
  laranja: 'text-orange-500 dark:text-orange-300',
  vermelho: 'text-rose-500 dark:text-rose-300',
}

export default function FiltroBar({ filtro, onFiltro, soFav, onSoFav, favoritosQtd, resultado, buscando }) {
  return (
    <div className="no-print sticky top-[57px] z-30 border-b border-slate-200 bg-slate-50/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-ink-950/85">
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3 no-scrollbar sm:px-6">
        <button onClick={() => onFiltro(null)} className={filtro === null ? 'pill pill-on shrink-0' : 'pill shrink-0'}>
          Todas
        </button>

        {PUNICOES_USADAS.map((p) => (
          <button
            key={p.id}
            onClick={() => onFiltro(filtro === p.id ? null : p.id)}
            className={filtro === p.id ? 'pill pill-on shrink-0' : 'pill shrink-0'}
          >
            <span className={filtro === p.id ? 'text-white' : CORES[p.cor]}>●</span>&nbsp;{p.label}
          </button>
        ))}

        <button
          onClick={() => onSoFav(!soFav)}
          disabled={!favoritosQtd && !soFav}
          className={
            (soFav ? 'pill pill-on ' : 'pill ') +
            'shrink-0 disabled:cursor-not-allowed disabled:opacity-40'
          }
          title={favoritosQtd ? 'Mostrar só as favoritas' : 'Você ainda não favoritou nenhuma regra'}
        >
          <IconEstrela width={14} height={14} className={soFav ? 'fill-white' : ''} />
          &nbsp;Favoritas
        </button>

        <span className="ml-auto shrink-0 pl-3 text-xs font-medium muted">
          {buscando || filtro || soFav
            ? `${resultado} ${resultado === 1 ? 'regra' : 'regras'}`
            : ''}
        </span>
      </div>
    </div>
  )
}
