/** Datos personales y de la ficha técnica. Edita aquí sin tocar los componentes. */
export const profile = {
  name: 'Manuel Jauregui',
  initials: 'MJ',
  role: 'Frontend Developer',
  statement:
    'Me estoy formando como analista de sistemas y como desarrollador frontend. Construyo interfaces limpias y también módulos personalizados para Odoo 19. Aprendo haciendo: cada proyecto tiene un propósito real.',
  email: 'jaureguiimanuel07@gmail.com',
  github: 'https://github.com/JManuel198',
  githubLabel: 'github.com/JManuel198',
  spec: [
    { key: 'Formación', value: 'Analista de Sistemas · Desarrollador frontend' },
    { key: 'Enfoque', value: 'Interfaces web · Módulos Odoo 19' },
    { key: 'Lenguajes', value: 'HTML, CSS, Python, Odoo 19, XML, Git' },
    { key: 'En curso', value: 'JavaScript, TypeScript, Tailwind, Astro', marker: true },
  ],
} as const;

/** Compromisos de la página "Uso de marcas e imágenes". Pon solo lo que puedas cumplir. */
export const policy = {
  removal: '72 horas',
  updated: '23 de diciembre de 2026',
} as const;

export const statusLabel = {
  propuesta: 'Propuesta no oficial',
  autorizado: 'Publicado con permiso',
  publicado: 'Publicado',
  'codigo-abierto': 'Código abierto',
  'en-curso': 'En curso',
} as const;

/** Enlace de correo con el asunto y el texto ya escritos */
export const mail = (subject: string, body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
