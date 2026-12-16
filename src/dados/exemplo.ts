// Dados de EXEMPLO para testar as telas. Nada aqui vem do Supabase ainda.
// Quando a parte de banco for aprovada, cada lista abaixo passa a ser lida
// das tabelas reais (ex.: cidades de temperaturas_cidades).

export const ESTADOS: [string, string][] = [
  ['AC', 'Acre'], ['AL', 'Alagoas'], ['AP', 'Amapá'], ['AM', 'Amazonas'], ['BA', 'Bahia'],
  ['CE', 'Ceará'], ['DF', 'Distrito Federal'], ['ES', 'Espírito Santo'], ['GO', 'Goiás'],
  ['MA', 'Maranhão'], ['MT', 'Mato Grosso'], ['MS', 'Mato Grosso do Sul'], ['MG', 'Minas Gerais'],
  ['PA', 'Pará'], ['PB', 'Paraíba'], ['PR', 'Paraná'], ['PE', 'Pernambuco'], ['PI', 'Piauí'],
  ['RJ', 'Rio de Janeiro'], ['RN', 'Rio Grande do Norte'], ['RS', 'Rio Grande do Sul'],
  ['RO', 'Rondônia'], ['RR', 'Roraima'], ['SC', 'Santa Catarina'], ['SP', 'São Paulo'],
  ['SE', 'Sergipe'], ['TO', 'Tocantins'],
]

// Cidades copiadas da planilha base 2025 (aba "oculta"): todos os municípios dos 27 estados.
// No app real, a lista vem da tabela temperaturas_cidades do Supabase.
import cidades from './cidades.json'
export const CIDADES_POR_ESTADO: Record<string, string[]> = cidades

export const MARCAS = [
  'Bebê Conforto Dorel', 'Burigotto', 'Chicco', 'Cia Malhas', 'Fisher-Price', 'Granado',
  'Hering Kids', 'Kiddo', 'Lillo', 'Mustela', 'Pampili', 'Riachuelo',
  'Safety 1st', 'Tip Top', 'Up Baby', 'Zara Home',
]

export const CATEGORIAS = [
  'Roupas', 'Quarto', 'Higiene', 'Paninhos', 'Amamentação',
  'Carrinhos', 'Passeio', 'Alimentação', 'Ferramentas', 'Extras',
]

export type Oferta = {
  tipo: 'Queimão' | 'Relâmpago'
  marca: string
  nome: string
  preco: number
  de: number
  rodape: string
  nota?: string // "nota da Elisa", em Caveat rosa
}

export const OFERTAS_SOCIAS: Oferta[] = [
  { tipo: 'Queimão', marca: 'Dorel', nome: 'Bebê conforto [modelo]', preco: 649.9, de: 899.9, rodape: 'Restam 12 unidades' },
  { tipo: 'Relâmpago', marca: 'Riachuelo', nome: 'Kit 5 bodies RN', preco: 79.9, de: 119.9, rodape: 'Acaba em 02:14:09', nota: 'não encolhe na lavagem' },
  { tipo: 'Queimão', marca: 'Chicco', nome: 'Bomba de amamentação', preco: 289.9, de: 399.9, rodape: 'Restam 5 unidades' },
]

export const PARA_SUA_FASE = [
  { nome: 'Body manga longa · tamanho P', ofertas: 3 },
  { nome: 'Bomba de amamentação', ofertas: 0 },
  { nome: 'Termômetro de banho', ofertas: 1 },
]

export type Cupom = {
  id: string; marca: string; sigla: string; onde: string; valor: string
  resgatados?: number; total?: number; validade: string; horas: number; novo?: boolean
}
// Ordenados pelo que acaba primeiro (estoque ou prazo)
export const CUPONS: Cupom[] = [
  { id: 'dorel100', marca: 'Dorel', sigla: 'DO', onde: 'Em carrinhos e bebê conforto', valor: 'R$ 100', validade: 'Válido por mais 23h', horas: 23 },
  { id: 'riachuelo30', marca: 'Riachuelo', sigla: 'RC', onde: 'Em bodies e macacões', valor: '30%', resgatados: 12, total: 50, validade: 'Válido por mais 48h', horas: 48, novo: true },
  { id: 'loli15', marca: 'Loli', sigla: 'LO', onde: 'Em kits de banho', valor: '15%', validade: 'Válido por mais 6 dias', horas: 144 },
  { id: 'riachuelo50', marca: 'Riachuelo', sigla: 'RC', onde: 'Em qualquer item da loja', valor: 'R$ 50', resgatados: 88, total: 100, validade: 'Válido por mais 5 dias', horas: 120 },
  { id: 'singular20', marca: 'Singular Baby', sigla: 'SB', onde: 'Em enxoval de berço', valor: '20%', validade: 'Válido por mais 10 dias', horas: 240 },
]
export const CUPONS_ACABANDO = [
  { id: 'riachuelo30', marca: 'Riachuelo', sigla: 'RC', valor: '30% off', rodape: '38 restantes' },
  { id: 'dorel100', marca: 'Dorel', sigla: 'DO', valor: 'R$ 100 off', rodape: 'Mais 23h' },
  { id: 'riachuelo50', marca: 'Riachuelo', sigla: 'RC', valor: 'R$ 50 off', rodape: '12 restantes' },
]
export const KITS = [
  { nome: 'Kit maternidade', nota: 'esse kit eu aprovo!' },
  { nome: 'Kit primeiro banho', nota: 'esse kit eu aprovo!' },
]
export const PROGRESSO_CATEGORIAS = [
  { nome: 'Roupas', pct: 80 }, { nome: 'Quarto', pct: 55 }, { nome: 'Higiene', pct: 40 }, { nome: 'Passeio', pct: 20 },
]

export const VANTAGENS = [
  { titulo: 'Cupons das marcas', texto: 'Novos cupons em % ou em reais, com quantidade e prazo limitados' },
  { titulo: 'Kits e itens exclusivos', texto: 'Curadoria e linhas próprias' },
  { titulo: 'Ofertas exclusivas', texto: 'Queimões e relâmpagos só para sócias' },
  { titulo: 'Lista pela fase do bebê', texto: 'O que comprar agora e as ofertas vigentes de cada item' },
]

export function reais(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export const CUPOM_DESTAQUE = { marca: 'Marca parceira', desconto: '20% off', codigo: 'CLUBE20', regra: 'Restam 40 · vale até 31/12' }
