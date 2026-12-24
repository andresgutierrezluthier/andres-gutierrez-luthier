// Prepara las fotos del sitio en src/assets/fotos/.
//
// Uso: npm run fotos
//
// 1. Si hay originales en fotos-originales/ (.jpg, .jpeg, .png, .webp, .heic),
//    los pasa a WebP con 1600 px de lado mayor como máximo y los guarda en
//    src/assets/fotos/ con el mismo nombre. Para reemplazar una foto del
//    sitio, poné el original con el nombre de la que querés cambiar.
// 2. Anota el ancho y el alto de cada foto en medidas.json: el componente
//    <Foto> los usa para reservar el espacio y que la página no salte al cargar.

import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGINALES = 'fotos-originales'
const DESTINO = 'src/assets/fotos'
const LADO_MAX = 1600

if (existsSync(ORIGINALES)) {
  for (const archivo of readdirSync(ORIGINALES).filter((a) => /\.(jpe?g|png|webp|heic)$/i.test(a))) {
    const salida = join(DESTINO, `${parse(archivo).name}.webp`)
    const info = await sharp(join(ORIGINALES, archivo))
      .rotate()
      .resize({ width: LADO_MAX, height: LADO_MAX, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(salida)
    console.log(`✔ ${salida} (${info.width}×${info.height})`)
  }
}

const medidas = {}
for (const archivo of readdirSync(DESTINO).filter((a) => a.endsWith('.webp')).sort()) {
  const { width, height } = await sharp(join(DESTINO, archivo)).metadata()
  medidas[parse(archivo).name] = { ancho: width, alto: height }
}
writeFileSync(join(DESTINO, 'medidas.json'), JSON.stringify(medidas, null, 2) + '\n')
console.log(`✔ ${join(DESTINO, 'medidas.json')} (${Object.keys(medidas).length} fotos)`)
