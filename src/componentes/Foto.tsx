import type { ImgHTMLAttributes } from 'react'
import medidas from '../assets/fotos/medidas.json'

const archivos = import.meta.glob<string>('../assets/fotos/*.webp', { eager: true, import: 'default' })
const tabla = medidas as Record<string, { ancho: number; alto: number }>

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  /** Nombre del archivo en src/assets/fotos, sin .webp */
  nombre: string
  alt: string
  /** Solo la foto de portada: se carga primero y sin diferir. */
  prioritaria?: boolean
}

/** Foto del sitio, con ancho y alto reales (los anota `npm run fotos`). */
export function Foto({ nombre, prioritaria = false, ...resto }: Props) {
  const src = archivos[`../assets/fotos/${nombre}.webp`]
  const medida = tabla[nombre]
  if (!src || !medida) throw new Error(`Falta la foto ${nombre}.webp o sus medidas (corré npm run fotos)`)
  return (
    <img
      {...resto}
      src={src}
      width={medida.ancho}
      height={medida.alto}
      loading={prioritaria ? 'eager' : 'lazy'}
      decoding={prioritaria ? 'auto' : 'async'}
      fetchPriority={prioritaria ? 'high' : undefined}
    />
  )
}

/** Ruta a un archivo de public/, respetando la base de GitHub Pages. */
export const publico = (ruta: string) => `${import.meta.env.BASE_URL}${ruta}`
