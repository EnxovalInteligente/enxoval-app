import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Tela, Voltar } from '../comum'
import { usePerfil } from '../estado'

// Fluxo de login de quem JÁ TEM conta (desenhos login-02 e login-03).
// Simulação: a senha certa no teste é "teste123".
const SENHA_TESTE = 'teste123'
const LIMITE = 5

// 02 · Digite sua senha
export function LoginSenha() {
  const nav = useNavigate()
  const { perfil } = usePerfil()
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState(0)
  const [msg, setMsg] = useState('')
  const travado = erros >= LIMITE
  function entrar() {
    if (travado) return
    if (senha === SENHA_TESTE) return nav('/inicio/socia')
    const n = erros + 1
    setErros(n)
    setSenha('')
    setMsg(n >= LIMITE
      ? 'Muitas tentativas. Por segurança, o login deste e-mail ficou travado por 15 minutos. Você pode usar "Esqueci a senha" agora.'
      : `Senha incorreta. ${LIMITE - n === 1 ? 'Resta 1 tentativa' : `Restam ${LIMITE - n} tentativas`} antes de travar por 15 minutos.`)
  }
  return (
    <Tela>
      <Voltar />
      <h1>Digite sua senha</h1>
      <div className="email-fixo">
        <span>{perfil.email || 'mariana@email.com'}</span>
        <button className="link" onClick={() => nav('/cadastro/entrar')}>Trocar</button>
      </div>
      <label>Senha</label>
      <input type="password" autoComplete="current-password" value={senha} disabled={travado}
        onChange={(e) => { setSenha(e.target.value); setMsg(travado ? msg : '') }}
        onKeyDown={(e) => e.key === 'Enter' && entrar()} />
      <div className="direita"><button className="link rosa-link" onClick={() => nav('/entrar/esqueci')}>Esqueci a senha</button></div>
      {msg && <p className={travado ? 'aviso' : 'erro'}>{msg}</p>}
      <button className="btn" disabled={!senha || travado} onClick={entrar}>Entrar</button>
      <p className="nota teste">Teste: a senha certa é "{SENHA_TESTE}". Erre 5 vezes para ver o travamento.</p>
    </Tela>
  )
}

// 03a · Esqueci a senha: código de 6 números
export function LoginCodigo() {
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
    if (nums.length > 1) {
      const n = nums.slice(0, 6).split('')
      setDig([...n, ...Array(6 - n.length).fill('')])
      refs.current[Math.min(n.length, 5)]?.focus()
      return
    }
    const novo = [...dig]; novo[i] = nums; setDig(novo)
    if (nums && i < 5) refs.current[i + 1]?.focus()
  }
  return (
    <Tela>
      <Voltar />
      <h1>Recuperar a senha</h1>
      <p className="sub">Se existir uma conta com <b>{perfil.email || 'este e-mail'}</b>, enviamos 6 números para criar uma senha nova. O código vale 10 minutos.</p>
      <div className="codigo">
        {dig.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el }} inputMode="numeric" autoComplete="one-time-code"
            maxLength={6} value={d} onChange={(e) => mudar(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus() }} />
        ))}
      </div>
      <p className="nota">{seg > 0 ? `Reenviar código em 0:${String(seg).padStart(2, '0')}` : <a href="#" onClick={(e) => { e.preventDefault(); setSeg(45) }}>Reenviar código</a>}</p>
      <p className="nota teste">Teste: qualquer sequência de 6 números passa.</p>
      <button className="btn" disabled={!dig.every(Boolean)} onClick={() => nav('/entrar/nova-senha')}>Continuar</button>
    </Tela>
  )
}

// 03b · Crie uma senha nova
export function LoginNovaSenha() {
  const nav = useNavigate()
  const [s1, setS1] = useState('')
  const [s2, setS2] = useState('')
  const tam = s1.length >= 8
  const mix = /[a-zA-Z]/.test(s1) && /\d/.test(s1)
  const iguais = s1.length > 0 && s1 === s2
  return (
    <Tela>
      <Voltar />
      <h1>Crie uma senha nova</h1>
      <p className="sub">A senha antiga para de funcionar em todos os aparelhos.</p>
      <label>Senha</label>
      <input type="password" autoComplete="new-password" placeholder="Mínimo de 8 caracteres" value={s1} onChange={(e) => setS1(e.target.value)} />
      <label>Repita a senha</label>
      <input type="password" autoComplete="new-password" placeholder="Mesma senha" value={s2} onChange={(e) => setS2(e.target.value)} />
      <Check ok={tam}>8 caracteres ou mais</Check>
      <Check ok={mix}>Letras e números</Check>
      <Check ok={iguais}>As duas senhas iguais</Check>
      <button className="btn" disabled={!(tam && mix && iguais)} onClick={() => nav('/inicio/socia')}>Salvar e entrar</button>
    </Tela>
  )
}
