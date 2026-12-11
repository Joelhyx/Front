import { useStore } from '@tanstack/react-store'
import { Link } from '@tanstack/react-router'
import { appStore, setSidebarFijo } from '../store/appStore'

const menuItems = [
  { to: '/', icon: '🏠', label: 'Inicio' },
  { to: '/about', icon: 'ℹ️', label: 'About' },
  { to: '/contacto', icon: '📞', label: 'Contacto' },
  { to: '/hola', icon: '👋', label: 'Hola' },
  { to: '/adios', icon: '👋👋', label: 'Adiós' },
  { to: '/settings', icon: '⚙️', label: 'Settings' },
  { to: '/tasks', icon: '✅', label: 'Tasks' },
]

export function Header() {
  const { sidebarFijo, theme } = useStore(appStore, (state) => ({
    sidebarFijo: state.sidebarFijo,
    theme: state.theme,
  }))

  const isDark = theme === 'dark'

  const navClasses = isDark
    ? sidebarFijo
      ? 'fixed top-0 left-0 w-64 h-screen bg-gray-900 border-r text-white overflow-y-auto flex flex-col border-b border-gray-700'
      : 'bg-gray-900 flex flex-col items-start text-white w-30 overflow-hidden border-b border-gray-700'
    : sidebarFijo
      ? 'fixed top-0 left-0 w-64 h-screen bg-gray-200 border-r text-black overflow-y-auto flex flex-col'
      : 'bg-gray-200 flex flex-col items-start text-black w-30 overflow-hidden'

  const selectClasses = isDark
    ? 'border p-2 rounded w-full bg-gray-700 text-white border-gray-500'
    : 'border p-2 rounded w-full bg-gray-200 text-black border-gray-400'

  const optionClasses = isDark ? 'bg-gray-700 text-white' : 'bg-gray-200 text-black'

  return (
    <nav className={navClasses}>
      <div className="mb-6 space-y-4 w-full">
        <label className="block text-sm font-medium">Menú lateral</label>
        <select
          value={sidebarFijo ? 'fijo' : 'dinamico'}
          onChange={(e) => setSidebarFijo(e.target.value === 'fijo')}
          className={selectClasses}
        >
          <option value="dinamico" className={optionClasses}>
            Dinámico
          </option>
          <option value="fijo" className={optionClasses}>
            Fijo
          </option>
        </select>
      </div>

      <div className="space-y-1 flex flex-col">
        {menuItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-300 transition-colors ${
              sidebarFijo ? 'w-full justify-start' : 'justify-center px-1'
            }`}
          >
            <span className={`text-base whitespace-nowrap ${sidebarFijo ? '' : 'text-center w-8'}`}>{item.icon}</span>
            {sidebarFijo && <span className="text-sm">{item.label}</span>}
          </Link>
        ))}
      </div>
    </nav>
  )
}
