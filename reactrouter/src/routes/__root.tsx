import '../styles.css'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { useStore } from '@tanstack/react-store'
import { appStore } from '../store/appStore'
import { UserProvider } from '../context/UserContext'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const { theme, sidebarFijo } = useStore(appStore, (state) => ({
    theme: state.theme,
    sidebarFijo: state.sidebarFijo,
  }))

  const themeClasses = theme === 'dark' ? 'bg-gray-900 text-white min-h-screen' : 'bg-white text-black min-h-screen'

  return (
    <UserProvider>
      <div className={themeClasses}>
        <div className="flex h-screen overflow-hidden">
          <Header />
          <div className={`flex-1 p-4 overflow-y-auto ${sidebarFijo ? 'ml-72' : ''}`}>
            <Outlet />
          </div>
        </div>
      </div>
    </UserProvider>
  )
}
