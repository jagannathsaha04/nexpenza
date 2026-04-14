import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply dark theme before first paint to avoid flash
const stored = localStorage.getItem('nexpenza-theme')
try {
  const parsed = stored ? JSON.parse(stored) : null
  const theme = parsed?.state?.theme ?? 'dark'
  if (theme !== 'light') document.documentElement.classList.add('dark')
} catch {
  document.documentElement.classList.add('dark')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
