import { useState } from 'react'
import { useAuth } from '../../modules/auth/AuthContext'
import { Link } from 'react-router-dom'

export default function Login(){
  const { login } = useAuth()
  const [email, setEmail] = useState('admin@casa.com')
  const [password, setPassword] = useState('123456')

  async function submit(e){
    e.preventDefault()
    try{ await login(email, password) }catch(e){ alert(e?.response?.data?.message || 'Erro') }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 ">
      <form onSubmit={submit} className="card p-6 w-full max-w-md space-y-4">
        <div className="text-2xl font-bold">Entrar</div>
        <input className="input" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn w-full" type="submit">Continuar</button>
        <div className="text-sm text-center">Não tem conta? <Link to="/auth/register" className="link">Cadastre-se</Link></div>
      </form>
    </div>
  )
}
