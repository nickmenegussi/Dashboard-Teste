import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [otpEmail, setOtpEmail] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('@Auth:token')
    const u = localStorage.getItem('@Auth:user')
    if (token && u) setUser(JSON.parse(u))
  }, [])

  async function register(name, email, password){
    await api.post('/auth/register', { name, email, password })
  }

  async function login(email, password){
    const res = await api.post('/auth/login', { email, password })
    const { user, otpMessage, token } = res.data.data
    setUser(user)
    localStorage.setItem('@Auth:user', JSON.stringify(user))
    localStorage.setItem('@Auth:token', token) // temp during OTP
    setOtpEmail(email)
    setIsVerifying(true)
    navigate('/auth/otp')
  }

  async function sendOtp(email = otpEmail){
    await api.post('/auth/otp/send', { email })
  }

  async function verifyOtp(code){
    const res = await api.post('/auth/otp/verify', { email: otpEmail, code })
    const token = res.data.data.token
    localStorage.setItem('@Auth:token', token)
    setIsVerifying(false)
    navigate('/dashboard/overview')
  }

  function logout(){
    localStorage.removeItem('@Auth:token')
    localStorage.removeItem('@Auth:user')
    setUser(null); setOtpEmail(''); setIsVerifying(false)
    navigate('/auth/login')
  }

  const value = { user, otpEmail, isVerifying, register, login, sendOtp, verifyOtp, logout }
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
