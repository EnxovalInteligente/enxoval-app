import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Estado do teste, guardado só no navegador (sessionStorage).
// Não grava nada no Supabase.

export type Perfil = {
  email: string
  metodo: 'google' | 'email' | ''
  clienteAtual: boolean // simula "e-mail já está na base de clientes" => fundadora
  temConta: boolean // simula "e-mail já tem conta no app" => vai para o login
  nome: string
  celular: string
  uf: string
  cidade: string
  aceiteTermos: boolean
  aceiteSaude: boolean
  aceiteMarketing: boolean
  momento: 'gravida' | 'nasceu' | ''
  data: string // AAAA-MM-DD
  marcas: string[]
}

export const PERFIL_VAZIO: Perfil = {
  email: '', metodo: '', clienteAtual: false, temConta: false, nome: '', celular: '', uf: '', cidade: '',
  aceiteTermos: false, aceiteSaude: false, aceiteMarketing: false, momento: '', data: '', marcas: [],
}

type Ctx = { perfil: Perfil; atualizar: (p: Partial<Perfil>) => void; zerar: () => void }
const PerfilCtx = createContext<Ctx | null>(null)
const CHAVE = 'enxoval-app-teste'

export function PerfilProvider({ children }: { children: ReactNode }) {
  const [perfil, setPerfil] = useState<Perfil>(() => {
    try {
      const s = sessionStorage.getItem(CHAVE)
      return s ? { ...PERFIL_VAZIO, ...JSON.parse(s) } : PERFIL_VAZIO
    } catch {
      return PERFIL_VAZIO
    }
  })
  useEffect(() => { try { sessionStorage.setItem(CHAVE, JSON.stringify(perfil)) } catch { /* navegador sem armazenamento */ } }, [perfil])
  return (
    <PerfilCtx.Provider value={{
      perfil,
      atualizar: (p) => setPerfil((a) => ({ ...a, ...p })),
      zerar: () => setPerfil(PERFIL_VAZIO),
    }}>
      {children}
    </PerfilCtx.Provider>
  )
}

export function usePerfil() {
  const c = useContext(PerfilCtx)
  if (!c) throw new Error('usePerfil fora do PerfilProvider')
  return c
}

// Fase do bebê a partir da data (DPP se grávida, nascimento se nasceu)
export function calcularFase(momento: Perfil['momento'], data: string, hoje = new Date()) {
  if (!momento || !data) return null
  const d = new Date(data + 'T12:00:00')
  if (isNaN(d.getTime())) return null
  const dias = Math.round((d.getTime() - hoje.getTime()) / 86400000)
  if (momento === 'gravida') {
    if (dias < 0) return { erro: 'A data prevista já passou. Se o bebê nasceu, escolha "Meu bebê já nasceu".' }
    const semanas = 40 - Math.floor(dias / 7)
    if (semanas < 4) return { erro: 'Confira a data: ela está a mais de 9 meses daqui.' }
    return { rotulo: `Gestante · ${semanas} semanas`, fase: 'Gestação' }
  }
  if (dias > 0) return { erro: 'A data de nascimento está no futuro.' }
  const meses = Math.floor(-dias / 30.44)
  const fase = meses < 3 ? 'Primeiros meses (0 a 3)' : meses < 6 ? '3 a 6 meses' : meses < 12 ? '6 a 12 meses' : 'Mais de 12 meses'
  const idade = meses === 0 ? 'recém-nascido' : meses === 1 ? '1 mês' : `${meses} meses`
  return { rotulo: `Bebê com ${idade} · ${fase}`, fase }
}

export function primeiroNome(nome: string) {
  return nome.trim().split(/\s+/)[0] || 'Mariana'
}
