import { CONFIG } from '../lib/dados.js'
import { IconSol, IconLua, IconImprimir } from './Icons.jsx'

export default function Cabecalho({ tema, onTema, progresso }) {
  const links = [
    CONFIG.conectar && { href: CONFIG.conectar, texto: 'Conectar', primary: true },
    CONFIG.loja && { href: CONFIG.loja, texto: 'Loja' },
    CONFIG.discord && { href: CONFIG.discord, texto: 'Discord', primary: !CONFIG.conectar },
  ].filter(Boolean)

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-white/[0.07] dark:bg-ink-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#topo" className="flex items-center gap-3">
          <img
            src="./logo.png"
            alt=""
            className="h-9 w-auto"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="flex flex-col leading-tight">
            <b className="font-display text-[15px] font-extrabold tracking-tight">{CONFIG.cidade}</b>
            <small className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{CONFIG.subtitulo}</small>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-2 sm:flex">
            {links.map((l) => (
              <a key={l.texto} href={l.href} target="_blank" rel="noopener" className={l.primary ? 'pill-primary' : 'pill'}>
                {l.texto}
              </a>
            ))}
          </nav>

          <button onClick={() => window.print()} title="Imprimir / salvar em PDF" className="btn-icon">
            <IconImprimir width={17} height={17} />
          </button>
          <button onClick={onTema} title={tema === 'light' ? 'Tema escuro' : 'Tema claro'} className="btn-icon">
            {tema === 'light' ? <IconLua width={17} height={17} /> : <IconSol width={17} height={17} />}
          </button>
        </div>
      </div>

      <div className="h-0.5 w-full">
        <div
          className="h-full bg-gradient-to-r from-brand to-brand-300 transition-[width] duration-150"
          style={{ width: progresso + '%' }}
        />
      </div>
    </header>
  )
}
