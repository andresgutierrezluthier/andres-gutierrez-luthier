import { useState } from 'react'
import { Cabecera } from './componentes/Cabecera'
import { Ficha } from './componentes/Ficha'
import { Foto, publico } from './componentes/Foto'
import { Pedido } from './componentes/Pedido'
import { contacto, guitarraConcurso, numero20, pasos, premio } from './datos'
import { enlaceWhatsApp, type Modo } from './pedido'

export function App() {
  const [modo, setModo] = useState<Modo>('construir')

  // Cada botón de la página abre el formulario en su modo y deja el foco en el primer campo.
  function pedir(nuevo: Modo) {
    setModo(nuevo)
    document.getElementById('pedido')?.scrollIntoView()
    document.getElementById('f-nombre')?.focus({ preventScroll: true })
  }

  return (
    <>
      <Cabecera />
      <main>
        <section className="hero" id="inicio">
          <Foto
            className="foto"
            nombre="concurso-frente"
            prioritaria
            alt="Guitarra de tapa de cedro y aros de jacarandá, hecha por Andrés Gutiérrez"
          />
          <div className="texto">
            <h1>Guitarras hechas a mano en Tafí Viejo</h1>
            <p>
              Andrés Gutiérrez construye guitarras, charangos y otros instrumentos de cuerda por encargo. También repara
              el que ya tenés.
            </p>
            <div className="acciones">
              <button className="btn lleno" onClick={() => pedir('construir')}>
                Encargar un instrumento
              </button>
              <button className="btn borde" onClick={() => pedir('reparar')}>
                Reparar mi instrumento
              </button>
            </div>
            <p className="premio">{premio}</p>
          </div>
        </section>

        <section className="claro" id="guitarras">
          <h2>Guitarras terminadas</h2>
          <article className="pieza">
            <div className="info">
              <h3>La número 20</h3>
              <p>Con corte, para llegar cómodo a los últimos trastes.</p>
              <Ficha filas={numero20} />
            </div>
            <Foto nombre="n20-frente" alt="Guitarra número 20 de frente, apoyada en una pared" />
            <Foto nombre="n20-fondo" alt="Fondo de algarrobo flameado de la número 20" />
            <Foto nombre="n20-roseta" alt="Detalle de la roseta, con la etiqueta firmada adentro" />
          </article>
          <article className="pieza par">
            <Foto nombre="concurso-clavijero" alt="Clavijero con veta simétrica de la guitarra del concurso" />
            <div className="info">
              <h3>La del concurso</h3>
              <p>El jurado le dio la Mención en Sonido en 2025.</p>
              <Ficha filas={guitarraConcurso} />
            </div>
            <figure>
              <Foto nombre="mango-flameado" alt="Mango de veta flameada al sol de la tarde" />
              <figcaption>Otra guitarra: mango flameado y fondo con cuña clara al centro.</figcaption>
            </figure>
          </article>
        </section>

        <section className="oscuro" id="taller">
          <h2>Cómo nace una guitarra</h2>
          <ol className="pasos">
            {pasos.map((paso) => (
              <li key={paso.titulo}>
                <Foto nombre={paso.foto} alt={paso.alt} />
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </li>
            ))}
          </ol>
          <button className="btn lleno" onClick={() => pedir('construir')}>
            Encargar un instrumento
          </button>
        </section>

        <section className="repara" id="reparaciones">
          <Foto nombre="taller-cuchillo" alt="Manos de Andrés tallando la unión del mango con un cuchillo" />
          <div>
            <h2>¿Tu instrumento necesita arreglo?</h2>
            <p>
              Un puente despegado, una tapa rajada, cuerdas que quedaron altas. Contale a Andrés qué le pasa y mandale
              fotos. Él te responde por WhatsApp y coordinan para que lo vea.
            </p>
            <button className="btn noche" onClick={() => pedir('reparar')}>
              Reparar mi instrumento
            </button>
          </div>
        </section>

        <section className="claro" id="pedido">
          <h2>{modo === 'construir' ? 'Encargá tu instrumento' : 'Reparemos tu instrumento'}</h2>
          <Pedido modo={modo} alCambiarModo={setModo} />
        </section>
      </main>

      <footer>
        <img src={publico('marca/logo-completo.svg')} width="230" height="83" loading="lazy" alt="Andrés Gutiérrez, luthier" />
        <p>
          {contacto.lugar}
          <br />
          {contacto.horario.map((linea) => (
            <span key={linea}>
              {linea}
              <br />
            </span>
          ))}
        </p>
        <p>
          <a href={enlaceWhatsApp()} target="_blank" rel="noopener">
            WhatsApp {contacto.telefono}
          </a>
          <br />
          <a href={contacto.instagram} target="_blank" rel="noopener">
            Instagram {contacto.usuario}
          </a>
        </p>
      </footer>
    </>
  )
}
