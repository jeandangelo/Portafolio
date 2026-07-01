# Portafolio personal

Landing construida con Next.js (App Router) + Tailwind CSS v4 + Framer Motion.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

- `src/app/layout.js` — carga de tipografías (Cormorant SC, Space Grotesk, JetBrains Mono) y capa de efectos globales
- `src/app/page.js` — ensambla la página: Hero, Catalog, About, Footer
- `src/components/` — un componente por sección
- `src/data/projects.js` — **edita este archivo para actualizar los proyectos de la cartelera** (nombre, sinopsis, stack, año, estado) sin tocar el diseño
- `src/app/globals.css` — paleta de colores, tipografías y animaciones (parpadeo, scanline, interferencia, grano de película)

## Pendiente / próximos pasos

- Reemplazar los placeholders "SIN IMAGEN" por posters/logos reales de cada proyecto
- Ajustar el copy del hero (título y subtítulo) cuando lo definan
- Cuando los proyectos estén más avanzados: crear las fichas individuales (`src/app/proyectos/[slug]/page.js`) y linkear cada fila de la cartelera a su ficha
- Deploy en Vercel (gratis, conecta directo con GitHub)
