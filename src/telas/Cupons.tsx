import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Icone } from '../comum'
import { CUPONS, type Cupom } from '../dados/exemplo'
import { BarraInferior, Cabecalho } from './Inicio'

// Aba Cupons da sócia. "Ver cupom" no Início abre aqui já no cupom escolhido (?c=id).
export function Cupons() {
  const nav = useNavigate()
  const { search } = useLocation()
  const escolhido = new URLSearchParams(search).get('c')
  const [busca, setBusca] = useState('')
  const [marca, setMarca] = useState('Todas')
  const [porPrazo, setPorPrazo] = useState(true)
  const [aberto, setAberto] = useState<string | null>(escolhido)
  const [copiado, setCopiado] = useState('')
  const refs = useRef<Record<string, HTMLElement | null>>({})

  const marcas = ['Todas', ...Array.from(new Set(CUPONS.map((c) => c.marca)))]
  const lista = useMemo(() => {
    let l = CUPONS.filter((c) => (marca === 'Todas' || c.marca === marca) && c.marca.toLowerCase().includes(busca.trim().toLowerCase()))
    if (porPrazo) l = [...l].sort((a, b) => a.horas - b.horas)
    return l
  }, [busca, marca, porPrazo])

  useEffect(() => {
    if (escolhido) refs.current[escolhido]?.scrollIntoView({ block: 'center' })
  }, [escolhido])

  async function copiar(c: Cupom) {
    const codigo = codigoDe(c)
    try { await navigator.clipboard.writeText(codigo) } catch { /* sem área de transferência */ }
    setCopiado(c.id)
    setTimeout(() => setCopiado(''), 2000)
  }

  return (
    <div className="app">
      <Cabecalho gratis={false} />
      <main className="conteudo">
        <div className="secao-tit topo-aba"><h1 className="ola">Cupons</h1><a className="link">Meus códigos</a></div>
        <div className="busca">
          <Icone nome="lupa" tam={18} />
          <input placeholder="Buscar marca" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
        <div className="chips">
          {marcas.map((m) => <button key={m} className={m === marca ? 'on' : ''} onClick={() => setMarca(m)}>{m}</button>)}
        </div>
        <div className="linha-filtro">
          <span>{lista.length} {lista.length === 1 ? 'cupom' : 'cupons'} no ar</span>
          <button className={porPrazo ? 'on' : ''} onClick={() => setPorPrazo(!porPrazo)}>☰ Prazo</button>
        </div>
        <div className="lista-cupons">
          {lista.map((c) => (
            <article key={c.id} ref={(el) => { refs.current[c.id] = el }}
              className={`cupom-card ${c.id === escolhido ? 'destaque' : ''}`}>
              <button className="cupom-linha" onClick={() => setAberto(aberto === c.id ? null : c.id)}>
                <span className="sigla">{c.sigla}</span>
                <div className="cupom-txt"><b>{c.marca}{c.novo && <span className="selo-novo">Novo</span>}</b><small>{c.onde}</small></div>
                <strong className="cupom-valor">{c.valor}</strong>
              </button>
              {c.total && (
                <div className="estoque">
                  <div className="barra-prog rosa-prog"><span style={{ width: `${(100 * (c.resgatados || 0)) / c.total}%` }} /></div>
                  <div className="estoque-txt"><span><b className="rosa">{c.resgatados}</b> de {c.total} já resgatados</span><span>Quando acabar, acaba</span></div>
                </div>
              )}
              <span className="validade">◷ {c.validade}</span>
              {aberto === c.id && (
                <div className="cupom cupom-aberto">
                  <small>{c.marca} · {c.onde.toLowerCase()}</small>
                  <div className="desconto">{c.valor} off</div>
                  <span className="codigo-pilula">{codigoDe(c)}</span>
                  <button className="btn btn-rosa" onClick={() => copiar(c)}>{copiado === c.id ? 'Código copiado' : 'Copiar código'}</button>
                </div>
              )}
            </article>
          ))}
          {!lista.length && <p className="nota">Nenhum cupom dessa marca no ar agora.</p>}
        </div>
      </main>
      <BarraInferior bloqueado={false} abrirVantagens={() => nav('/inicio/vantagens')} ativo="cupons" />
    </div>
  )
}

function codigoDe(c: Cupom) {
  return c.marca.split(' ')[0].toUpperCase().slice(0, 8) + c.valor.replace(/\D/g, '')
}

// Abas ainda não construídas
export function EmBreve({ aba, titulo }: { aba: string; titulo: string }) {
  const nav = useNavigate()
  return (
    <div className="app">
      <Cabecalho gratis={false} />
      <main className="conteudo">
        <h1 className="ola">{titulo}</h1>
        <p className="aviso">Esta aba ainda vai ser construída. Ela está no sumário das telas.</p>
      </main>
      <BarraInferior bloqueado={false} abrirVantagens={() => nav('/inicio/vantagens')} ativo={aba} />
    </div>
  )
}
