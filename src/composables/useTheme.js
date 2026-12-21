import { readonly, ref } from 'vue'

const STORAGE_KEY = 'gallbet-theme'
const theme = ref('light')
let initialized = false

export function initializeTheme() {
  if (initialized) return

  const savedTheme = localStorage.getItem(STORAGE_KEY)
  theme.value = savedTheme === 'dark' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme.value
  initialized = true
}

export function useTheme() {
  initializeTheme()

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme.value
    localStorage.setItem(STORAGE_KEY, theme.value)
  }

  return {
    theme: readonly(theme),
    toggleTheme
  }
}
