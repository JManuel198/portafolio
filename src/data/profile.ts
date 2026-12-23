/** Datos personales y textos de la portada. Edita aquí sin tocar los componentes. */
export const profile = {
  name: 'Manuel Jauregui',
  email: 'jaureguiimanuel07@gmail.com',
  /** Solo números, con el código del país: 58412… Si está vacío, los botones abren el correo. */
  whatsapp: '',
  github: 'https://github.com/JManuel198',
  headline: 'Webs para negocios que venden por WhatsApp',
  intro: 'Tu cliente elige desde el teléfono y a ti te llega el mensaje ya escrito.',
  about:
    'Soy Manuel Jauregui. Diseño y programo webs para negocios, y módulos a medida para Odoo. Estudio análisis de sistemas y trabajo en cada proyecto de principio a fin.',
} as const;

/** Pasos de "Cómo trabajo". Pon solo lo que de verdad haces. */
export const steps = [
  { title: 'Conozco tu negocio', text: 'Reviso tu Instagram, tus fotos y tus colores para que la web se parezca a ti.' },
  { title: 'La pruebas en tu teléfono', text: 'Te paso un enlace con la propuesta funcionando, no un dibujo.' },
  { title: 'La ajustamos y se publica', text: 'Me dices qué cambiar. Sale en línea cuando la apruebas.' },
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
  : { href: mail('Quiero una web para mi negocio', hello), label: 'Cuéntame de tu negocio', short: 'Escríbeme' };
