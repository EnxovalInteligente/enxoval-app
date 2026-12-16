import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Icone, Logo, Progresso, Tela, Voltar } from '../comum'
import { calcularFase, usePerfil } from '../estado'
import { CIDADES_POR_ESTADO, ESTADOS, MARCAS } from '../dados/exemplo'

const emailValido = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim())

// 01 · Entrar com Google ou e-mail
export function Entrar() {
  const nav = useNavigate()
  const { perfil, atualizar, zerar } = usePerfil()
  const [email, setEmail] = useState(perfil.email || '')
  const [erro, setErro] = useState('')

  function google() {
    // Simulação: o Google devolve nome e e-mail já confirmados.
    atualizar({ metodo: 'google', email: 'mariana.costa@gmail.com', nome: 'Mariana Costa' })
    // Com conta: o Google acha a conta pelo e-mail e entra direto no Início.
    nav(perfil.temConta ? '/inicio/socia' : '/cadastro/dados')
  }
  function continuar() {
    if (!emailValido(email)) return setErro('Confira o e-mail digitado.')
    atualizar({ metodo: 'email', email: email.trim().toLowerCase() })
    nav(perfil.temConta ? '/entrar/senha' : '/cadastro/senha')
  }

  useEffect(() => { zerar() }, []) // cada teste começa do zero
  return (
    <Tela>
      <Progresso etapa={1} />
      <Logo />
      <h1>Entre ou crie sua conta</h1>
      <p className="sub">Primeira vez aqui? É só continuar com o Google ou digitar o seu e-mail. A conta é grátis.</p>
      <button className="btn btn-google" onClick={google}>
        <span className="g">G</span> Continuar com Google
      </button>
      <div className="ou"><span>ou</span></div>
      <label>E-mail</label>
      <input type="email" inputMode="email" autoComplete="email" placeholder="seu@email.com"
        value={email} onChange={(e) => { setEmail(e.target.value); setErro('') }}
        onKeyDown={(e) => e.key === 'Enter' && continuar()} />
      {erro && <p className="erro">{erro}</p>}
      <button className="btn" onClick={continuar}>Continuar</button>
      <fieldset className="simula">
        <legend><b>Teste:</b> este e-mail é de quem?</legend>
        {([
          ['nova', 'Mãe nova, sem conta', false, false],
          ['cliente', 'Cliente do curso, ainda sem conta no app (vira fundadora)', true, false],
          ['conta', 'Já tem conta no app (vai para "Digite sua senha")', true, true],
        ] as const).map(([id, txt, cli, conta]) => (
          <label key={id}>
            <input type="radio" name="simula" checked={perfil.clienteAtual === cli && perfil.temConta === conta}
              onChange={() => atualizar({ clienteAtual: cli, temConta: conta })} />
            <span>{txt}</span>
          </label>
        ))}
      </fieldset>
      <nav className="rodape-legal">
        <a href="#" onClick={(e) => e.preventDefault()}>Termos</a>
        <span>·</span>
        <a href="#" onClick={(e) => e.preventDefault()}>Privacidade</a>
        <span>·</span>
        <a href="#" onClick={(e) => e.preventDefault()}>Ajuda</a>
      </nav>
    </Tela>
  )
}

// 02 · Senha
export function Senha() {
  const nav = useNavigate()
  const [s1, setS1] = useState('')
  const [s2, setS2] = useState('')
  const tam = s1.length >= 8
  const mix = /[a-zA-Z]/.test(s1) && /\d/.test(s1)
  const iguais = s1.length > 0 && s1 === s2
  const ok = tam && mix && iguais
  return (
    <Tela>
      <Progresso etapa={2} />
      <Voltar />
      <h1>Cadastre a sua senha</h1>
      <p className="sub">Você vai usar o e-mail e esta senha para entrar no clube.</p>
      <label>Senha</label>
      <input type="password" autoComplete="new-password" value={s1} onChange={(e) => setS1(e.target.value)} />
      <label>Repita a senha</label>
      <input type="password" autoComplete="new-password" value={s2} onChange={(e) => setS2(e.target.value)} />
      <Check ok={tam}>8 caracteres ou mais</Check>
      <Check ok={mix}>Letras e números</Check>
      <Check ok={iguais}>As duas senhas iguais</Check>
      <button className="btn" disabled={!ok} onClick={() => nav('/cadastro/codigo')}>Criar conta</button>
    </Tela>
  )
}

