import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Icone } from '../comum'
import { CUPONS, type Cupom } from '../dados/exemplo'
import { dataBR, ler, MOTIVOS, pedirAjuda, pegarCodigo, type Motivo } from '../dados/lotes'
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
  const [base, setBase] = useState(ler)
  const [ajuda, setAjuda] = useState<string | null>(null)
  const atualizar = () => setBase(ler())
  const refs = useRef<Record<string, HTMLElement | null>>({})

  // Cupons no ar = lotes liberados no painel (os de exemplo e os que a Elisa subir no teste)
  const todos: Cupom[] = useMemo(() => base.lotes.filter((l) => l.status !== 'teste' && l.status !== 'vencido').map((l) => {
    const ex = CUPONS.find((c) => c.id === l.id)
    if (ex) return ex
    const horas = Math.max(1, Math.round((new Date(l.validade + 'T23:59').getTime() - Date.now()) / 36e5))
    return { id: l.id, marca: l.marca, sigla: l.sigla, onde: l.onde || 'Em toda a loja', valor: l.desconto, validade: `Vale até ${dataBR(l.validade)}`, horas, novo: true }
  }), [base])
  const marcas = ['Todas', ...Array.from(new Set(todos.map((c) => c.marca)))]
  const lista = useMemo(() => {
    let l = todos.filter((c) => (marca === 'Todas' || c.marca === marca) && c.marca.toLowerCase().includes(busca.trim().toLowerCase()))
    if (porPrazo) l = [...l].sort((a, b) => a.horas - b.horas)
    return l
  }, [todos, busca, marca, porPrazo])

  useEffect(() => {
    if (escolhido) refs.current[escolhido]?.scrollIntoView({ block: 'center' })
  }, [escolhido])

  async function copiar(id: string, codigo: string) {
    try { await navigator.clipboard.writeText(codigo) } catch { /* sem área de transferência */ }
    setCopiado(id)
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
              {(() => {
                const l = base.lotes.find((x) => x.id === c.id)
                if (!l) return null
                const total = l.codigos.length + l.entregues.length
                return (
                  <div className="estoque">
                    <div className="barra-prog rosa-prog"><span style={{ width: `${(100 * l.entregues.length) / total}%` }} /></div>
                    <div className="estoque-txt"><span><b className="rosa">{l.entregues.length}</b> de {total} já resgatados</span><span>Quando acabar, acaba</span></div>
                  </div>
                )
              })()}
              <span className="validade">◷ {c.validade}</span>
              {aberto === c.id && (() => {
                const l = base.lotes.find((x) => x.id === c.id)
                const meu = base.meus[c.id]
                return (
                  <div className="cupom cupom-aberto">
                    <small>{c.marca} · {c.onde.toLowerCase()}</small>
                    <div className="desconto">{c.valor} off</div>
                    {meu ? (
                      <>
                        <span className="codigo-pilula">{meu}</span>
                        <small className="cupom-dica">Código só seu, de uso único. Vale uma compra no site da {c.marca}.</small>
                        <button className="btn btn-rosa" onClick={() => copiar(c.id, meu)}>{copiado === c.id ? 'Código copiado' : 'Copiar código'}</button>
                        <button className="btn-ajuda" onClick={() => setAjuda(c.id)}>Preciso de ajuda</button>
                      </>
                    ) : l && l.status === 'no-ar' && l.codigos.length ? (
                      <>
                        <small className="cupom-dica">Cada sócia recebe um código só dela, de uso único. Pegue quando for comprar.</small>
                        <button className="btn btn-rosa" onClick={() => { pegarCodigo(c.id); atualizar() }}>Pegar meu código</button>
                      </>
                    ) : (
                      <small className="cupom-dica">{l && !l.codigos.length ? 'Os códigos deste cupom acabaram.' : 'Este cupom está pausado por um momento. Volte mais tarde.'}</small>
                    )}
                  </div>
                )
              })()}
            </article>
          ))}
          {!lista.length && <p className="nota">Nenhum cupom dessa marca no ar agora.</p>}
        </div>
      </main>
      <BarraInferior bloqueado={false} abrirVantagens={() => nav('/inicio/vantagens')} ativo="cupons" />
      {ajuda && <FolhaAjuda loteId={ajuda} fechar={() => { setAjuda(null); atualizar() }} />}
    </div>
  )
}

// WhatsApp de suporte (o mesmo do documento mestre e do hub)
const WHATSAPP_SUPORTE = '5561991960000'

// "Preciso de ajuda": a sócia conta o que houve; o pedido vai para o painel (Cupons > Pedidos de ajuda)
// já com a marca e o código, e o suporte responde.
function FolhaAjuda({ loteId, fechar }: { loteId: string; fechar: () => void }) {
  const b = ler()
  const l = b.lotes.find((x) => x.id === loteId)!
  const [motivo, setMotivo] = useState<Motivo | ''>('')
  const [texto, setTexto] = useState('')
  const [enviado, setEnviado] = useState(false)
  return (
    <div className="veu" onClick={fechar}>
      <div className="folha" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Preciso de ajuda">
        <div className="folha-topo">
          <h2>{enviado ? 'Pedido enviado' : 'Precisa de ajuda?'}</h2>
          <button className="fechar" onClick={fechar} aria-label="Fechar"><Icone nome="x" tam={18} /></button>
        </div>
        {enviado ? (
          <>
            <p className="sub">Recebemos o seu pedido sobre o cupom da {l.marca}. A nossa equipe vai te responder pelo WhatsApp.</p>
            <a className="btn btn-rosa btn-link" target="_blank" rel="noreferrer"
              href={`https://wa.me/${WHATSAPP_SUPORTE}?text=${encodeURIComponent(`Oi! Preciso de ajuda com o cupom da ${l.marca}. Código: ${b.meus[loteId]}. ${MOTIVOS[motivo as Motivo]}.${texto.trim() ? ' ' + texto.trim() : ''}`)}`}>
              Falar agora no WhatsApp
            </a>
            <button className="btn" onClick={fechar}>Voltar aos cupons</button>
          </>
        ) : (
          <>
            <p className="sub">Vamos mandar para o nosso suporte junto com a marca e o seu código: <b>{l.marca} · {b.meus[loteId]}</b></p>
            <div className="motivos">
              {(Object.keys(MOTIVOS) as Motivo[]).map((m) => (
                <label key={m} className={`motivo ${motivo === m ? 'on' : ''}`}>
                  <input type="radio" name="motivo" checked={motivo === m} onChange={() => setMotivo(m)} />{MOTIVOS[m]}
                </label>
              ))}
            </div>
            <label htmlFor="ajuda-txt">Quer contar mais? (opcional)</label>
            <textarea id="ajuda-txt" rows={3} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ex.: colei no carrinho e apareceu cupom inválido" />
            <button className="btn btn-rosa" disabled={!motivo} onClick={() => { pedirAjuda(loteId, motivo as Motivo, texto.trim()); setEnviado(true) }}>Enviar para o suporte</button>
          </>
        )}
      </div>
    </div>
  )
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
