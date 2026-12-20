// Define qué campos lleva cada ficha de proyecto (src/content/proyectos/*.md).
// Si a una ficha le falta un campo obligatorio, `npm run build` avisa con un error claro.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string().max(160), // una línea para la tarjeta
    tipo: z.enum(['escritorio', 'web', 'movil', 'video', 'backend']),
    estado: z.enum(['en-uso', 'en-desarrollo', 'terminado']),
    tecnologias: z.array(z.string()),
    repo: z.url().optional(),
    demo: z.url().optional(),
    destacado: z.boolean().default(false),
    anio: z.number(), // año en que empezó
    orden: z.number().default(99), // menor = aparece primero
  }),
});

export const collections = { proyectos };
