import { partesDestacadas } from '../lib/dados.js'

// Mostra o texto com o termo buscado destacado em <mark>.
export default function Realce({ texto, termo }) {
  const partes = partesDestacadas(texto, termo)
  return (
    <>
      {partes.map((p, i) => (p.marca ? <mark key={i}>{p.texto}</mark> : <span key={i}>{p.texto}</span>))}
    </>
  )
}
