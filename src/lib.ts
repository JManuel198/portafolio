import { getCollection } from 'astro:content';

/** Proyectos visibles, en el orden de la portada */
export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
