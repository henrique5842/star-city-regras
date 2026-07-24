import { useCallback, useEffect, useRef, useState } from 'react'

// Guarda um valor no navegador (localStorage), com fallback silencioso.
export function useLocalStorage(chave, inicial) {
  const [valor, setValor] = useState(() => {
    try {
      const bruto = localStorage.getItem(chave)
      return bruto != null ? JSON.parse(bruto) : inicial
    } catch {
      return inicial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch {
      /* modo privado / storage cheio: ignora */
    }
  }, [chave, valor])

  return [valor, setValor]
}

// Tema claro/escuro. Aplica a classe .dark no <html> e persiste.
export function useTema() {
  const [tema, setTema] = useLocalStorage('sc-tema', 'dark')

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('dark', tema !== 'light')
  }, [tema])

  const alternar = useCallback(() => setTema((t) => (t === 'light' ? 'dark' : 'light')), [setTema])
  return [tema, alternar]
}

// Marca qual seção está visível conforme rola a página.
export function useScrollSpy(ids, offset = 130) {
  const [ativo, setAtivo] = useState(ids[0])

  useEffect(() => {
    let travado = false
    const medir = () => {
      travado = false
      const alvo = window.scrollY + offset
      let atual = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= alvo) atual = id
      }
      setAtivo(atual)
    }
    const onScroll = () => {
      if (travado) return
      travado = true
      requestAnimationFrame(medir)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    medir()
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids, offset])

  return ativo
}

// Progresso de leitura (0 a 100) baseado no scroll da página.
export function useProgressoLeitura() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    let travado = false
    const medir = () => {
      travado = false
      const h = document.documentElement
      const total = h.scrollHeight - h.clientHeight
      setPct(total > 0 ? Math.min(100, Math.round((h.scrollTop / total) * 100)) : 0)
    }
    const onScroll = () => {
      if (travado) return
      travado = true
      requestAnimationFrame(medir)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    medir()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return pct
}

// Toast simples (mensagem some sozinha).
export function useToast() {
  const [msg, setMsg] = useState(null)
  const timer = useRef(null)
  const mostrar = useCallback((texto) => {
    setMsg(texto)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(null), 2600)
  }, [])
  return [msg, mostrar]
}
