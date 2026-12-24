import { useEffect, useState } from 'react'
import { enlaceWhatsApp } from '../pedido'
import { publico } from './Foto'

const enlaces = [
  ['#guitarras', 'Guitarras'],
  ['#taller', 'El taller'],
  ['#reparaciones', 'Reparaciones'],
  ['#pedido', 'Pedido'],
]

export function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    if (!abierto) return
    const alApretar = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    document.addEventListener('keydown', alApretar)
    return () => document.removeEventListener('keydown', alApretar)
  }, [abierto])

  return (
    <header>
      <a className="marca" href="#inicio">
        <img src={publico('marca/isotipo.svg')} alt="" width="36" height="46" />
        <span>Andrés Gutiérrez</span>
      </a>
      <nav aria-label="Secciones">
        {/* En celular los enlaces se abren con este botón; en pantallas anchas se ven siempre. */}
        <button
          type="button"
          className="menu"
          aria-expanded={abierto}
          aria-controls="secciones"
          onClick={() => setAbierto(!abierto)}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
          <span className="sr">Secciones</span>
        </button>
        <ul id="secciones" className={abierto ? 'abierto' : undefined}>
          {enlaces.map(([href, texto]) => (
            <li key={href}>
              <a href={href} onClick={() => setAbierto(false)}>
                {texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn borde" href={enlaceWhatsApp()} target="_blank" rel="noopener">
        WhatsApp
      </a>
    </header>
  )
}
