import { useEffect, useMemo, useRef, useState } from 'react'
import { DADOS, TOTAL_REGRAS, normalizar } from './lib/dados.js'
import { useTema, useLocalStorage, useScrollSpy, useProgressoLeitura, useToast } from './lib/hooks.js'

import Cabecalho from './components/Cabecalho.jsx'
import Hero from './components/Hero.jsx'
import FiltroBar from './components/FiltroBar.jsx'
import Indice from './components/Indice.jsx'
import Categoria from './components/Categoria.jsx'
import Glossario from './components/Glossario.jsx'
import Rodape from './components/Rodape.jsx'
import { IconBusca, IconTopo } from './components/Icons.jsx'

export default function App() {
  const [tema, alternarTema] = useTema()
  const progresso = useProgressoLeitura()
  const [toast, mostrarToast] = useToast()

  const [busca, setBusca] = useState(() => new URLSearchParams(location.search).get('q') || '')
  const [filtro, setFiltro] = useState(null) // id de punição ou null
  const [soFav, setSoFav] = useState(false)
  const [favoritos, setFavoritos] = useLocalStorage('sc-favoritos', [])
  const [aceito, setAceito] = useLocalStorage('sc-aceito', null)
  const [alvo, setAlvo] = useState(null) // regra destacada por link direto

  const inputRef = useRef(null)

  /* -------- filtragem -------- */
  const termo = busca.trim()
  const buscando = termo.length > 0
  const filtrando = buscando || filtro !== null || soFav

  const catsFiltradas = useMemo(() => {
    const t = normalizar(termo)
    return DADOS.map((cat) => {
      const regras = cat.regras.filter((r) => {
        if (t && !r.busca.includes(t)) return false
        if (filtro && r.punicaoId !== filtro) return false
        if (soFav && !favoritos.includes(r.numero)) return false
        return true
      })
      return regras.length ? { ...cat, regras } : null
    }).filter(Boolean)
  }, [termo, filtro, soFav, favoritos])

  const resultado = catsFiltradas.reduce((n, c) => n + c.regras.length, 0)

  /* -------- índice + scrollspy -------- */
  const idsSecoes = useMemo(() => {
    const ids = catsFiltradas.map((c) => c.id)
    if (!filtrando) ids.push('glossario')
    return ids
  }, [catsFiltradas, filtrando])

  const ativo = useScrollSpy(idsSecoes)

  const itensIndice = useMemo(() => {
    const arr = catsFiltradas.map((c) => ({ id: c.id, numero: c.numero, nome: c.nome, qtd: c.regras.length }))
    if (!filtrando) arr.push({ id: 'glossario', numero: '📖', nome: 'Glossário', qtd: null })
    return arr
  }, [catsFiltradas, filtrando])

  /* -------- sincroniza a busca com a URL (?q=) -------- */
  useEffect(() => {
    const url = new URL(location.href)
    if (termo) url.searchParams.set('q', termo)
    else url.searchParams.delete('q')
    history.replaceState(null, '', url.pathname + url.search + (termo ? '' : location.hash))
  }, [termo])

  /* -------- atalhos de teclado: "/" foca a busca, Esc limpa -------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        setBusca('')
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [setBusca])

  /* -------- abrir a página já numa regra (#regra-2.4) -------- */
  useEffect(() => {
    const irPara = () => {
      const m = location.hash.match(/^#regra-(.+)$/)
      if (!m) return
      const num = decodeURIComponent(m[1])
      const el = document.getElementById('regra-' + num)
      if (!el) return
      el.scrollIntoView({ block: 'center' })
      setAlvo(num)
      setTimeout(() => setAlvo((a) => (a === num ? null : a)), 2600)
    }
    // espera o primeiro render pintar as regras
    const id = setTimeout(irPara, 60)
    window.addEventListener('hashchange', irPara)
    return () => {
      clearTimeout(id)
      window.removeEventListener('hashchange', irPara)
    }
  }, [])

  /* -------- ações -------- */
  function toggleFavorito(num) {
    setFavoritos((f) => (f.includes(num) ? f.filter((x) => x !== num) : [...f, num]))
  }

  async function copiarLink(num) {
    const link = location.origin + location.pathname + '#regra-' + num
    history.replaceState(null, '', '#regra-' + num)
    setAlvo(num)
    setTimeout(() => setAlvo((a) => (a === num ? null : a)), 2600)

    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(link)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      const tmp = document.createElement('textarea')
      tmp.value = link
      tmp.style.position = 'fixed'
      tmp.style.opacity = '0'
      document.body.appendChild(tmp)
      tmp.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      tmp.remove()
    }
    mostrarToast(ok ? `Link da regra ${num} copiado!` : `O link é: ${link}`)
  }

  function aceitar() {
    const hoje = new Date().toLocaleDateString('pt-BR')
    setAceito(hoje)
    mostrarToast('Obrigado! Bom jogo. 🎮')
  }

  function limparTudo() {
    setBusca('')
    setFiltro(null)
    setSoFav(false)
  }

  const favoritosValidos = favoritos.length

  return (
    <>
      <Cabecalho tema={tema} onTema={alternarTema} progresso={progresso} />

      <Hero
        busca={busca}
        onBusca={setBusca}
        inputRef={inputRef}
        aceito={aceito}
        onAceitar={aceitar}
        favoritosQtd={favoritosValidos}
      />

      <FiltroBar
        filtro={filtro}
        onFiltro={setFiltro}
        soFav={soFav}
        onSoFav={setSoFav}
        favoritosQtd={favoritosValidos}
        resultado={resultado}
        buscando={buscando}
      />

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-24 pt-8 sm:px-6 lg:grid-cols-[240px_1fr]">
        <Indice itens={itensIndice} ativo={ativo} />

        <div className="min-w-0">
          {resultado === 0 ? (
            <div className="card flex flex-col items-center gap-3 px-6 py-20 text-center">
              <IconBusca width={30} height={30} className="text-slate-400" />
              <div className="text-lg font-bold">Nenhuma regra encontrada</div>
              <p className="text-sm muted">
                {soFav && !favoritosValidos
                  ? 'Você ainda não favoritou nenhuma regra. Toque na ⭐ de uma regra.'
                  : 'Tente outra palavra ou remova os filtros.'}
              </p>
              <button onClick={limparTudo} className="pill-primary mt-1">
                Ver todas as regras
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-12">
              {catsFiltradas.map((cat) => (
                <Categoria
                  key={cat.id}
                  cat={cat}
                  termo={termo}
                  favoritos={favoritos}
                  onFavorito={toggleFavorito}
                  onCopiar={copiarLink}
                  alvo={alvo}
                />
              ))}

              {!filtrando && <Glossario />}
            </div>
          )}
        </div>
      </main>

      <Rodape />

      {/* voltar ao topo */}
      {progresso > 8 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Voltar ao topo"
          className="no-print fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-600 text-white shadow-lg shadow-brand-600/40 transition hover:-translate-y-0.5"
        >
          <IconTopo width={18} height={18} />
        </button>
      )}

      {/* toast */}
      {toast && (
        <div className="no-print fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-up rounded-xl border border-slate-200 border-l-4 border-l-emerald-500 bg-white px-5 py-3 text-[13.5px] font-semibold shadow-2xl dark:border-white/10 dark:border-l-emerald-500 dark:bg-ink-850">
          {toast}
        </div>
      )}

      {/* atalho de rodapé para leitores de tela / referência */}
      <p className="sr-only">Total de {TOTAL_REGRAS} regras.</p>
    </>
  )
}
