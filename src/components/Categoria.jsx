import Regra from './Regra.jsx'
import Realce from './Realce.jsx'

export default function Categoria({ cat, termo, favoritos, onFavorito, onCopiar, alvo }) {
  return (
    <section id={cat.id} className="scroll-mt-28">
      <div className="mb-1.5 flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-gradient-to-br from-brand/20 to-brand-600/5 text-lg">
          {cat.icone}
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          <Realce texto={cat.nome} termo={termo} />
        </h2>
      </div>
      {cat.descricao && <p className="mb-4 pl-[52px] text-sm muted">{cat.descricao}</p>}

      <div className="flex flex-col gap-2.5">
        {cat.regras.map((r) => (
          <Regra
            key={r.numero}
            regra={r}
            termo={termo}
            favorito={favoritos.includes(r.numero)}
            onFavorito={onFavorito}
            onCopiar={onCopiar}
            alvo={alvo === r.numero}
          />
        ))}
      </div>
    </section>
  )
}
