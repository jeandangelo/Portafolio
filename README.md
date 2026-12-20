# Portafolio de Jean D'Angelo

Sitio personal que reúne mis proyectos. Hoy es mi portafolio de estudiante;
más adelante será también el sitio de mi marca.

Hecho con [Astro](https://astro.build) y publicado gratis en GitHub Pages:
https://jeandangelo.github.io/Portafolio/

La identidad visual ("cartelera": paleta sangre y neón, Cormorant SC, grano de
película y barrido CRT) viene de la primera landing en Next.js de julio 2026,
que sigue en el historial de git.

## Cómo agregar un proyecto

1. Copia un archivo de `src/content/proyectos/` (por ejemplo `cinereel.md`) con otro nombre.
   El nombre del archivo es la dirección: `mi-proyecto.md` → `/proyectos/mi-proyecto/`.
2. Cambia los datos de arriba (entre las líneas `---`) y el texto de abajo.
3. `npm run build`: si falta un campo, avisa con un error claro.

## Comandos

```powershell
npm install        # la primera vez
npm run dev        # sitio en http://localhost:4321/Portafolio/ que se recarga al guardar
npm run build      # genera el sitio final en dist/
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, titular y links | `src/data/sitio.ts` |
| Colores y tipografía | `src/styles/global.css` (variables al inicio) |
| Fichas de proyectos | `src/content/proyectos/*.md` |
| Campos que lleva cada ficha | `src/content.config.ts` |
| Páginas | `src/pages/` |
| Menú, pie y vista previa al compartir | `src/layouts/Base.astro` |
| Publicación automática | `.github/workflows/deploy.yml` |

## Ojo con los links

El sitio vive en `/Portafolio/` (por el nombre del repo). Los links internos se
arman con `ruta('proyectos/')` de `src/data/sitio.ts`, nunca escribiendo
`/proyectos/` a mano, o se rompen en GitHub Pages.
