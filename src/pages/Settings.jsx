import { useAuth } from '../modules/auth/AuthContext'
export default function Settings(){
  const { user } = useAuth()
  return (
    <div className="card p-4">
      <div className="text-lg font-semibold">Perfil</div>
      <div className="text-sm text-gray-600">Nome: {user?.name}</div>
      <div className="text-sm text-gray-600">E-mail: {user?.email}</div>
    </div>
  )
}
