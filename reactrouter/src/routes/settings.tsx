import { useStore } from '@tanstack/react-store'
import { createFileRoute, Link } from '@tanstack/react-router'
import { appStore, setSidebarFijo, setTheme } from '../store/appStore'

export const Route = createFileRoute('/settings')({
  component: Settings,
})

function Settings() {
  const { sidebarFijo, theme } = useStore(appStore, (state) => ({
    sidebarFijo: state.sidebarFijo,
    theme: state.theme,
  }))

  const themeClasses = theme === 'dark' ? 'bg-gray-900 text-white p-4' : 'bg-white text-black p-4'

  const selectClasses =
    theme === 'dark'
      ? 'border p-2 rounded w-full bg-gray-700 text-white border-gray-500'
      : 'border p-2 rounded w-full bg-white text-black border-gray-300'

  const optionClasses =
    theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white text-black'

  return (
    <div className={themeClasses}>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Tema de la aplicación</label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as 'dark' | 'light')}
          className={selectClasses}
        >
          <option value="light" className={optionClasses}>
            Light
          </option>
          <option value="dark" className={optionClasses}>
            Dark
          </option>
        </select>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Menú lateral</label>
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

      <Link to="/" className="text-blue-400 hover:underline">
        ← Volver a Inicio
      </Link>
    </div>
  )
}
