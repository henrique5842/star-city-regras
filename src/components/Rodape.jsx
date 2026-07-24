import { CONFIG } from '../lib/dados.js'

export default function Rodape() {
  const links = [
    CONFIG.discord && { href: CONFIG.discord, texto: 'Discord' },
    CONFIG.loja && { href: CONFIG.loja, texto: 'Loja' },
    CONFIG.conectar && { href: CONFIG.conectar, texto: 'Conectar' },
  ].filter(Boolean)

  return (
    <footer className="no-print border-t border-slate-200 dark:border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <img src="./logo.png" alt="" className="h-7 w-auto opacity-80" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <span className="text-xs text-slate-500">
            © {new Date().getFullYear()} {CONFIG.cidade} — servidor independente, sem vínculo com a Rockstar Games.
          </span>
        </div>
        <nav className="flex flex-wrap gap-5">
          {links.map((l) => (
            <a key={l.texto} href={l.href} target="_blank" rel="noopener" className="text-[13px] font-semibold muted hover:text-brand">
              {l.texto}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
