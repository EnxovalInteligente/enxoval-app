import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PerfilProvider } from './estado'
import { Codigo, Dados, Entrar, Fase, Marcas, Senha, Termos } from './telas/Onboarding'
import { Inicio } from './telas/Inicio'
import { Cupons, EmBreve } from './telas/Cupons'
import { LoginCodigo, LoginNovaSenha, LoginSenha } from './telas/Login'
import { Decisoes } from './telas/Decisoes'
import { PainelCupons, PainelLote, PainelNovoLote } from './telas/Painel'
import './estilo.css'

// Build para pré-visualização fora da Vercel (sem URL própria): navegação em memória.
const Roteador = import.meta.env.VITE_MEMORIA ? MemoryRouter : BrowserRouter

function Moldura({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const largo = typeof window !== 'undefined' && window.innerWidth >= 900
  const [modo, setModo] = React.useState<'celular' | 'computador'>(() => {
    try { return (sessionStorage.getItem('modo-tela') as 'celular' | 'computador') || 'computador' } catch { return 'computador' }
  })
  const escolher = (m: 'celular' | 'computador') => { setModo(m); try { sessionStorage.setItem('modo-tela', m) } catch { /* sem armazenamento */ } }
  const pc = largo && modo === 'computador'
  return (
    <div className={`moldura ${pc ? 'modo-pc' : ''}`}>
      <div className="faixa-teste">
        <Link to="/">← Decisões e telas</Link>
        {largo && (
          <span className="alternar">
            Ver como:
            <button className={modo === 'celular' ? 'on' : ''} onClick={() => escolher('celular')}>Celular</button>
            <button className={modo === 'computador' ? 'on' : ''} onClick={() => escolher('computador')}>Computador</button>
          </span>
        )}
        <span>Versão de teste · {pathname.startsWith('/cadastro') ? 'Cadastro' : pathname.startsWith('/entrar') ? 'Login' : /\/inicio\/(gratuita|convidada)/.test(pathname) ? 'Conta gratuita' : 'Área da sócia'}{pathname.startsWith('/cadastro') || pathname.startsWith('/entrar') ? '' : ' · valores de exemplo'}</span>
      </div>
      <div className="celular">{children}</div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Decisoes />} />
      <Route path="/cadastro" element={<Navigate to="/cadastro/entrar" replace />} />
      <Route path="/cadastro/entrar" element={<Moldura><Entrar /></Moldura>} />
      <Route path="/cadastro/senha" element={<Moldura><Senha /></Moldura>} />
      <Route path="/cadastro/codigo" element={<Moldura><Codigo /></Moldura>} />
      <Route path="/cadastro/dados" element={<Moldura><Dados /></Moldura>} />
      <Route path="/cadastro/termos" element={<Moldura><Termos /></Moldura>} />
      <Route path="/cadastro/fase" element={<Moldura><Fase /></Moldura>} />
      <Route path="/cadastro/marcas" element={<Moldura><Marcas /></Moldura>} />
      <Route path="/entrar/senha" element={<Moldura><LoginSenha /></Moldura>} />
      <Route path="/entrar/esqueci" element={<Moldura><LoginCodigo /></Moldura>} />
      <Route path="/entrar/nova-senha" element={<Moldura><LoginNovaSenha /></Moldura>} />
      <Route path="/inicio/socia" element={<Moldura><Inicio tipo="socia" /></Moldura>} />
      <Route path="/inicio/gratuita" element={<Moldura><Inicio tipo="gratuita" /></Moldura>} />
      <Route path="/inicio/convidada" element={<Moldura><Inicio tipo="convidada" /></Moldura>} />
      <Route path="/inicio/vantagens" element={<Moldura><Inicio tipo="gratuita" vantagensAberta /></Moldura>} />
      <Route path="/cupons" element={<Moldura><Cupons /></Moldura>} />
      <Route path="/ofertas" element={<Moldura><EmBreve aba="ofertas" titulo="Ofertas" /></Moldura>} />
      <Route path="/forum" element={<Moldura><EmBreve aba="forum" titulo="Fórum" /></Moldura>} />
      <Route path="/lista" element={<Moldura><EmBreve aba="lista" titulo="Minha lista" /></Moldura>} />
      <Route path="/clube" element={<Moldura><EmBreve aba="clube" titulo="Meu clube" /></Moldura>} />
      <Route path="/admin" element={<Navigate to="/admin/cupons" replace />} />
      <Route path="/admin/cupons" element={<PainelCupons />} />
      <Route path="/admin/cupons/novo" element={<PainelNovoLote />} />
      <Route path="/admin/cupons/:id" element={<PainelLote />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Roteador>
      <PerfilProvider><App /></PerfilProvider>
    </Roteador>
  </React.StrictMode>,
)
