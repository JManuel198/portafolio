import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos del archivo. Cada proyecto es un archivo .md en src/content/projects/.
 * Para agregar uno: copia un archivo existente, cambia los datos y su captura.
 * Para ocultarlo sin borrarlo: draft: true.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Posición en el archivo; define el número REF-01, REF-02… */
      order: z.number().int().positive(),
      /** Categoría del filtro: Web, Odoo… */
      kind: z.string(),
      summary: z.string(),
      stack: z.array(z.string()).min(1),
      status: z.enum(['publicado', 'codigo-abierto', 'en-curso']),
      demo: z.url().optional(),
      repo: z.url().optional(),
      image: image(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
