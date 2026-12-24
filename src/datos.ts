// Todo lo que cambia seguido vive acá: contacto, horario, textos de las
// guitarras, pasos del taller y opciones del formulario.
// Solo datos confirmados: no agregar precios, plazos, garantías, testimonios
// ni años de experiencia.

export const contacto = {
  whatsapp: '5493816072559', // para wa.me: 54 + 9 + 381 + número
  telefono: '381 607-2559',
  instagram: 'https://www.instagram.com/andresgutierrezluthier/',
  usuario: '@andresgutierrezluthier',
  lugar: 'Tafí Viejo, Tucumán',
  horario: ['Lunes a viernes de 9 a 18 h', 'Sábados de 10 a 13 h'],
}

export const premio =
  'Mención en Sonido, especialidad guitarra. 7° Concurso Internacional de Construcción de Violín, Guitarra y Charango, Tucumán 2025.'

export type Fila = [parte: string, madera: string]

export const numero20: Fila[] = [
  ['Tapa', 'Abeto alemán'],
  ['Fondo y aros', 'Algarrobo flameado'],
  ['Mango', 'Cedro flameado'],
  ['Diapasón y puente', 'Jacarandá'],
  ['Lustre', 'Nitrocelulosa brillante'],
]

export const guitarraConcurso: Fila[] = [
  ['Tapa', 'Red cedar'],
  ['Fondo y aros', 'Jacarandá de la India'],
  ['Diapasón', 'Ébano'],
]

/** Fotos del taller, en el orden real de construcción. */
export const pasos = [
  {
    foto: 'maderas',
    titulo: 'La madera',
    texto: 'Pau ferro y jacarandá de Bahía, recién marcados con la forma del fondo.',
    alt: 'Dos fondos de guitarra marcados sobre tablas de pau ferro y jacarandá',
  },
  {
    foto: 'tapas',
    titulo: 'La tapa',
    texto: 'Abeto o red cedar, cada una con su roseta.',
    alt: 'Dos tapas de guitarra, una de abeto y otra de cedro, con sus rosetas',
  },
  {
    foto: 'abanico',
    titulo: 'El abanico',
    texto: 'Las varillas de adentro se afinan una por una. Definen el sonido.',
    alt: 'Manos cepillando las siete varillas del abanico bajo la tapa',
  },
  {
    foto: 'barras',
    titulo: 'Las barras',
    texto: 'Tres refuerzos cruzados sostienen el fondo.',
    alt: 'Manos cepillando las barras de un fondo, con virutas sobre el banco',
  },
  {
    foto: 'mango-formon',
    titulo: 'El mango',
    texto: 'Cedro trabajado a formón.',
    alt: 'Formón rebajando una ranura en el taco de un mango de cedro',
  },
  {
    foto: 'fileteado',
    titulo: 'El fileteado',
    texto: 'El borde que protege la caja, limpiado a mano.',
    alt: 'Mano guiando un formón sobre el filete del borde de la guitarra',
  },
  {
    foto: 'secado',
    titulo: 'El lustre',
    texto: 'Colgada al aire hasta que seca.',
    alt: 'Guitarra terminada vista de atrás, colgada en un patio con enredadera',
  },
]

// ---------- Formulario ----------

export const instrumentos = ['Guitarra', 'Guitarra con corte', 'Charango', 'Otro de cuerdas']

export const problemas = [
  'Puente despegado',
  'Tapa o caja rajada',
  'Cuerdas muy altas',
  'Trastes gastados',
  'Clavijas',
  'Mango torcido',
  'Zumbidos',
  'Otra cosa',
]

export const MAX_FOTOS = 6
/** Lado mayor de las fotos que se comparten, en píxeles. */
export const LADO_MAX_FOTO = 1600
