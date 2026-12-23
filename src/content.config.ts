import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos del portafolio. Cada uno es un archivo .md en src/content/projects/.
 * Para agregar uno: copia un archivo existente, cambia los datos y sus capturas.
 * Para ocultarlo sin borrarlo: draft: true (se va de la portada y su página deja de existir).
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Posición en la portada */
      order: z.number().int().positive(),
      /** Categoría del filtro: Web, Odoo… */
      kind: z.string(),
      /** De qué es el negocio, en pocas palabras. Sale en la tarjeta */
      sector: z.string(),
      summary: z.string(),
      /** Lo que se puede probar, una frase por punto */
      points: z.array(z.string()).default([]),
      stack: z.array(z.string()).min(1),
      /**
       * propuesta: hecha por iniciativa propia, sin permiso todavía → muestra el aviso y no sale en buscadores
       * autorizado: el negocio dio permiso por escrito → el aviso lo dice
       */
      status: z.enum(['propuesta', 'autorizado', 'publicado', 'codigo-abierto', 'en-curso']),
      /** Dueños de la marca y las fotos. Obligatorio en propuesta y autorizado */
      owner: z.string().optional(),
      /** Webs que se pueden abrir. Un proyecto puede tener varias */
      sites: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      repo: z.url().optional(),
      /** Capturas verticales de la tarjeta (780×1248). Con dos, la tarjeta ocupa el doble */
      covers: z.array(image()).max(2).default([]),
      /** Tarjeta doble aunque solo haya una captura horizontal */
      wide: z.boolean().default(false),
      /** Pantallas de teléfono (780×1688) */
      screens: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      /** Capturas de computadora */
      desktop: z.array(z.object({ image: image(), alt: z.string() })).min(1),
      draft: z.boolean().default(false),
    }).refine((p) => p.owner || !['propuesta', 'autorizado'].includes(p.status), {
      message: 'Falta "owner": quién es dueño de la marca y las fotos',
    }),
});

export const collections = { projects };
