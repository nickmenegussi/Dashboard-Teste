import { NavLink } from 'react-router-dom'
import { useAuth } from '../../modules/auth/AuthContext'

import DashboardIcon from '@mui/icons-material/Dashboard';
import MicIcon from '@mui/icons-material/Mic';               // Palestras
import PeopleIcon from '@mui/icons-material/People';         // Usuários
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'; // Biblioteca
import EventIcon from '@mui/icons-material/Event';           // Calendário
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'; // Voluntariado
import SettingsIcon from '@mui/icons-material/Settings';     // Configurações


const items = [
  { to: '/dashboard/overview', label: 'Dashboard', icon: <DashboardIcon /> },
  { to: '/dashboard/lectures', label: 'Palestras', icon: <MicIcon /> },
  { to: '/dashboard/users', label: 'Usuários', icon: <PeopleIcon /> },
  { to: '/dashboard/library', label: 'Biblioteca', icon: <LibraryBooksIcon /> },
  { to: '/dashboard/calendar', label: 'Calendário', icon: <EventIcon /> },
  { to: '/dashboard/volunteers', label: 'Voluntariado', icon: <VolunteerActivismIcon /> },
  { to: '/dashboard/settings', label: 'Configurações', icon: <SettingsIcon /> },
  { to: '/dashboard/Analise', label: 'Analises', icon: <SettingsIcon /> },
]

function Avatar({ name, email }) {
  const initial = (name || email || '?').trim()[0]?.toUpperCase() || '?'
  return <div className="w-10 h-10 rounded-full bg-brand-600 text-white grid place-items-center font-bold">{initial}</div>
}

export default function Sidebar({ onNavigate }) {
  const { user } = useAuth()
  return (
    <div className="card p-3 h-full flex flex-col">
      {/* Topo */}
      <div className="pb-3">
        <div className="font-bold text-lg">MUI Pro</div>
        <div className="text-xs text-gray-500">{user?.email || 'admin@pro.app'}</div>
      </div>

      {/* Navegação */}
      <nav className="space-y-1 overflow-y-auto">
        {items.map(i => (
          <NavLink
            key={i.to}
            to={i.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 px-4 py-3 rounded-2xl transition',
                'text-[15px] hover:bg-gray-100 dark:hover:bg-gray-700',
                isActive ? 'bg-gray-200 dark:bg-gray-700 font-semibold' : ''
              ].join(' ')
            }
          > 
            <span className="text-lg opacity-80">{i.icon}</span>
            <span className="truncate">{i.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Rodapé com usuário */}
      <div className="mt-auto pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mt-3">
          <Avatar name={user?.name} email={user?.email} />
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{user?.name || 'Usuário'}</div>
            <div className="text-xs text-gray-500 truncate">{user?.email || 'email@exemplo.com'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
