/**
 * CONFIGURACIÓN CENTRAL DEL SITIO
 * --------------------------------
 * Todo lo que cambia por negocio (contacto, redes, formulario, analítica, SEO) vive aquí.
 * Los valores marcados con PENDIENTE deben reemplazarse antes de publicar.
 * Las variables de entorno (archivo .env o panel de Vercel/Netlify) tienen prioridad.
 */
const env = import.meta.env;

export type FormProvider = 'formspree' | 'netlify' | 'whatsapp';
export type AnalyticsProvider = '' | 'plausible' | 'ga4';

const PLACEHOLDER_WHATSAPP = '520000000000';
const PLACEHOLDER_INSTAGRAM = 'nutritionkinetics';

export const site = {
  name: 'Nutrition Kinetics',
  shortName: 'NK',
  slogan: 'Amor por la nutrición, pasión por el movimiento.',
  locale: 'es-MX',
  ogLocale: 'es_MX',
  url: (env.PUBLIC_SITE_URL || 'https://nutritionkinetics.mx').replace(/\/$/, ''),

  seo: {
    title: 'Nutrition Kinetics | Nutrición deportiva y entrenamiento basados en evidencia',
    description:
      'Nutrición deportiva, entrenamiento de fuerza y acompañamiento para atletas y personas que buscan hábitos sostenibles. Planes personalizados basados en evidencia. Agenda por WhatsApp.',
    ogImage: '/og.png', // 1200×630. Reemplaza public/og.png con una imagen real de marca.
  },

  /**
   * Logo (archivos en /public):
   *  - src:  logo completo (insignia con texto), se usa en el footer.
   *  - icon: solo el símbolo circular, se usa en el header junto al nombre.
   *  - png:  versión raster para buscadores (datos estructurados).
   * Original recibido: brand/logo-original.gif
   */
  logo: { src: '/logo.svg', width: 1976, height: 2048, icon: '/logo-icon.svg', png: '/logo-512.png' },

  whatsapp: {
    // PENDIENTE: número real con código de país, solo dígitos.
    number: (env.PUBLIC_WHATSAPP_NUMBER || PLACEHOLDER_WHATSAPP).replace(/\D/g, ''),
    defaultMessage: 'Hola, me gustaría agendar una consulta con Nutrition Kinetics.',
  },

  instagram: {
    // PENDIENTE: usuario real, sin @.
    handle: (env.PUBLIC_INSTAGRAM_HANDLE || PLACEHOLDER_INSTAGRAM).replace(/^@/, ''),
  },

  /** Otras redes (opcional). Deja url vacía para ocultarla. */
  social: [
    { name: 'Facebook', url: '' },
    { name: 'TikTok', url: '' },
    { name: 'YouTube', url: '' },
  ],

  /** Correo de contacto público (opcional). */
  email: '',

  form: {
    provider: (env.PUBLIC_FORM_PROVIDER || 'whatsapp') as FormProvider,
    endpoint: env.PUBLIC_FORM_ENDPOINT || '',
  },

  /** Analítica: desactivada mientras provider esté vacío. */
  analytics: {
    provider: (env.PUBLIC_ANALYTICS_PROVIDER || '') as AnalyticsProvider,
    ga4Id: env.PUBLIC_GA4_ID || '',
    plausibleDomain: env.PUBLIC_PLAUSIBLE_DOMAIN || '',
  },

  /** Mostrar precios en las tarjetas de servicios (solo si el servicio tiene precio definido). */
  showPrices: false,

  nav: [
    { label: 'Enfoque', href: '#enfoque' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Contacto', href: '#contacto' },
  ],
} as const;

export const instagramUrl = `https://www.instagram.com/${site.instagram.handle}/`;

export function whatsappUrl(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Lista de placeholders aún sin configurar (se avisa en consola durante el build). */
export const pendingConfig = [
  site.whatsapp.number === PLACEHOLDER_WHATSAPP && 'PUBLIC_WHATSAPP_NUMBER',
  !env.PUBLIC_INSTAGRAM_HANDLE && 'PUBLIC_INSTAGRAM_HANDLE',
  !env.PUBLIC_SITE_URL && 'PUBLIC_SITE_URL',
  site.form.provider === 'formspree' && !site.form.endpoint && 'PUBLIC_FORM_ENDPOINT',
].filter(Boolean) as string[];
