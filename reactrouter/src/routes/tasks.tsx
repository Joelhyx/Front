import { useState } from 'react'
import { useStore } from '@tanstack/react-store'
import { createFileRoute, Link } from '@tanstack/react-router'
import { appStore, agregarTarea, eliminarTarea } from '../store/appStore'

export const Route = createFileRoute('/tasks')({
  component: Tasks,
})

function Tasks() {
  const { theme, listaTareas } = useStore(appStore, (state) => ({
    theme: state.theme,
    listaTareas: state.listaTareas,
  }))

  const [texto, setTexto] = useState('')

  const themeClasses = theme === 'dark' ? 'bg-gray-900 text-white p-4' : 'bg-white text-black p-4'

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault()
    if (texto.trim()) {
      agregarTarea(texto)
      setTexto('')
    }
  }

  return (
    <div className={themeClasses}>
      <h1 className="text-2xl font-bold mb-6">Tasks</h1>

      <form onSubmit={manejarEnvio} className="mb-6">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Texto de la nueva tarea"
          className="border p-2 rounded mr-2 w-64"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Agregar tarea
        </button>
      </form>

      <ul className="space-y-2">
        {listaTareas.length === 0 && (
          <li className="text-gray-500">No hay tareas pendientes.</li>
        )}
        {listaTareas.map((tarea, index) => (
          <li key={index} className="flex justify-between items-center p-2 border rounded">
            <span>{tarea}</span>
            <button
              onClick={() => eliminarTarea(index)}
              className="text-red-500 hover:underline text-sm"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <Link to="/" className="text-blue-600 hover:underline mt-4 block">
        ← Volver a Inicio
      </Link>
    </div>
  )
}
