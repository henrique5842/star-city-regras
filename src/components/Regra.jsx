import Realce from './Realce.jsx'
import { IconEstrela, IconLink } from './Icons.jsx'

const COR_PUN = {
  amarelo: 'border-amber-400/40 bg-amber-400/10 text-amber-600 dark:text-amber-300',
  laranja: 'border-orange-400/40 bg-orange-400/10 text-orange-600 dark:text-orange-300',
  vermelho: 'border-rose-400/40 bg-rose-400/10 text-rose-600 dark:text-rose-300',
}

export default function Regra({ regra, termo, favorito, onFavorito, onCopiar, alvo }) {
  return (
    <article
      id={'regra-' + regra.numero}
      className={
        'card group flex scroll-mt-28 gap-4 p-4 transition sm:p-5 ' +
        (alvo ? 'ring-2 ring-brand' : 'hover:border-slate-300 dark:hover:border-white/15')
      }
    >
      <button
        onClick={() => onCopiar(regra.numero)}
        title="Copiar o link desta regra"
        className="h-fit shrink-0 rounded-lg border border-brand/25 bg-brand/10 px-2.5 py-1.5 font-display text-[13px] font-bold tabular-nums text-brand-300 transition hover:bg-brand/25 hover:text-white"
      >
        {regra.numero}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-semibold leading-snug sm:text-base">
            <Realce texto={regra.titulo} termo={termo} />
            {regra.novo && (
              <span className="ml-2 rounded-full bg-brand/20 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-brand-300">
                novo
              </span>
            )}
          </h3>

          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => onFavorito(regra.numero)}
              title={favorito ? 'Remover dos favoritos' : 'Favoritar'}
              className={
                'grid h-8 w-8 place-items-center rounded-full transition ' +
                (favorito
                  ? 'text-amber-400 animate-pop'
                  : 'text-slate-400 opacity-0 hover:text-amber-400 focus:opacity-100 group-hover:opacity-100')
              }
            >
              <IconEstrela width={17} height={17} className={favorito ? 'fill-amber-400' : ''} />
            </button>
            <button
              onClick={() => onCopiar(regra.numero)}
              title="Copiar link"
              className="grid h-8 w-8 place-items-center rounded-full text-slate-400 opacity-0 transition hover:text-slate-900 focus:opacity-100 group-hover:opacity-100 dark:hover:text-white"
            >
              <IconLink width={16} height={16} />
            </button>
          </div>
        </div>

        {regra.detalhe && (
          <p className="mt-1.5 text-[14px] leading-relaxed muted">
            <Realce texto={regra.detalhe} termo={termo} />
          </p>
        )}

        {regra.punicao && (
          <span className={'mt-3 inline-block rounded-full border px-3 py-1 text-[11px] font-bold ' + COR_PUN[regra.punicao.cor]}>
            {regra.punicao.label}
          </span>
        )}
      </div>
    </article>
  )
}