// 03 · Código de 6 dígitos
export function Codigo() {
  const nav = useNavigate()
  const { perfil } = usePerfil()
  const [dig, setDig] = useState(['', '', '', '', '', ''])
  const [seg, setSeg] = useState(45)
  const refs = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => {
    if (seg <= 0) return
    const t = setTimeout(() => setSeg(seg - 1), 1000)
    return () => clearTimeout(t)
  }, [seg])
  function mudar(i: number, v: string) {
    const nums = v.replace(/\D/g, '')
    if (nums.length > 1) { // colou o código inteiro
      const n = nums.slice(0, 6).split('')
      setDig([...n, ...Array(6 - n.length).fill('')])
      refs.current[Math.min(n.length, 5)]?.focus()
      return
    }
    const novo = [...dig]; novo[i] = nums; setDig(novo)
    if (nums && i < 5) refs.current[i + 1]?.focus()
  }
  const completo = dig.every((d) => d !== '')
  return (
    <Tela>
      <Progresso etapa={3} />
      <Voltar />
      <h1>Digite o código</h1>
      <p className="sub">Enviamos 6 números para <b>{perfil.email || 'seu e-mail'}</b> para confirmar que o e-mail é seu.</p>
      <div className="codigo">
        {dig.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el }} inputMode="numeric" autoComplete="one-time-code"
            maxLength={6} value={d} onChange={(e) => mudar(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus() }} />
        ))}
      </div>
      <p className="nota">{seg > 0 ? `Reenviar código em 0:${String(seg).padStart(2, '0')}` : <a href="#" onClick={(e) => { e.preventDefault(); setSeg(45) }}>Reenviar código</a>}</p>
      <p className="nota teste">Teste: qualquer sequência de 6 números passa.</p>
      <button className="btn" disabled={!completo} onClick={() => nav('/cadastro/dados')}>Confirmar</button>
    </Tela>
  )
}

