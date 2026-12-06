/** Datos personales y de la ficha técnica. Edita aquí sin tocar los componentes. */
export const profile = {
  name: 'Manuel Jauregui',
  initials: 'MJ',
  role: 'Frontend + Odoo',
  statement:
    'Estudiante de Análisis de Sistemas y desarrollador frontend autodidacta. Construyo interfaces limpias y módulos personalizados para Odoo 18. Aprendo haciendo: cada proyecto tiene un propósito real.',
  email: 'jaureguiimanuel07@gmail.com',
  github: 'https://github.com/JManuel198',
  githubLabel: 'github.com/JManuel198',
  spec: [
    { key: 'Formación', value: 'Análisis de Sistemas' },
    { key: 'Enfoque', value: 'Interfaces web · Módulos Odoo 18' },
    { key: 'Stack', value: 'HTML, CSS, Python, Odoo 18, XML, Git' },
    { key: 'En curso', value: 'JavaScript, Odoo avanzado', marker: true },
  ],
} as const;

export const statusLabel = {
  publicado: 'Publicado',
  'codigo-abierto': 'Código abierto',
  'en-curso': 'En curso',
} as const;
