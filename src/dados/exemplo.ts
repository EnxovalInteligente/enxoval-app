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

// Marcas parceiras já confirmadas (30/12/2026). Descontos, preços e códigos abaixo são de exemplo.
export const MARCAS = [
  'Casulo de Anjo', 'Lolly', 'Lulli for babies', 'Maxi-Cosi', 'Safety 1st', 'UpaSlings', 'UVline',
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
  { tipo: 'Queimão', marca: 'Maxi-Cosi', nome: 'Bebê conforto [modelo]', preco: 649.9, de: 899.9, rodape: 'Restam 12 unidades' },
  { tipo: 'Relâmpago', marca: 'UpaSlings', nome: 'Sling [modelo]', preco: 179.9, de: 239.9, rodape: 'Acaba em 02:14:09', nota: '[nota da Elisa]' },
  { tipo: 'Queimão', marca: 'Safety 1st', nome: 'Kit segurança para casa [modelo]', preco: 89.9, de: 129.9, rodape: 'Restam 5 unidades' },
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
  { id: 'maxicosi100', marca: 'Maxi-Cosi', sigla: 'MC', onde: 'Em bebê conforto e cadeirinhas', valor: 'R$ 100', validade: 'Válido por mais 23h', horas: 23 },
  { id: 'upaslings30', marca: 'UpaSlings', sigla: 'UP', onde: 'Em slings e carregadores', valor: '30%', resgatados: 12, total: 50, validade: 'Válido por mais 48h', horas: 48, novo: true },
  { id: 'lolly15', marca: 'Lolly', sigla: 'LO', onde: 'Em toda a loja', valor: '15%', validade: 'Válido por mais 6 dias', horas: 144 },
  { id: 'lulli50', marca: 'Lulli for babies', sigla: 'LB', onde: 'Em toda a loja', valor: 'R$ 50', resgatados: 88, total: 100, validade: 'Válido por mais 5 dias', horas: 120 },
  { id: 'casulo20', marca: 'Casulo de Anjo', sigla: 'CA', onde: 'Em toda a loja', valor: '20%', validade: 'Válido por mais 10 dias', horas: 240 },
  { id: 'uvline10', marca: 'UVline', sigla: 'UV', onde: 'Em roupas com proteção solar', valor: '10%', validade: 'Válido por mais 12 dias', horas: 288 },
  { id: 'safety25', marca: 'Safety 1st', sigla: 'S1', onde: 'Em itens de segurança', valor: 'R$ 25', validade: 'Válido por mais 14 dias', horas: 336 },
]
export const CUPONS_ACABANDO = [
  { id: 'upaslings30', marca: 'UpaSlings', sigla: 'UP', valor: '30% off', rodape: '38 restantes' },
  { id: 'maxicosi100', marca: 'Maxi-Cosi', sigla: 'MC', valor: 'R$ 100 off', rodape: 'Mais 23h' },
  { id: 'lulli50', marca: 'Lulli for babies', sigla: 'LB', valor: 'R$ 50 off', rodape: '12 restantes' },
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
