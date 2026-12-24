import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/rosarivo/latin-400.css'
import '@fontsource-variable/archivo/wght.css'
import './estilos.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
