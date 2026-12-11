import { useStore } from '@tanstack/react-store'
import { createFileRoute, Link } from '@tanstack/react-router'
import { appStore } from '../store/appStore'

export const Route = createFileRoute('/hola')({
  component: Hola,
})

function Hola() {
  const { theme } = useStore(appStore, (state) => ({ theme: state.theme }))

  const themeClasses = theme === 'dark' ? 'bg-gray-900 text-white p-4' : 'bg-white text-black p-4'

  return (
    <div className={themeClasses}>
      <h1 className="text-2xl font-bold mb-4">Hola</h1>
      <p className="mb-4">Esta es la página Hola.</p>
      <Link to="/" className="text-blue-600 hover:underline">
        ← Volver a Inicio
      </Link>
    </div>
  )
}
