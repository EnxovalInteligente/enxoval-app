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

// Exemplo: no app real, as cidades vêm de temperaturas_cidades.
// Estados sem nenhuma cidade aqui simulam "estado ainda sem cidade na base".
export const CIDADES_POR_ESTADO: Record<string, string[]> = {
  BA: ['Feira de Santana', 'Salvador'],
  DF: ['Brasília'],
  MG: ['Belo Horizonte', 'Juiz de Fora', 'Uberlândia'],
  PI: ['Teresina'],
  PR: ['Curitiba', 'Londrina', 'Maringá'],
  RJ: ['Niterói', 'Rio de Janeiro'],
  RS: ['Caxias do Sul', 'Pelotas', 'Porto Alegre'],
  SC: ['Blumenau', 'Florianópolis', 'Joinville'],
  SP: ['Atibaia', 'Campinas', 'Ribeirão Preto', 'São Paulo', 'Tatuí'],
}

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
  { nome: 'Bomba de amamentação', ofertas: 2 },
  { nome: 'Fralda de pano (kit 5)', ofertas: 4 },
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
