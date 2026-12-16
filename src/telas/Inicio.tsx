import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icone, Logo } from '../comum'
import { calcularFase, primeiroNome, usePerfil } from '../estado'
import { CATEGORIAS, CUPOM_DESTAQUE, OFERTAS_SOCIAS, PARA_SUA_FASE, VANTAGENS, reais } from '../dados/exemplo'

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

function BarraInferior({ bloqueado, abrirVantagens }: { bloqueado: boolean; abrirVantagens: () => void }) {
  const itens = [
    { id: 'inicio', nome: 'Início' }, { id: 'cupons', nome: 'Cupons', trava: true },
    { id: 'ofertas', nome: 'Ofertas', trava: true }, { id: 'forum', nome: 'Fórum' },
    { id: 'lista', nome: 'Lista' }, { id: 'clube', nome: 'Clube' },
  ]
  return (
    <nav className="barra">
      {itens.map((i) => (
        <button key={i.id} className={i.id === 'inicio' ? 'ativo' : ''}
          onClick={() => { if (bloqueado && i.trava) abrirVantagens() }}>
          <span className="ico">
            <Icone nome={i.id} tam={21} />
            {bloqueado && i.trava && <span className="mini-trava"><Icone nome="cadeado" tam={9} /></span>}
          </span>
          {i.nome}
        </button>
      ))}
    </nav>
  )
}

function FolhaVantagens({ fechar }: { fechar: () => void }) {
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
      <header className="cab">
        <Logo pequeno />
        {gratis ? <span className="selo-conta">Conta gratuita</span> : (
          <div className="cab-dir">
            <button className="sino" aria-label="Avisos"><Icone nome="sino" /><span className="ponto" /></button>
            <span className="avatar">{(perfil.nome || 'Mariana Costa').split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase()}</span>
          </div>
        )}
      </header>

      <main className="conteudo">
        {tipo === 'convidada' && (
          <div className="faixa-convite">
            <Icone nome="presente" tam={22} />
            <div><b>Cupom de 15% disponível</b><small>Convite da Julia para você assinar o clube</small></div>
            <span className="relogio">{convite}</span>
          </div>
        )}

        <h1 className="ola">Oi, {nome}</h1>
        <button className="chip-fase" onClick={() => nav('/cadastro/fase')}>
          <span className="ponto-rosa" /> {rotuloFase} <Icone nome="seta" tam={14} />
        </button>

        {tipo === 'socia' ? (
          <div className="colunas">
            <div className="col-principal">
            <section className="card-escuro economia">
              <div className="linha-topo">
                <span>Você economizou em dezembro</span>
                <span className="sequencia"><Icone nome="fogo" tam={12} /> 4 semanas</span>
              </div>
              <strong className="valor">{reais(186.4)}</strong>
              <div className="linha-base"><span>Códigos resgatados em dezembro</span><b>7</b></div>
              <small className="obs">Economia estimada: soma do desconto dos cupons que você copiou.</small>
            </section>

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

            </div>
            <div className="col-lateral">
            <div className="secao-tit"><h2>Cupom da semana</h2><a className="link">Ver cupons</a></div>
            <div className="cupom">
              <small>{CUPOM_DESTAQUE.marca}</small>
              <div className="desconto">{CUPOM_DESTAQUE.desconto}</div>
              <span className="codigo-pilula">{CUPOM_DESTAQUE.codigo}</span>
              <p className="nota" style={{ margin: '8px 0 0' }}>{CUPOM_DESTAQUE.regra}</p>
            </div>

            <div className="secao-tit"><h2>{semData ? 'Itens da lista' : 'Para a sua fase agora'}</h2><a className="link">Lista completa</a></div>
            <div className="lista-fase">
              {PARA_SUA_FASE.map((i) => (
                <div className="item-fase" key={i.nome}>
                  <span className="circulo" />
                  <div><p>{i.nome}</p><small>{i.ofertas} ofertas agora</small></div>
                  <Icone nome="seta" tam={16} />
                </div>
              ))}
            </div>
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
              <small>Cálculo pelos 51 itens que faltam</small>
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
                    <small>Só para sócias</small>
                  </div>
                </article>
              ))}
            </div>
            </div>
          </div>
        )}
      </main>
      <BarraInferior bloqueado={gratis} abrirVantagens={() => setFolha(true)} />
      {folha && <FolhaVantagens fechar={() => setFolha(false)} />}
    </div>
  )
}
