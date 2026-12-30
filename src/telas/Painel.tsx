import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import logo from '../img/logo.png'
import { MARCAS } from '../dados/exemplo'
import {
  conferir, criarLote, dataBR, ler, marcarTeste, MOTIVOS, mudarStatus, planilhaExemplo,
  resolverPedido, trocarCodigo, zerarTeste, type Conferencia, type Lote, type StatusLote,
} from '../dados/lotes'

const MODULOS = ['Marcas', 'Cupons', 'Ofertas', 'Catálogo', 'Moderação']
const NOME_STATUS: Record<StatusLote, string> = { teste: 'Aguardando teste', 'no-ar': 'No ar', pausado: 'Pausado', vencido: 'Vencido' }
const POUCOS = 0.2 // avisa quando restam menos de 20% dos códigos

function restantes(l: Lote) { return l.codigos.length }
function total(l: Lote) { return l.codigos.length + l.entregues.length }
function baixo(l: Lote) { return l.status === 'no-ar' && restantes(l) / total(l) < POUCOS }

function Painel({ titulo, acao, children }: { titulo: string; acao?: ReactNode; children: ReactNode }) {
  return (
    <div className="painel">
      <div className="faixa-teste">
        <Link to="/">← Decisões e telas</Link>
        <button className="zerar" onClick={() => { zerarTeste(); location.reload() }}>Recomeçar o teste</button>
        <span>Versão de teste · Painel admin · valores de exemplo</span>
      </div>
      <div className="painel-corpo">
        <aside className="painel-menu">
          <img src={logo} alt="Enxoval Inteligente" />
          <small>Painel admin</small>
          <nav>
            {MODULOS.map((m) => m === 'Cupons'
              ? <Link key={m} to="/admin/cupons" className="on">{m}</Link>
              : <span key={m} title="Ainda vai ser construído">{m}<em>em breve</em></span>)}
          </nav>
        </aside>
        <main className="painel-conteudo">
          <div className="painel-topo"><h1>{titulo}</h1>{acao}</div>
          {children}
        </main>
      </div>
    </div>
  )
}

function Status({ s }: { s: StatusLote }) { return <span className={`st st-${s}`}>{NOME_STATUS[s]}</span> }

// Lista de lotes e pedidos de ajuda
export function PainelCupons() {
  const [params, setParams] = useSearchParams()
  const aba = params.get('aba') === 'ajuda' ? 'ajuda' : 'lotes'
  const [b, setB] = useState(ler)
  const abertos = b.pedidos.filter((p) => !p.resolvido)
  const noAr = b.lotes.filter((l) => l.status === 'no-ar')
  return (
    <Painel titulo="Cupons" acao={<Link className="btn-painel" to="/admin/cupons/novo">+ Novo lote de códigos</Link>}>
      <div className="resumo">
        <div><b>{noAr.length}</b><small>lotes no ar</small></div>
        <div><b>{noAr.reduce((s, l) => s + restantes(l), 0)}</b><small>códigos disponíveis</small></div>
        <div className={b.lotes.some(baixo) ? 'alerta' : ''}><b>{b.lotes.filter(baixo).length}</b><small>lotes acabando</small></div>
        <div className={abertos.length ? 'alerta' : ''}><b>{abertos.length}</b><small>pedidos de ajuda abertos</small></div>
      </div>
      <div className="abas-painel">
        <button className={aba === 'lotes' ? 'on' : ''} onClick={() => setParams({})}>Lotes</button>
        <button className={aba === 'ajuda' ? 'on' : ''} onClick={() => setParams({ aba: 'ajuda' })}>Pedidos de ajuda {abertos.length > 0 && <span className="bolha">{abertos.length}</span>}</button>
      </div>
      {aba === 'lotes' ? (
        <div className="tabela">
          <div className="tr th"><span>Marca e desconto</span><span>Validade</span><span>Códigos</span><span>Situação</span><span /></div>
          {b.lotes.map((l) => (
            <Link to={`/admin/cupons/${l.id}`} className="tr" key={l.id}>
              <span><b>{l.marca}</b> · {l.desconto}<small>{l.onde}</small></span>
              <span data-r="Validade">{dataBR(l.validade)}</span>
              <span data-r="Códigos">
                <b className={baixo(l) ? 'rosa' : ''}>{restantes(l)}</b> de {total(l)} restam
                <div className="barra-prog"><span style={{ width: `${(100 * restantes(l)) / total(l)}%` }} /></div>
              </span>
              <span><Status s={l.status} />{baixo(l) && <small className="rosa">Acabando: pedir mais à marca</small>}</span>
              <span className="seta-tab">Abrir ›</span>
            </Link>
          ))}
        </div>
      ) : (
        <ListaPedidos pedidos={b.pedidos} mudou={() => setB(ler())} />
      )}
    </Painel>
  )
}

