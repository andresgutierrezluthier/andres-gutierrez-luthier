import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import { contacto, instrumentos, MAX_FOTOS, problemas } from '../datos'
import {
  achicarFoto,
  armarMensaje,
  enlaceWhatsApp,
  obligatorios,
  pedidoVacio,
  validar,
  type CampoObligatorio,
  type DatosPedido,
  type Errores,
  type Modo,
} from '../pedido'

type FotoElegida = { id: number; archivo: File; url: string }
let proximoId = 0

type Props = { modo: Modo; alCambiarModo: (modo: Modo) => void }

export function Pedido({ modo, alCambiarModo }: Props) {
  const [datos, setDatos] = useState<DatosPedido>(pedidoVacio)
  const [errores, setErrores] = useState<Errores>({})
  const [fotos, setFotos] = useState<FotoElegida[]>([])
  const [avisoFotos, setAvisoFotos] = useState('')
  const [enlace, setEnlace] = useState('')
  const listo = useRef<HTMLDivElement>(null)
  const fotosActuales = useRef(fotos)
  fotosActuales.current = fotos

  useEffect(() => {
    if (enlace) listo.current?.focus()
  }, [enlace])
  // Si cambia el modo, el aviso de "falta un paso" ya no corresponde.
  useEffect(() => setEnlace(''), [modo])
  // Libera las vistas previas al cerrar.
  useEffect(() => () => fotosActuales.current.forEach((f) => URL.revokeObjectURL(f.url)), [])

  const reparar = modo === 'reparar'

  function cambiar<K extends keyof DatosPedido>(campo: K, valor: DatosPedido[K]) {
    setDatos((d) => ({ ...d, [campo]: valor }))
    setErrores((e) => ({ ...e, [campo]: undefined }))
    setEnlace('')
  }

  async function agregarFotos(e: ChangeEvent<HTMLInputElement>) {
    const elegidas = [...(e.target.files ?? [])].filter((f) => f.type.startsWith('image/') || /\.(hei[cf])$/i.test(f.name))
    e.target.value = ''
    const lugar = MAX_FOTOS - fotos.length
    setAvisoFotos(elegidas.length > lugar ? `Podés mandar hasta ${MAX_FOTOS} fotos. Quedaron las primeras.` : '')
    const listas = await Promise.all(elegidas.slice(0, lugar).map(achicarFoto))
    setFotos((previas) =>
      [...previas, ...listas.map((archivo) => ({ id: ++proximoId, archivo, url: URL.createObjectURL(archivo) }))].slice(0, MAX_FOTOS),
    )
    setEnlace('')
  }

  function quitarFoto(foto: FotoElegida, numero: number) {
    URL.revokeObjectURL(foto.url)
    setFotos((previas) => previas.filter((f) => f.id !== foto.id))
    setAvisoFotos(`Quitaste la foto ${numero}.`)
    setEnlace('')
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    const encontrados = validar(datos)
    setErrores(encontrados)
    const primero = obligatorios.find((campo) => encontrados[campo])
    if (primero) {
      document.getElementById(`f-${primero}`)?.focus()
      return
    }
    const url = enlaceWhatsApp(armarMensaje(modo, datos, reparar ? fotos.length : 0))
    window.open(url, '_blank', 'noopener')
    setEnlace(url)
  }

  const archivos = fotos.map((f) => f.archivo)
  const puedeCompartir = archivos.length > 0 && !!navigator.canShare?.({ files: archivos })

  async function compartirFotos() {
    try {
      await navigator.share({ files: archivos })
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        setAvisoFotos('Tu celular no pudo compartir las fotos. Adjuntalas en el chat con el clip.')
      }
    }
  }

  const obligatorio = (campo: CampoObligatorio, etiqueta: string, extra: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="campo">
      <label htmlFor={`f-${campo}`}>
        {etiqueta} <span className="oblig">(obligatorio)</span>
      </label>
      <input
        id={`f-${campo}`}
        value={datos[campo]}
        onChange={(e) => cambiar(campo, e.target.value)}
        maxLength={120}
        required
        aria-invalid={!!errores[campo]}
        aria-describedby={errores[campo] ? `e-${campo}` : undefined}
        {...extra}
      />
      {errores[campo] && (
        <p className="error" id={`e-${campo}`}>
          {errores[campo]}
        </p>
      )}
    </div>
  )

  return (
    <form className="form" onSubmit={enviar} noValidate>
      <fieldset className="tipo">
        <legend className="sr">¿Qué necesitás?</legend>
        {(
          [
            ['construir', 'Encargar un instrumento'],
            ['reparar', 'Reparar mi instrumento'],
          ] as const
        ).map(([valor, texto]) => (
          <label key={valor}>
            <input type="radio" name="tipo" checked={modo === valor} onChange={() => alCambiarModo(valor)} />
            <span>{texto}</span>
          </label>
        ))}
      </fieldset>

      <div className="tres">
        {obligatorio('nombre', 'Nombre y apellido', { autoComplete: 'name' })}
        {obligatorio('telefono', 'Teléfono', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
        {obligatorio('lugar', 'Dónde vivís', { placeholder: 'Localidad y provincia' })}
      </div>

      <fieldset className="chips">
        <legend>Instrumento</legend>
        {instrumentos.map((i) => (
          <label key={i}>
            <input type="radio" name="instrumento" checked={datos.instrumento === i} onChange={() => cambiar('instrumento', i)} />
            <span>{i}</span>
          </label>
        ))}
      </fieldset>

      {reparar && (
        <fieldset className="chips">
          <legend>¿Qué le pasa?</legend>
          {problemas.map((p) => (
            <label key={p}>
              <input
                type="checkbox"
                checked={datos.problemas.includes(p)}
                onChange={(e) =>
                  cambiar('problemas', e.target.checked ? [...datos.problemas, p] : datos.problemas.filter((x) => x !== p))
                }
              />
              <span>{p}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="campo">
        <label htmlFor="f-detalle">{reparar ? 'Contale a Andrés' : 'Cómo te lo imaginás'}</label>
        <textarea
          id="f-detalle"
          rows={4}
          maxLength={900}
          value={datos.detalle}
          onChange={(e) => cambiar('detalle', e.target.value)}
          placeholder={
            reparar ? 'Cuándo empezó, si se golpeó, qué marca es' : 'Qué música tocás, maderas que te gustan, para cuándo lo querés'
          }
        />
      </div>

      {reparar ? (
        <div className="campo">
          <span className="rotulo" id="r-fotos">
            Fotos del instrumento (hasta {MAX_FOTOS})
          </span>
          <div className="fotos" role="group" aria-labelledby="r-fotos">
            {fotos.map((foto, i) => (
              <figure key={foto.id}>
                <img src={foto.url} alt={`Foto ${i + 1}`} />
                <button type="button" onClick={() => quitarFoto(foto, i + 1)} aria-label={`Quitar la foto ${i + 1}`}>
                  ×
                </button>
              </figure>
            ))}
            {fotos.length < MAX_FOTOS && (
              <label className="sumar">
                <input id="f-fotos" type="file" accept="image/*" multiple onChange={agregarFotos} />
                <span>Agregar fotos</span>
              </label>
            )}
          </div>
          <p className="ayuda" role="status">
            {avisoFotos || 'Una entera de frente y otra bien cerca del daño ayudan mucho.'}
          </p>
        </div>
      ) : (
        <div className="campo corto">
          <label htmlFor="f-presupuesto">Presupuesto aproximado</label>
          <input
            id="f-presupuesto"
            value={datos.presupuesto}
            maxLength={60}
            onChange={(e) => cambiar('presupuesto', e.target.value)}
          />
        </div>
      )}

      <button className="btn lleno" type="submit">
        Enviar por WhatsApp
      </button>
      <p className="ayuda">Se abre WhatsApp con el mensaje escrito. Esta página no guarda tus datos.</p>

      {enlace && (
        <div className="listo" ref={listo} tabIndex={-1} role="status">
          <h3>Falta tocar enviar en WhatsApp</h3>
          <p>
            El mensaje quedó escrito en el chat de Andrés. ¿No se abrió?{' '}
            <a href={enlace} target="_blank" rel="noopener">
              Abrir WhatsApp
            </a>{' '}
            o escribile al {contacto.telefono}.
          </p>
          {reparar &&
            fotos.length > 0 &&
            (puedeCompartir ? (
              <>
                <p>Después volvé acá y mandale las fotos: elegí WhatsApp y el chat de Andrés.</p>
                <button type="button" className="btn lleno" onClick={compartirFotos}>
                  Enviar {fotos.length === 1 ? 'la foto' : `las ${fotos.length} fotos`}
                </button>
              </>
            ) : (
              <p>Las fotos se adjuntan en ese mismo chat, con el clip.</p>
            ))}
        </div>
      )}
    </form>
  )
}