function mascaraCelular(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 2) return n.length ? `(${n}` : ''
  if (n.length <= 7) return `(${n.slice(0, 2)}) ${n.slice(2)}`
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`
}

// 04 · Dados: nome, celular, estado e cidade (lista)
export function Dados() {
  const nav = useNavigate()
  const { perfil, atualizar } = usePerfil()
  const [tocou, setTocou] = useState(false)
  const cel = perfil.celular.replace(/\D/g, '')
  const cidades = CIDADES_POR_ESTADO[perfil.uf] || []
  const erros = {
    nome: perfil.nome.trim().split(/\s+/).length < 2 ? 'Escreva nome e sobrenome.' : '',
    celular: cel.length !== 11 || cel[2] !== '9' ? 'Celular com DDD, 11 números.' : '',
    uf: !perfil.uf ? 'Escolha o estado.' : '',
    cidade: !perfil.cidade.trim() ? 'Escolha a cidade.' : '',
  }
  const ok = !Object.values(erros).some(Boolean)
  return (
    <Tela>
      <Progresso etapa={4} />
      <h1>Seus dados</h1>
      <p className="sub">O nome aparece na sua carteirinha. O celular só recebe avisos que você autorizar.</p>
      <label>Nome completo</label>
      <input value={perfil.nome} autoComplete="name" onChange={(e) => atualizar({ nome: e.target.value })} />
      {tocou && erros.nome && <p className="erro">{erros.nome}</p>}
      <label>E-mail</label>
      <input value={perfil.email} disabled />
      <label>Celular com DDD</label>
      <input inputMode="tel" autoComplete="tel" placeholder="(51) 90000-0000" value={perfil.celular}
        onChange={(e) => atualizar({ celular: mascaraCelular(e.target.value) })} />
      {tocou && erros.celular && <p className="erro">{erros.celular}</p>}
      <label>Estado</label>
      <select value={perfil.uf} onChange={(e) => atualizar({ uf: e.target.value, cidade: '' })}>
        <option value="">Escolha o estado</option>
        {ESTADOS.map(([uf, nome]) => <option key={uf} value={uf}>{nome}</option>)}
      </select>
      <label>Cidade</label>
      <select value={perfil.cidade} disabled={!perfil.uf} onChange={(e) => atualizar({ cidade: e.target.value })}>
        <option value="">{perfil.uf ? 'Escolha a cidade' : 'Escolha o estado antes'}</option>
        {cidades.map((c) => <option key={c}>{c}</option>)}
      </select>
      {tocou && (erros.uf || erros.cidade) && <p className="erro">{erros.uf || erros.cidade}</p>}
      <button className="btn" onClick={() => { setTocou(true); if (ok) nav('/cadastro/termos') }}>Continuar</button>
    </Tela>
  )
}

// 05 · Termos e consentimentos
export function Termos() {
  const nav = useNavigate()
  const { perfil, atualizar } = usePerfil()
  return (
    <Tela>
      <Progresso etapa={5} />
      <Voltar />
      <h1>Antes de começar</h1>
      <p className="sub">Só o primeiro item é obrigatório. Você muda os outros quando quiser, em Ajustes.</p>
      <div className="caixas">
        <label className="caixa">
          <input type="checkbox" checked={perfil.aceiteTermos} onChange={(e) => atualizar({ aceiteTermos: e.target.checked })} />
          <span><b>Li e aceito os <a href="#" onClick={(e) => e.preventDefault()}>Termos de Uso</a> e a <a href="#" onClick={(e) => e.preventDefault()}>Política de Privacidade</a></b> (obrigatório)</span>
        </label>
        <label className="caixa">
          <input type="checkbox" checked={perfil.aceiteSaude} onChange={(e) => atualizar({ aceiteSaude: e.target.checked })} />
          <span>Usar a data prevista do nascimento para montar a lista. <small>É dado de saúde; dá para apagar quando quiser.</small></span>
        </label>
        <label className="caixa">
          <input type="checkbox" checked={perfil.aceiteMarketing} onChange={(e) => atualizar({ aceiteMarketing: e.target.checked })} />
          <span>Receber descontos por e-mail e WhatsApp</span>
        </label>
      </div>
      <button className="btn" disabled={!perfil.aceiteTermos} onClick={() => nav(perfil.aceiteSaude ? '/cadastro/fase' : '/cadastro/marcas')}>Continuar</button>
    </Tela>
  )
}

// 06 · Fase do bebê
export function Fase() {
  const nav = useNavigate()
  const { perfil, atualizar } = usePerfil()
  const r = calcularFase(perfil.momento, perfil.data)
  const semConsent = !perfil.aceiteSaude
  return (
    <Tela>
      <Progresso etapa={6} />
      <Voltar />
      <h1>Em que momento você está?</h1>
      <button className={`opcao ${perfil.momento === 'gravida' ? 'sel' : ''}`} onClick={() => atualizar({ momento: 'gravida', data: '' })}>
        <span className="ic"><Icone nome="coracao" /></span> Estou grávida
      </button>
      <button className={`opcao ${perfil.momento === 'nasceu' ? 'sel' : ''}`} onClick={() => atualizar({ momento: 'nasceu', data: '' })}>
        <span className="ic"><Icone nome="bebe" /></span> Meu bebê já nasceu
      </button>
      {semConsent && perfil.momento && (
        <p className="aviso">Você não autorizou usar a data na etapa anterior. Sem a data, mostramos a lista completa, sem filtrar pela fase. <a href="#" onClick={(e) => { e.preventDefault(); atualizar({ aceiteSaude: true }) }}>Autorizar agora</a></p>
      )}
      {perfil.momento && !semConsent && (
        <>
          <label>{perfil.momento === 'gravida' ? 'Data prevista do parto' : 'Data de nascimento'}</label>
          <input type="date" value={perfil.data} onChange={(e) => atualizar({ data: e.target.value })} />
          {r && 'rotulo' in r && <div className="fase-calc"><span className="tag">Sua fase</span> {r.rotulo}</div>}
          {r && 'erro' in r && <p className="erro">{r.erro}</p>}
        </>
      )}
      <button className="btn" disabled={!perfil.momento || (!semConsent && !(r && 'rotulo' in r))} onClick={() => nav('/cadastro/marcas')}>Continuar</button>
    </Tela>
  )
}

// 07 · Marcas de interesse
export function Marcas() {
  const nav = useNavigate()
  const { perfil, atualizar } = usePerfil()
  const destino = perfil.clienteAtual ? '/inicio/socia' : '/inicio/gratuita'
  useEffect(() => { if (!perfil.aceiteSaude && (perfil.momento || perfil.data)) atualizar({ momento: '', data: '' }) }, [])
  function alternar(m: string) {
    atualizar({ marcas: perfil.marcas.includes(m) ? perfil.marcas.filter((x) => x !== m) : [...perfil.marcas, m] })
  }
  return (
    <Tela>
      <Progresso etapa={7} />
      <div className="topo-pular">
        <Voltar />
        <button className="link" onClick={() => nav(destino)}>Pular</button>
      </div>
      <h1>Quais marcas você quer acompanhar?</h1>
      <p className="sub">Avisamos quando sair cupom ou oferta delas. Toque para escolher.</p>
      <div className="grade-marcas">
        {MARCAS.map((m) => (
          <button key={m} className={`marca ${perfil.marcas.includes(m) ? 'sel' : ''}`} onClick={() => alternar(m)}>{m}</button>
        ))}
      </div>
      {perfil.clienteAtual && <p className="aviso ok">Você já é cliente: sua planilha do enxoval continua na sua conta e aparece no app.</p>}
      <button className="btn" onClick={() => nav(destino)}>
        {perfil.marcas.length ? `Seguir ${perfil.marcas.length} ${perfil.marcas.length === 1 ? 'marca' : 'marcas'}` : 'Continuar'}
      </button>
    </Tela>
  )
}
