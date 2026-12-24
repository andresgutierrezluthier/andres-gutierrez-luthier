# Andrés Gutiérrez, luthier

Landing de Andrés Gutiérrez, luthier de Tafí Viejo, Tucumán. Muestra sus
guitarras y el taller, y arma un mensaje de WhatsApp para **encargar un
instrumento** o **reparar el que ya tenés**. Sin servidor: React, Vite y
TypeScript, publicado en GitHub Pages.

## Para trabajar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # deja el sitio en dist/
npm run fotos    # convierte fotos nuevas y actualiza sus medidas
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, horario, fichas de maderas, pasos del taller, opciones del formulario | `src/datos.ts` |
| Validación, armado del mensaje y achicado de fotos | `src/pedido.ts` |
| Formulario | `src/componentes/Pedido.tsx` |
| Secciones de la página | `src/App.tsx` |
| Estilos | `src/estilos.css` (al final, las correcciones sobre la primera versión) |
| Fotos y su origen | `src/assets/fotos/`, `ORIGEN.md` |
| Logo (completo, isotipo, fondo claro, una tinta) | `public/marca/` |
| Íconos del navegador | `public/icons/` |
| Publicación | `.github/workflows/deploy.yml` |

## Reglas que no hay que romper

- Solo datos confirmados por Andrés. Nada de precios, plazos, garantías,
  testimonios ni años de experiencia.
- El formulario no guarda datos en ningún lado. Las fotos se achican en el
  navegador (1600 px) y la persona las manda ella misma por WhatsApp: un
  enlace `wa.me` no puede llevar archivos.
- Obligatorios: nombre y apellido, teléfono y localidad. El resto, opcional.
- Colores: noche `#23252E`, cedro `#D9803A`, abeto `#F4E8CF`, blanco cálido
  `#FFFAF0`; el verde azulado `#2F8C8C` solo para el foco del teclado.
- Tipografías alojadas en el proyecto: Rosarivo (títulos) y Archivo (texto).

## Publicar

El sitio vive en https://andresgutierrezluthier.github.io/. Para que esa sea la
dirección, el repositorio tiene que llamarse `andresgutierrezluthier.github.io`
y pertenecer a la organización `andresgutierrezluthier`.

En *Settings → Pages* el origen es **GitHub Actions**. Cada push a `main` publica
solo. Si cambia la dirección, actualizar `og:url` y `og:image` en `index.html`.
