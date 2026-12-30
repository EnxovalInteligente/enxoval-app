// Lotes de códigos individuais (dados de teste, guardados no navegador).
// Painel e app da sócia leem o mesmo lugar, para dar para testar os dois lados:
// a sócia pega um código, o painel mostra um código a menos.
import { CUPONS } from './exemplo'

export type StatusLote = 'teste' | 'no-ar' | 'pausado' | 'vencido'
export type Entrega = { codigo: string; socia: string; em: string }
export type Lote = {
  id: string; marca: string; sigla: string; desconto: string; onde: string
  validade: string // AAAA-MM-DD
  informada: number // quantidade que a marca disse que mandou
  codigos: string[] // ainda não entregues
  entregues: Entrega[]
  status: StatusLote
  testes?: Record<string, 'ok' | 'falhou'>
  criadoEm: string
}
export type Motivo = 'invalido' | 'desconto' | 'esgotado' | 'outro'
export type Pedido = {
  id: string; loteId: string; marca: string; codigo: string; socia: string
  motivo: Motivo; texto: string; em: string; resolvido: boolean
}
type Base = { lotes: Lote[]; pedidos: Pedido[]; meus: Record<string, string> }

export const MOTIVOS: Record<Motivo, string> = {
  invalido: 'O site disse que o código é inválido',
  desconto: 'O desconto veio diferente',
  esgotado: 'O site disse que o código já foi usado',
  outro: 'Outra coisa',
}
export const SOCIA_TESTE = 'Mariana (você, no teste)'
const CHAVE = 'enxoval-teste-cupons-v2'
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function gerar(prefixo: string, n: number, semente: number) {
  let x = semente >>> 0
  const r = () => { // mulberry32
    x = (x + 0x6d2b79f5) >>> 0
    let t = Math.imul(x ^ (x >>> 15), 1 | x)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return (t ^ (t >>> 14)) >>> 0
  }
  return Array.from({ length: n }, () => prefixo + '-' + Array.from({ length: 6 }, () => LETRAS[r() % LETRAS.length]).join(''))
}
function emDias(d: number) {
  const t = new Date(); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10)
}

function inicial(): Base {
  const nomes = ['Ana', 'Bruna', 'Carla', 'Daniela', 'Fernanda', 'Juliana', 'Larissa', 'Paula']
  const lotes: Lote[] = CUPONS.map((c, i) => {
    const total = c.total ?? 200
    const usados = c.resgatados ?? 40 + i * 7
    const todos = gerar(c.marca.slice(0, 4).toUpperCase(), total, 7 + i * 31)
    return {
      id: c.id, marca: c.marca, sigla: c.sigla, desconto: c.valor, onde: c.onde,
      validade: emDias(Math.max(1, Math.ceil(c.horas / 24))), informada: total,
      codigos: todos.slice(usados),
      entregues: todos.slice(0, usados).map((codigo, k) => ({ codigo, socia: nomes[k % nomes.length], em: emDias(-(k % 6)) })),
      status: 'no-ar', criadoEm: emDias(-6),
    }
  })
  const r = lotes[1]
  const pedidos: Pedido[] = [
    { id: 'p1', loteId: r.id, marca: r.marca, codigo: r.entregues[3].codigo, socia: 'Bruna', motivo: 'invalido', texto: 'Colei no carrinho e apareceu cupom inválido.', em: emDias(0), resolvido: false },
    { id: 'p2', loteId: r.id, marca: r.marca, codigo: r.entregues[5].codigo, socia: 'Juliana', motivo: 'desconto', texto: 'Deu 10% e não 30%.', em: emDias(-1), resolvido: true },
  ]
  return { lotes, pedidos, meus: {} }
}

export function ler(): Base {
  try { const s = localStorage.getItem(CHAVE); if (s) return JSON.parse(s) } catch { /* sem armazenamento */ }
  const b = inicial(); gravar(b); return b
}
function gravar(b: Base) {
  try { localStorage.setItem(CHAVE, JSON.stringify(b)) } catch { /* sem armazenamento */ }
}
export function zerarTeste() { gravar(inicial()) }

export function lote(id: string) { return ler().lotes.find((l) => l.id === id) }
export function meuCodigo(loteId: string) { return ler().meus[loteId] }

// Sócia toca em "Pegar meu código": sai um código do lote, registrado no nome dela.
// Um por sócia em cada lote; o código não volta para a fila.
export function pegarCodigo(loteId: string): string | null {
  const b = ler()
  if (b.meus[loteId]) return b.meus[loteId]
  const l = b.lotes.find((x) => x.id === loteId)
  if (!l || l.status !== 'no-ar' || !l.codigos.length) return null
  const codigo = l.codigos.shift()!
  l.entregues.unshift({ codigo, socia: SOCIA_TESTE, em: emDias(0) })
  b.meus[loteId] = codigo
  gravar(b); return codigo
}

