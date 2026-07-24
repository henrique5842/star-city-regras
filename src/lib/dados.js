import { CONFIG, PUNICOES, CATEGORIAS, GLOSSARIO } from '../data/regras.js'

export { CONFIG, PUNICOES, GLOSSARIO }

// tira acento para a busca achar "veiculo" quando o texto tem "veículo".
// mantém o tamanho do texto igual, o que o destaque da busca depende.
const ACENTOS = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g')
export function normalizar(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(ACENTOS, '')
}

export function slug(s) {
  return normalizar(s)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Numera as regras (1.1, 1.2, ...) e cria o texto de busca de cada uma.
export const DADOS = CATEGORIAS.map((cat, ci) => {
  const numeroCat = ci + 1
  return {
    numero: numeroCat,
    icone: cat.icone || '•',
    nome: cat.nome,
    descricao: cat.descricao || '',
    id: slug(cat.nome) || 'cat-' + numeroCat,
    regras: (cat.regras || []).map((r, ri) => {
      const pun = PUNICOES[r.punicao] || null
      return {
        numero: numeroCat + '.' + (ri + 1),
        titulo: r.titulo,
        detalhe: r.detalhe || '',
        novo: !!r.novo,
        punicaoId: r.punicao || null,
        punicao: pun,
        catNome: cat.nome,
        catIcone: cat.icone,
        busca: normalizar([r.titulo, r.detalhe, pun && pun.label, cat.nome].join(' ')),
      }
    }),
  }
})

export const TOTAL_REGRAS = DADOS.reduce((n, c) => n + c.regras.length, 0)

// lista de punições que realmente aparecem em alguma regra, da mais leve à mais grave
export const PUNICOES_USADAS = Object.entries(PUNICOES)
  .filter(([id]) => DADOS.some((c) => c.regras.some((r) => r.punicaoId === id)))
  .sort((a, b) => a[1].peso - b[1].peso)
  .map(([id, p]) => ({ id, ...p }))

// Destaca o termo buscado dentro do texto (devolve partes para o React renderizar).
export function partesDestacadas(texto, termo) {
  const t = normalizar(termo)
  if (!t) return [{ marca: false, texto }]

  const alvo = normalizar(texto)
  const partes = []
  let i = 0
  while (true) {
    const at = alvo.indexOf(t, i)
    if (at === -1) {
      partes.push({ marca: false, texto: texto.slice(i) })
      break
    }
    if (at > i) partes.push({ marca: false, texto: texto.slice(i, at) })
    partes.push({ marca: true, texto: texto.slice(at, at + t.length) })
    i = at + t.length
  }
  return partes
}
