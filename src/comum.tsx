import { type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from './img/logo.png'

export function Logo({ pequeno = false }: { pequeno?: boolean }) {
  return (
    <div className={pequeno ? 'logo logo-p' : 'logo'}>
      <span className="pill-clube">Clube</span>
      <img src={logo} alt="Enxoval Inteligente" />
    </div>
  )
}

export function Tela({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`tela ${className}`}>{children}</div>
}

export function Voltar() {
  const nav = useNavigate()
  return (
    <button className="voltar" onClick={() => nav(-1)} aria-label="Voltar">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
    </button>
  )
}

export function Progresso({ etapa }: { etapa: number }) {
  return (
    <div className="progresso" aria-label={`Etapa ${etapa} de 7`}>
      {Array.from({ length: 7 }, (_, i) => <span key={i} className={i < etapa ? 'on' : ''} />)}
    </div>
  )
}

export function Check({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className={`regra ${ok ? 'ok' : ''}`}>
      <span className="bolinha">{ok ? '✓' : ''}</span>
      {children}
    </div>
  )
}

export function Icone({ nome, tam = 20 }: { nome: string; tam?: number }) {
  const p = { width: tam, height: tam, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (nome) {
    case 'inicio': return <svg {...p}><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z" /></svg>
    case 'cupons': return <svg {...p}><path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z" /><path d="M10 6v12" strokeDasharray="2 2" /></svg>
    case 'ofertas': return <svg {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
    case 'forum': return <svg {...p}><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></svg>
    case 'lista': return <svg {...p}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
    case 'clube': return <svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>
    case 'sino': return <svg {...p}><path d="M6 16V11a6 6 0 1112 0v5l2 2H4z" /><path d="M10 21h4" /></svg>
    case 'cadeado': return <svg {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 118 0v3" /></svg>
    case 'coracao': return <svg {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
    case 'bebe': return <svg {...p}><circle cx="12" cy="9" r="5" /><path d="M10 9h.01M14 9h.01M10.5 11.5c.8.6 2.2.6 3 0M7 21c.5-3 2.5-5 5-5s4.5 2 5 5" /></svg>
    case 'presente': return <svg {...p}><rect x="3" y="8" width="18" height="4" /><path d="M5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" /></svg>
    case 'fogo': return <svg {...p}><path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z" /></svg>
    case 'lupa': return <svg {...p}><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>
    case 'seta': return <svg {...p}><path d="M9 6l6 6-6 6" /></svg>
    case 'x': return <svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
    default: return <svg {...p}><path d="M5 7h14M5 12h14M5 17h9" /></svg>
  }
}