export function pedirAjuda(loteId: string, motivo: Motivo, texto: string) {
  const b = ler()
  const l = b.lotes.find((x) => x.id === loteId)
  if (!l) return
  b.pedidos.unshift({ id: 'p' + Date.now(), loteId, marca: l.marca, codigo: b.meus[loteId] || '', socia: SOCIA_TESTE, motivo, texto, em: emDias(0), resolvido: false })
  gravar(b)
}

export function mudarStatus(loteId: string, status: StatusLote) {
  const b = ler(); const l = b.lotes.find((x) => x.id === loteId)
  if (l) { l.status = status; gravar(b) }
}
export function marcarTeste(loteId: string, codigo: string, r: 'ok' | 'falhou') {
  const b = ler(); const l = b.lotes.find((x) => x.id === loteId)
  if (l) { l.testes = { ...(l.testes || {}), [codigo]: r }; gravar(b) }
}
export function resolverPedido(id: string, resolvido = true) {
  const b = ler(); const p = b.pedidos.find((x) => x.id === id)
  if (p) { p.resolvido = resolvido; gravar(b) }
}
// Suporte troca o código: o antigo fica marcado no pedido, a sócia recebe outro do mesmo lote.
export function trocarCodigo(pedidoId: string): string | null {
  const b = ler(); const p = b.pedidos.find((x) => x.id === pedidoId)
  const l = p && b.lotes.find((x) => x.id === p.loteId)
  if (!p || !l || !l.codigos.length) return null
  const novo = l.codigos.shift()!
  l.entregues.unshift({ codigo: novo, socia: p.socia, em: emDias(0) })
  if (p.socia === SOCIA_TESTE) b.meus[l.id] = novo
  p.resolvido = true; p.texto += ` [Suporte enviou outro código: ${novo}]`
  gravar(b); return novo
}

// Conferência da planilha antes de o lote existir.
export type Conferencia = {
  lidos: number; validos: string[]; vazias: number; repetidos: string[]; jaUsados: string[]
  estranhos: string[]; difQuantidade: boolean; vencido: boolean
}
export function conferir(texto: string, marca: string, informada: number, validade: string): Conferencia {
  const linhas = texto.split(/\r?\n/)
  if (/^\s*c[oó]digo/i.test(linhas[0] || '')) linhas.shift() // cabeçalho do modelo
  while (linhas.length && !linhas[linhas.length - 1].trim()) linhas.pop() // fim do arquivo não conta
  const vistos = new Set<string>(); const repetidos: string[] = []; const estranhos: string[] = []; const validos: string[] = []
  let vazias = 0
  const existentes = new Set(ler().lotes.filter((l) => l.marca.toLowerCase() === marca.toLowerCase()).flatMap((l) => [...l.codigos, ...l.entregues.map((e) => e.codigo)]))
  const jaUsados: string[] = []
  for (const bruta of linhas) {
    const c = bruta.split(/[;,\t]/)[0].trim().toUpperCase()
    if (!c) { vazias++; continue }
    if (!/^[A-Z0-9-]{4,30}$/.test(c)) { estranhos.push(c); continue }
    if (vistos.has(c)) { repetidos.push(c); continue }
    if (existentes.has(c)) { jaUsados.push(c); continue }
    vistos.add(c); validos.push(c)
  }
  return {
    lidos: validos.length + repetidos.length + estranhos.length + jaUsados.length, validos, vazias, repetidos, jaUsados, estranhos,
    difQuantidade: informada > 0 && validos.length !== informada,
    vencido: !validade || validade < new Date().toISOString().slice(0, 10),
  }
}

export function criarLote(d: { marca: string; desconto: string; onde: string; validade: string; informada: number; codigos: string[] }): string {
  const b = ler()
  const id = d.marca.toLowerCase().replace(/[^a-z0-9]/g, '') + '-' + Date.now().toString(36)
  const sigla = d.marca.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'MA'
  b.lotes.unshift({ ...d, id, sigla, entregues: [], status: 'teste', criadoEm: emDias(0) })
  gravar(b); return id
}

// Exemplo de planilha com problemas, para testar a conferência.
export function planilhaExemplo(marca: string) {
  const p = (marca || 'MARCA').slice(0, 4).toUpperCase()
  const cods = gerar(p, 20, Date.now() % 9973)
  return ['codigo', ...cods.slice(0, 10), cods[2], '', ...cods.slice(10, 18), 'cupom 10%', cods[5]].join('\n')
}

export function dataBR(iso: string) { const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}` }
