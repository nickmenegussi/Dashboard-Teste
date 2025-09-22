import { useEffect, useState } from 'react'
import { useAuth } from '../../modules/auth/AuthContext'

export default function Otp(){
  const { otpEmail, sendOtp, verifyOtp } = useAuth()
  const [code, setCode] = useState('')

  useEffect(()=>{ if(otpEmail) sendOtp(otpEmail) }, [otpEmail])

  async function submit(e){
    e.preventDefault()
    try{ await verifyOtp(code) }catch(e){ alert(e?.response?.data?.message || 'Erro') }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={submit} className="card p-6 w-full max-w-md space-y-4">
        <div className="text-2xl font-bold">Verifique seu e‑mail</div>
        <div className="text-sm text-gray-600">Enviamos um código de 6 dígitos para <b>{otpEmail}</b> (simulado).</div>
        <input className="input tracking-widest text-center text-xl" maxLength={6} placeholder="______" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))} />
        <button className="btn w-full" type="submit">Verificar</button>
        <button className="btn-ghost w-full" onClick={(e)=>{e.preventDefault(); sendOtp(otpEmail)}}>Reenviar código</button>
      </form>
    </div>
  )
}
