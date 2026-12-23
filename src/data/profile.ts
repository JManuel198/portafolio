/** Datos personales y textos de la portada. Edita aquí sin tocar los componentes. */
export const profile = {
  name: 'Manuel Jauregui',
  email: 'jaureguiimanuel07@gmail.com',
  /** Solo números, con el código del país: 58412… Si está vacío, los botones abren el correo. */
  whatsapp: '',
  github: 'https://github.com/JManuel198',
  headline: 'Hago webs para negocios',
  intro: 'Pensadas para el teléfono, con pedidos y citas que llegan escritos por WhatsApp.',
  about: 'Diseño y programo webs, y también módulos a medida para Odoo. Estudio análisis de sistemas.',
} as const;

/** Pasos de "Cómo trabajo". Pon solo lo que de verdad haces. */
export const steps = [
  { title: 'Conozco tu negocio', text: 'Miro tu Instagram, tus fotos y tus colores.' },
  { title: 'Pruebas la propuesta', text: 'Te paso un enlace para abrirla en tu teléfono.' },
  { title: 'La ajustamos', text: 'Se publica cuando la apruebas.' },
] as const;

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

const hello = 'Hola, Manuel. Quiero una web para mi negocio.\n\nMi negocio: \nInstagram: \nLo que necesito: ';

/** Botón principal: WhatsApp si hay número; si no, correo */
export const contact = profile.whatsapp
  ? { href: `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(hello)}`, label: 'Escríbeme por WhatsApp', short: 'WhatsApp' }
  : { href: mail('Quiero una web para mi negocio', hello), label: 'Escribirme un correo', short: 'Escríbeme' };
