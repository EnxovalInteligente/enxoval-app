import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icone, Logo } from '../comum'
import { calcularFase, primeiroNome, usePerfil } from '../estado'
import { CATEGORIAS, CUPONS_ACABANDO, KITS, OFERTAS_SOCIAS, PROGRESSO_CATEGORIAS, PARA_SUA_FASE, VANTAGENS, reais } from '../dados/exemplo'

type Tipo = 'socia' | 'gratuita' | 'convidada'

function useContador(segundosIniciais: number) {
  const [s, setS] = useState(segundosIniciais)
  useEffect(() => {
    const t = setInterval(() => setS((x) => (x > 0 ? x - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [])
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60
  return [h, m, ss].map((n) => String(n).padStart(2, '0')).join(':')
}

const ABAS = [
  { id: 'inicio', nome: 'Início' }, { id: 'cupons', nome: 'Cupons', trava: true },
  { id: 'ofertas', nome: 'Ofertas', trava: true }, { id: 'forum', nome: 'Fórum' },
  { id: 'lista', nome: 'Lista' }, { id: 'clube', nome: 'Clube' },
]
// Marcador de novidade (cupom novo / oferta nova) — exemplo
const NOVIDADE: Record<string, boolean> = { cupons: true, ofertas: true }

export function BarraInferior({ bloqueado, abrirVantagens, ativo = 'inicio', inicio = '/inicio/socia' }:
  { bloqueado: boolean; abrirVantagens: () => void; ativo?: string; inicio?: string }) {
  const nav = useNavigate()
  return (
    <nav className="barra">
      {ABAS.map((i) => (
        <button key={i.id} className={i.id === ativo ? 'ativo' : ''}
          onClick={() => {
            if (bloqueado && i.trava) return abrirVantagens()
            nav(i.id === 'inicio' ? inicio : `/${i.id}`)
          }}>
          <span className="ico">
            <Icone nome={i.id} tam={21} />
            {bloqueado && i.trava && <span className="mini-trava"><Icone nome="cadeado" tam={9} /></span>}
            {!bloqueado && NOVIDADE[i.id] && i.id !== ativo && <span className="ponto-novo" />}
          </span>
          {i.nome}
        </button>
      ))}
    </nav>
  )
}

export function Cabecalho({ gratis }: { gratis: boolean }) {
  const { perfil } = usePerfil()
  return (
    <header className="cab">
      <Logo pequeno />
      {gratis ? <span className="selo-conta">Conta gratuita</span> : (
        <div className="cab-dir">
          <button className="sino" aria-label="Avisos (2 não lidos)"><Icone nome="sino" /><span className="ponto" /></button>
          <span className="avatar" title="Iniciais; a foto é opcional, em Ajustes > Perfil">{(perfil.nome || 'Mariana Costa').split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase()}</span>
        </div>
      )}
    </header>
  )
}

export function FolhaVantagens({ fechar }: { fechar: () => void }) {
  return (
    <div className="veu" onClick={fechar}>
      <div className="folha" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="O que a sócia tem">
        <div className="folha-topo">
          <h2>O que a sócia tem</h2>
          <button className="fechar" onClick={fechar} aria-label="Fechar"><Icone nome="x" tam={18} /></button>
        </div>
        {VANTAGENS.map((v) => (
          <div className="vantagem" key={v.titulo}>
            <span className="ok-verde">✓</span>
            <div><b>{v.titulo}</b><small>{v.texto}</small></div>
          </div>
        ))}
        <button className="btn btn-rosa">Assinar por R$ 00/mês</button>
        <p className="nota centro">Preço do clube ainda em aberto.</p>
      </div>
    </div>
  )
}

export function Inicio({ tipo, vantagensAberta = false }: { tipo: Tipo; vantagensAberta?: boolean }) {
  const nav = useNavigate()
  const { perfil } = usePerfil()
  const [folha, setFolha] = useState(vantagensAberta)
  const relampago = useContador(2 * 3600 + 14 * 60 + 9)
  const convite = useContador(47 * 3600 + 59 * 60 + 12)
  const nome = primeiroNome(perfil.nome)
  const fase = calcularFase(perfil.momento, perfil.data)
  // Sem consentimento da data (após o cadastro): nenhuma fase, lista completa.
  const semData = perfil.email !== '' && !perfil.aceiteSaude
  const rotuloFase = semData ? 'Informe a data prevista para ver a sua fase'
    : fase && 'rotulo' in fase ? fase.rotulo : tipo === 'socia' ? 'Bebê com 2 meses · Primeiros meses' : 'Gestante · 32 semanas'
  const gratis = tipo !== 'socia'

  return (
    <div className="app">
      <Cabecalho gratis={gratis} />

      <main className="conteudo">
        {tipo === 'convidada' && (
          <div className="faixa-convite">
            <Icone nome="presente" tam={22} />
            <div><b>Cupom de 15% disponível</b><small>Convite da Julia para você assinar o clube</small></div>
            <span className="relogio">{convite}</span>
          </div>
        )}

        <h1 className="ola">Oi, {nome}</h1>
        <button className="chip-fase" onClick={() => nav(semData ? '/cadastro/fase' : '/lista')}>
          <span className="ponto-rosa" /> {rotuloFase} <Icone nome="seta" tam={14} />
        </button>

        {tipo === 'socia' ? (
          <div className="colunas">
            <div className="col-principal">
            {/* 02 · Card de economia */}
            <section className="card-escuro economia">
              <div className="linha-topo">
                <span>Você economizou em dezembro</span>
                <span className="sequencia"><Icone nome="fogo" tam={12} /> 4 semanas</span>
              </div>
              <strong className="valor">{reais(186.4)}</strong>
              <div className="eco-partes">
                <span><b>{reais(126.4)}</b> confirmados pelas marcas</span>
                <span><b>{reais(60)}</b> estimados (cupons em R$)</span>
                <span><b>2 cupons de %</b> aguardando a marca</span>
              </div>
              <div className="linha-base"><span>Códigos resgatados em dezembro</span><b>7</b></div>
            </section>

            {/* 03 · Ofertas só para sócias: o título traz o relâmpago que acaba primeiro */}
            <div className="secao-tit">
              <div><h2>Só para sócias</h2><small className="rosa">Relâmpago acaba em {relampago}</small></div>
              <a className="link">Ver todas</a>
            </div>
            <div className="carrossel">
              {OFERTAS_SOCIAS.map((o) => (
                <article className="oferta" key={o.nome}>
                  <div className="foto"><span className="etq">{o.tipo}</span>foto do produto</div>
                  <div className="info">
                    <small className="marca-nome">{o.marca.toUpperCase()}</small>
                    <p>{o.nome}</p>
                    <p className="preco"><s>{reais(o.de)}</s> <b>{reais(o.preco)}</b></p>
                    <small className="preco-clube">preço do clube</small>
                    {o.nota && <p className="nota-elisa">{o.nota}</p>}
                    <br /><small className="rosa">{o.tipo === 'Relâmpago' ? `Acaba em ${relampago}` : o.rodape}</small>
                  </div>
                </article>
              ))}
            </div>

            {/* 05 · Cupons acabando e kits */}
            <div className="secao-tit"><h2>Cupons acabando</h2><a className="link" onClick={() => nav('/cupons')}>Ver todos</a></div>
            <div className="carrossel">
              {CUPONS_ACABANDO.map((c) => (
                <article className="cupom-mini" key={c.id}>
                  <div className="cupom-marca"><span className="sigla">{c.sigla}</span>{c.marca}</div>
                  <strong>{c.valor}</strong>
                  <small className="rosa">{c.rodape}</small>
                  <button className="btn-claro" onClick={() => nav(`/cupons?c=${c.id}`)}>Ver cupom</button>
                </article>
              ))}
            </div>
            <div className="secao-tit"><h2>Kits exclusivos</h2></div>
            <div className="grade-kits">
              {KITS.map((k) => (
                <article className="kit" key={k.nome}>
                  <div className="foto foto-kit">foto do kit</div>
                  <div className="info"><p>{k.nome}</p><p className="nota-elisa">{k.nota}</p></div>
                </article>
              ))}
            </div>
            </div>

            <div className="col-lateral">
            {/* 04 · Itens da fase */}
            <div className="secao-tit"><h2>{semData ? 'Itens da lista' : 'Para a sua fase agora'}</h2><a className="link">Lista completa</a></div>
            <div className="lista-fase">
              {PARA_SUA_FASE.map((i) => (
                <div className="item-fase" key={i.nome}>
                  <span className="circulo" />
                  <div><p>{i.nome}</p><small>{i.ofertas === 0 ? 'Sem oferta agora' : i.ofertas === 1 ? '1 oferta agora' : `${i.ofertas} ofertas agora`}</small></div>
                  <Icone nome="seta" tam={16} />
                </div>
              ))}
            </div>

            {/* 06 · Meu enxoval, comunidade e convites */}
            <div className="secao-tit"><h2>Meu enxoval</h2><a className="link">10 categorias</a></div>
            <section className="card-branco">
              <div className="linha-topo"><b>62% completo</b><span>48 de 77 itens</span></div>
              <div className="barra-prog"><span style={{ width: '62%' }} /></div>
              <div className="grade-prog">
                {PROGRESSO_CATEGORIAS.map((c) => (
                  <div className="prog-cat" key={c.nome}><span className="cat-ic"><Icone nome="lista" tam={16} /></span><b>{c.nome}</b><small>{c.pct}%</small></div>
                ))}
              </div>
            </section>
            <button className="card-grupo">
              <span className="grupo-ic"><Icone nome="clube" tam={18} /></span>
              <div><b>Grupo de mães da sua fase</b><small>WhatsApp · Fraldas, Roupinhas e Carrinhos</small></div>
              <Icone nome="seta" tam={16} />
            </button>
            <section className="card-convites">
              <h3><Icone nome="presente" tam={18} /> Você tem 3 convites de fundadora</h3>
              <p>Cada amiga que assinar o clube vale +1 cupom exclusivo para você.</p>
              <button className="btn btn-rosa">Convidar amigas</button>
            </section>
            </div>
          </div>
        ) : (
          <div className="colunas">
            <div className="col-principal">
            <div className="secao-tit"><h2>Meu enxoval</h2><span className="selo-gratis">Grátis</span></div>
            <section className="card-branco">
              <div className="linha-topo"><b>34% completo</b><span>26 de 77 itens</span></div>
              <div className="barra-prog"><span style={{ width: '34%' }} /></div>
              <div className="grade-cat">
                {CATEGORIAS.map((c) => (
                  <button key={c} className="cat"><span className="cat-ic"><Icone nome="lista" tam={18} /></span>{c}</button>
                ))}
              </div>
            </section>

            </div>
            <div className="col-lateral">
            <section className="card-escuro chamada">
              <small>Na sua lista, com os cupons do clube</small>
              <h3>Você economizaria até R$ 000 nos itens que faltam</h3>
              <small>Estimativa pelos 51 itens que faltam, com os cupons das marcas do clube</small>
              <button className="btn btn-branco" onClick={() => setFolha(true)}>Quero ser sócia</button>
            </section>
            </div>
            <div className="col-larga">

            <div className="secao-tit"><div><h2>Ofertas que as sócias estão vendo agora</h2><small>Exclusivas de quem assina o clube</small></div></div>
            <div className="carrossel">
              {OFERTAS_SOCIAS.map((o) => (
                <article className="oferta travada" key={o.nome} onClick={() => setFolha(true)}>
                  <div className="foto"><span className="etq">{o.tipo}</span>foto do produto<span className="trava"><Icone nome="cadeado" tam={14} /></span></div>
                  <div className="info">
                    <small className="marca-nome">{o.marca.toUpperCase()}</small>
                    <p>{o.nome}</p>
                    <p className="preco borrado"><b>R$ •••,••</b></p>
                    <small>Preço para sócias</small>
                  </div>
                </article>
              ))}
            </div>
            </div>
          </div>
        )}
      </main>
      <BarraInferior bloqueado={gratis} abrirVantagens={() => setFolha(true)} inicio={`/inicio/${tipo === 'socia' ? 'socia' : tipo}`} />
      {folha && <FolhaVantagens fechar={() => setFolha(false)} />}
    </div>
  )
}
