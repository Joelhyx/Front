import { createStore } from '@tanstack/react-store'

export interface AppState {
  sidebarFijo: boolean
  theme: 'dark' | 'light'
  listaTareas: string[]
}

export const initialState: AppState = {
  sidebarFijo: false,
  theme: 'light',
  listaTareas: [],
}

export const appStore = createStore(initialState)

export function setSidebarFijo(value: boolean) {
  appStore.setState((state) => ({
    ...state,
    sidebarFijo: value,
  }))
}

export function setTheme(theme: 'dark' | 'light') {
  appStore.setState((state) => ({
    ...state,
    theme,
  }))
}

export function agregarTarea(texto: string) {
  appStore.setState((state) => ({
    ...state,
    listaTareas: [...state.listaTareas, texto],
  }))
}

export function eliminarTarea(index: number) {
  appStore.setState((state) => ({
    ...state,
    listaTareas: state.listaTareas.filter((_, i) => i !== index),
  }))
}
