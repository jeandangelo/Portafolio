// @ts-check
import { defineConfig } from 'astro/config';

// El sitio se publica en https://jeandangelo.github.io/Portafolio/
// porque el repo se llama "Portafolio". Si algún día el repo pasa a llamarse
// "jeandangelo.github.io" (o hay dominio propio), se borra `base` y listo:
// todos los links usan la función ruta() de src/data/sitio.ts.
export default defineConfig({
  site: 'https://jeandangelo.github.io',
  base: '/Portafolio',
  trailingSlash: 'always',
});
