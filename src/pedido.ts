import { contacto, LADO_MAX_FOTO } from './datos'

export type Modo = 'construir' | 'reparar'

/**
 * Un solo objeto para los dos modos: al cambiar entre encargar y reparar no se
 * pierde nada. El mensaje usa solo los campos del modo elegido.
 */
export type DatosPedido = {
  nombre: string
  telefono: string
  lugar: string
  instrumento: string
  problemas: string[]
  detalle: string
  presupuesto: string
}

export const pedidoVacio: DatosPedido = {
  nombre: '',
  telefono: '',
  lugar: '',
  instrumento: '',
  problemas: [],
  detalle: '',
  presupuesto: '',
}

export type CampoObligatorio = 'nombre' | 'telefono' | 'lugar'
export type Errores = Partial<Record<CampoObligatorio, string>>

/** En el orden en que aparecen: el foco va al primero con error. */
export const obligatorios: CampoObligatorio[] = ['nombre', 'telefono', 'lugar']

export function validar(d: DatosPedido): Errores {
  const errores: Errores = {}
  if (d.nombre.trim().split(/\s+/).filter((parte) => parte.length > 1).length < 2) {
    errores.nombre = 'Escribí tu nombre y tu apellido.'
  }
  const digitos = d.telefono.replace(/\D/g, '')
  if (!/^[\d\s()+.-]+$/.test(d.telefono.trim()) || digitos.length < 8 || digitos.length > 15) {
    errores.telefono = 'Escribí el teléfono con el código de área. Por ejemplo: 381 555 1234.'
  }
  if (d.lugar.trim().length < 3) {
    errores.lugar = 'Escribí la localidad y la provincia donde vivís.'
  }
  return errores
}

/** Arma el texto para WhatsApp solo con lo que la persona completó. */
export function armarMensaje(modo: Modo, d: DatosPedido, cantidadFotos: number): string {
  const fila = (etiqueta: string, valor: string) => (valor.trim() ? [`*${etiqueta}:* ${valor.trim()}`] : [])
  const reparar = modo === 'reparar'
  return [
    reparar ? 'Hola Andrés, quiero reparar un instrumento.' : 'Hola Andrés, quiero encargarte un instrumento.',
    '',
    ...fila('Nombre y apellido', d.nombre),
    ...fila('Teléfono', d.telefono),
    ...fila('Vivo en', d.lugar),
    ...fila('Instrumento', d.instrumento),
    ...(reparar ? fila('Qué le pasa', d.problemas.join(', ')) : fila('Presupuesto', d.presupuesto)),
    ...fila(reparar ? 'Detalle' : 'Cómo lo quiero', d.detalle),
    ...(reparar && cantidadFotos
      ? ['', `Te mando ${cantidadFotos === 1 ? 'una foto' : `${cantidadFotos} fotos`} en este chat.`]
      : []),
  ].join('\n')
}

export const enlaceWhatsApp = (texto?: string) =>
  `https://wa.me/${contacto.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

/**
 * Achica la foto para que el lado mayor mida LADO_MAX_FOTO como máximo y la
 * devuelve en JPEG, que WhatsApp acepta en todos los celulares. Todo pasa en
 * el navegador: la foto no se sube a ningún lado. Si no se puede leer
 * (algunos HEIC), se devuelve la original.
 */
export async function achicarFoto(archivo: File): Promise<File> {
  try {
    const imagen = await createImageBitmap(archivo, { imageOrientation: 'from-image' })
    const escala = Math.min(1, LADO_MAX_FOTO / Math.max(imagen.width, imagen.height))
    const lienzo = document.createElement('canvas')
    lienzo.width = Math.round(imagen.width * escala)
    lienzo.height = Math.round(imagen.height * escala)
    lienzo.getContext('2d')!.drawImage(imagen, 0, 0, lienzo.width, lienzo.height)
    imagen.close()
    const blob = await new Promise<Blob | null>((listo) => lienzo.toBlob(listo, 'image/jpeg', 0.85))
    return blob ? new File([blob], archivo.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : archivo
  } catch {
    return archivo
  }
}