function ListaPedidos({ pedidos, mudou }: { pedidos: ReturnType<typeof ler>['pedidos']; mudou: () => void }) {
  const [aviso, setAviso] = useState('')
  if (!pedidos.length) return <p className="vazio">Nenhum pedido de ajuda até agora.</p>
  return (
    <div className="pedidos">
      {aviso && <p className="aviso ok">{aviso}</p>}
      {pedidos.map((p) => (
        <article key={p.id} className={`pedido ${p.resolvido ? 'feito' : ''}`}>
          <div className="pedido-topo">
            <b>{p.socia}</b><span>{p.marca} · <code>{p.codigo || 'sem código'}</code></span><small>{dataBR(p.em)}</small>
          </div>
          <p><b>{MOTIVOS[p.motivo]}</b>{p.texto && <> · {p.texto}</>}</p>
          {p.resolvido ? <small className="ok-txt">Resolvido</small> : (
            <div className="pedido-acoes">
              <button className="btn-painel" onClick={() => { const n = trocarCodigo(p.id); setAviso(n ? `${p.socia} recebeu o código ${n} no app.` : 'Não há códigos sobrando neste lote.'); mudou() }}>Dar outro código</button>
              <button className="btn-painel claro" onClick={() => { resolverPedido(p.id); mudou() }}>Marcar como resolvido</button>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

// Detalhe de um lote: teste no carrinho, liberar, pausar, códigos entregues e pedidos do lote
export function PainelLote() {
  const { id = '' } = useParams()
  const [b, setB] = useState(ler)
  const l = b.lotes.find((x) => x.id === id)
  const atualizar = () => setB(ler())
  // 3 códigos de partes diferentes da planilha (início, meio e fim)
  const amostra = useMemo(() => {
    if (!l) return []
    const c = l.codigos
    return Array.from(new Set([c[0], c[Math.floor(c.length / 2)], c[c.length - 1]].filter(Boolean)))
  }, [l?.id])
  if (!l) return <Painel titulo="Lote não encontrado"><Link to="/admin/cupons">Voltar aos cupons</Link></Painel>
  const testes = l.testes || {}
  const testados = amostra.filter((c) => testes[c])
  const falhou = amostra.some((c) => testes[c] === 'falhou')
  const pedidos = b.pedidos.filter((p) => p.loteId === l.id)
  return (
    <Painel titulo={`${l.marca} · ${l.desconto}`} acao={<Link to="/admin/cupons" className="link">‹ Todos os cupons</Link>}>
      <div className="lote-info">
        <Status s={l.status} />
        <span>{l.onde}</span><span>Vale até {dataBR(l.validade)}</span>
        <span><b>{restantes(l)}</b> de {total(l)} códigos restam · {l.entregues.length} entregues</span>
      </div>
      {baixo(l) && <p className="aviso">Restam menos de 20% dos códigos. Peça um lote novo à {l.marca}.</p>}

      {l.status === 'teste' && (
        <section className="bloco">
          <h2>Teste no carrinho antes de liberar</h2>
          <p className="nota">Coloque estes 3 códigos no carrinho do site da {l.marca}, sem finalizar a compra, e marque o resultado. Isso pega desconto errado e código que não existe na loja.</p>
          {amostra.map((c) => (
            <div className="teste-linha" key={c}>
              <code>{c}</code>
              <button className={testes[c] === 'ok' ? 'on ok' : ''} onClick={() => { marcarTeste(l.id, c, 'ok'); atualizar() }}>Funcionou</button>
              <button className={testes[c] === 'falhou' ? 'on falhou' : ''} onClick={() => { marcarTeste(l.id, c, 'falhou'); atualizar() }}>Não funcionou</button>
            </div>
          ))}
          {falhou
            ? <p className="aviso">Algum código não funcionou. O lote fica fora do ar: fale com a marca e suba a planilha corrigida.</p>
            : <button className="btn-painel grande" disabled={testados.length < amostra.length} onClick={() => { mudarStatus(l.id, 'no-ar'); atualizar() }}>Liberar para as sócias</button>}
        </section>
      )}
      {l.status === 'no-ar' && <button className="btn-painel claro" onClick={() => { mudarStatus(l.id, 'pausado'); atualizar() }}>Pausar este cupom</button>}
      {l.status === 'pausado' && <button className="btn-painel" onClick={() => { mudarStatus(l.id, 'no-ar'); atualizar() }}>Voltar a liberar</button>}

      <div className="colunas-painel">
        <section className="bloco">
          <h2>Pedidos de ajuda deste lote</h2>
          <ListaPedidos pedidos={pedidos} mudou={atualizar} />
        </section>
        <section className="bloco">
          <h2>Últimos códigos entregues</h2>
          {l.entregues.length ? (
            <ul className="entregues">
              {l.entregues.slice(0, 8).map((e) => <li key={e.codigo}><code>{e.codigo}</code><span>{e.socia}</span><small>{dataBR(e.em)}</small></li>)}
            </ul>
          ) : <p className="vazio">Nenhum código entregue ainda.</p>}
          <p className="nota">Código entregue não volta para a fila, mesmo que a sócia não compre.</p>
        </section>
      </div>
    </Painel>
  )
}

// Novo lote: dados do cupom, planilha da marca, conferência automática
export function PainelNovoLote() {
  const nav = useNavigate()
  const [marca, setMarca] = useState('')
  const [desconto, setDesconto] = useState('')
  const [onde, setOnde] = useState('')
  const [validade, setValidade] = useState('')
  const [informada, setInformada] = useState('')
  const [texto, setTexto] = useState('')
  const [arquivo, setArquivo] = useState('')
  const [conf, setConf] = useState<Conferencia | null>(null)

  const pronto = marca && desconto && validade && Number(informada) > 0 && texto.trim()
  const problemas = conf ? conf.repetidos.length + conf.jaUsados.length + conf.estranhos.length + conf.vazias : 0

  function lerArquivo(f?: File) {
    if (!f) return
    setArquivo(f.name)
    f.text().then((t) => { setTexto(t); setConf(null) })
  }
  function baixarModelo() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['codigo\nCODIGO-0001\nCODIGO-0002\n'], { type: 'text/csv' }))
    a.download = 'modelo-codigos-enxoval.csv'; a.click()
  }

  return (
    <Painel titulo="Novo lote de códigos" acao={<Link to="/admin/cupons" className="link">‹ Todos os cupons</Link>}>
      <div className="colunas-painel">
        <section className="bloco">
          <h2>1. O cupom</h2>
          <label htmlFor="m">Marca</label>
          <input id="m" list="marcas" value={marca} onChange={(e) => { setMarca(e.target.value); setConf(null) }} placeholder="Ex.: UpaSlings" />
          <datalist id="marcas">{MARCAS.map((m) => <option key={m} value={m} />)}</datalist>
          <div className="dupla">
            <div><label htmlFor="d">Desconto</label><input id="d" value={desconto} onChange={(e) => setDesconto(e.target.value)} placeholder="30% ou R$ 50" /></div>
            <div><label htmlFor="v">Vale até</label><input id="v" type="date" value={validade} onChange={(e) => { setValidade(e.target.value); setConf(null) }} /></div>
          </div>
          <label htmlFor="o">Onde vale</label>
          <input id="o" value={onde} onChange={(e) => setOnde(e.target.value)} placeholder="Ex.: em bodies e macacões" />
          <label htmlFor="q">Quantos códigos a marca disse que mandou</label>
          <input id="q" type="number" min={1} value={informada} onChange={(e) => { setInformada(e.target.value); setConf(null) }} placeholder="Ex.: 500" />
        </section>

        <section className="bloco">
          <h2>2. A planilha da marca</h2>
          <p className="nota">Um código por linha, na primeira coluna. Planilha do Excel: salve como CSV antes de subir. <button className="link-btn" onClick={baixarModelo}>Baixar modelo</button></p>
          <label className="soltar">
            <input type="file" accept=".csv,.txt" onChange={(e) => lerArquivo(e.target.files?.[0])} />
            {arquivo ? <>Arquivo: <b>{arquivo}</b> (trocar)</> : <>Escolher arquivo CSV</>}
          </label>
          <label htmlFor="t">Ou cole os códigos aqui</label>
          <textarea id="t" rows={7} value={texto} onChange={(e) => { setTexto(e.target.value); setConf(null) }} placeholder={'UPAS-7K2M9Q\nUPAS-P3X8WD\n…'} />
          <button className="link-btn" onClick={() => { setTexto(planilhaExemplo(marca)); setArquivo(''); setConf(null); if (!informada) setInformada('20') }}>Teste: usar planilha com erros de exemplo</button>
          <button className="btn-painel grande" disabled={!pronto} onClick={() => setConf(conferir(texto, marca, Number(informada), validade))}>Conferir planilha</button>
        </section>
      </div>

      {conf && (
        <section className="bloco conferencia">
          <h2>3. Conferência</h2>
          <ul>
            <li className="ok">{conf.validos.length} códigos bons, prontos para entrar</li>
            <Item n={conf.repetidos.length} um="código repetido dentro da planilha (fica só uma vez)" varios="códigos repetidos dentro da planilha (ficam só uma vez)" ex={conf.repetidos} />
            <Item n={conf.jaUsados.length} um={`código já existia em outro lote da ${marca} (fica de fora)`} varios={`códigos já existiam em outro lote da ${marca} (ficam de fora)`} ex={conf.jaUsados} />
            <Item n={conf.estranhos.length} um="linha que não parece código (fica de fora)" varios="linhas que não parecem código (ficam de fora)" ex={conf.estranhos} />
            <Item n={conf.vazias} um="linha vazia no meio da planilha (ignorada)" varios="linhas vazias no meio da planilha (ignoradas)" />
            {conf.difQuantidade
              ? <li className="erro">A marca disse {informada}, mas vieram {conf.validos.length} códigos bons. Confirme com a marca antes de seguir.</li>
              : <li className="ok">Quantidade confere com a que a marca informou</li>}
            {conf.vencido ? <li className="erro">A validade já passou. Corrija a data antes de seguir.</li> : <li className="ok">Validade em dia</li>}
          </ul>
          <button className="btn-painel grande" disabled={conf.vencido || !conf.validos.length}
            onClick={() => nav(`/admin/cupons/${criarLote({ marca, desconto, onde, validade, informada: Number(informada), codigos: conf.validos })}`)}>
            {problemas || conf.difQuantidade ? `Seguir só com os ${conf.validos.length} códigos bons` : 'Salvar lote'}
          </button>
          <p className="nota">O lote é salvo fora do ar. Ele só aparece para as sócias depois do teste no carrinho.</p>
        </section>
      )}
    </Painel>
  )
}

function Item({ n, um, varios, ex = [] }: { n: number; um: string; varios: string; ex?: string[] }) {
  if (!n) return null
  return <li className="erro">{n} {n === 1 ? um : varios}{ex.length > 0 && <small>{ex.slice(0, 3).join(', ')}{ex.length > 3 ? '…' : ''}</small>}</li>
}
