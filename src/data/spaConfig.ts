/**
 * ============================================================================
 * ARCHIVO CENTRAL DE CONFIGURACIÓN — "CAMBIA-DATOS EN 5 MINUTOS"
 * ============================================================================
 * Todo el contenido visible del sitio (textos, precios, servicios, horarios,
 * dirección, enlaces de WhatsApp, colores de acento, tipografías e imágenes)
 * vive aquí. Ningún componente tiene textos ni precios hardcodeados.
 *
 * CÓMO ADAPTAR ESTE SITIO A UN NUEVO CLIENTE EN 5 MINUTOS:
 * 1. Cambia `brand` (nombre, ciudad, teléfono, correo y número de WhatsApp).
 * 2. Ajusta `theme` si el spa usa otro acento (incluimos 3 paletas listas).
 * 3. Actualiza `servicesSection.categories` con sus tratamientos y precios.
 * 4. Reemplaza las URLs de imágenes por las fotos reales del spa del cliente.
 * 5. Actualiza `locationSection` (dirección, enlace de Google Maps y horarios).
 * ============================================================================
 */

export interface BrandIdentity {
  name: string;
  subtitle: string;
  tagline: string;
  neighborhood: string;
  city: string;
  email: string;
  phoneDisplay: string;
  /** Número en formato internacional sin "+", espacios ni guiones (ej. 5215541628940) */
  whatsappNumber: string;
  whatsappGeneralMessage: string;
  metaTitle: string;
  metaDescription: string;
}

export interface BrandTheme {
  /** Color de acento principal para botones primarios, enlaces activos y foco */
  accentColor: string;
  /** Tono ligeramente más profundo para estado hover en escritorio */
  accentHoverColor: string;
  /** Tinte suave para etiquetas sutiles */
  accentSoftColor: string;
  /** Acento secundario cálido (bronce/terracota) para detalles mínimos */
  bronzeAccent: string;
  /** Tipografía editorial para títulos (h1, h2, h3) */
  displayFont: string;
  /** Tipografía sans-serif para lectura, precios y botones */
  bodyFont: string;
  /** Hoja de estilos de Google Fonts correspondiente */
  googleFontsUrl: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  badge?: 'Más pedido' | 'Nuevo' | 'Exclusivo';
  /** Mensaje exacto que se abrirá prellenado en WhatsApp al pulsar "Reservar" */
  whatsappMessage: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  summary: string;
  items: ServiceItem[];
}

export interface SignatureRitual {
  id: string;
  name: string;
  duration: string;
  price: string;
  note: string;
  description: string;
  includes: string[];
  imageUrl: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  layout: 'wide' | 'tall' | 'square' | 'landscape';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  treatment: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessHoursItem {
  days: string;
  hours: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'Pinterest';
  handle: string;
  url: string;
}

export interface SpaConfig {
  brand: BrandIdentity;
  theme: BrandTheme;
  navigation: {
    links: NavLinkItem[];
    primaryCtaLabel: string;
    mobileMenuTitle: string;
    mobileMenuFooterNote: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    detailLine: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    imageUrl: string;
    imageAlt: string;
  };
  essence: {
    heading: string;
    leadParagraph: string;
    bodyParagraph: string;
    pillars: {
      title: string;
      detail: string;
    }[];
    primaryImageUrl: string;
    primaryImageAlt: string;
    detailImageUrl: string;
    detailImageAlt: string;
  };
  servicesSection: {
    heading: string;
    intro: string;
    reserveButtonLabel: string;
    currencyNote: string;
    categories: ServiceCategory[];
  };
  ritualsSection: {
    heading: string;
    intro: string;
    reserveButtonLabel: string;
    items: SignatureRitual[];
  };
  gallerySection: {
    heading: string;
    intro: string;
    images: GalleryImage[];
  };
  testimonialsSection: {
    heading: string;
    intro: string;
    items: TestimonialItem[];
  };
  faqSection: {
    heading: string;
    intro: string;
    contactPrompt: string;
    contactCtaLabel: string;
    items: FaqItem[];
  };
  locationSection: {
    heading: string;
    intro: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    parkingNote: string;
    hoursLabel: string;
    hours: BusinessHoursItem[];
    contactLabel: string;
    googleMapsUrl: string;
    mapsButtonLabel: string;
    bookingCtaLabel: string;
    imageUrl: string;
    imageAlt: string;
  };
  social: SocialLink[];
  footer: {
    navigationTitle: string;
    socialTitle: string;
    closingStatement: string;
    copyright: string;
    photoCredits: string;
    floatingWhatsAppLabel: string;
    floatingWhatsAppAriaLabel: string;
  };
}

/**
 * PALETAS ALTERNATIVAS LISTAS PARA USAR EN `theme` (copia y pega según el cliente):
 *
 * 1) Salvia Botánica (activa):
 *    accentColor: '#5B6B58', accentHoverColor: '#485645', accentSoftColor: 'rgba(91, 107, 88, 0.11)'
 *
 * 2) Terracota Suave:
 *    accentColor: '#9E5D46', accentHoverColor: '#844A36', accentSoftColor: 'rgba(158, 93, 70, 0.11)'
 *
 * 3) Bronce Mate:
 *    accentColor: '#8A6B4E', accentHoverColor: '#70553D', accentSoftColor: 'rgba(138, 107, 78, 0.11)'
 */

export const spaConfig: SpaConfig = {
  brand: {
    name: 'Soraia',
    subtitle: 'Casa de Bienestar',
    tagline: 'Terapia manual, botánica orgánica y silencio arquitectónico.',
    neighborhood: 'Roma Norte',
    city: 'Ciudad de México',
    email: 'hola@soraiaspa.mx',
    phoneDisplay: '+52 55 4162 8940',
    whatsappNumber: '5215541628940',
    whatsappGeneralMessage:
      'Hola Soraia, me gustaría consultar disponibilidad para agendar una cita.',
    metaTitle: 'Soraia · Casa de Bienestar en Roma Norte',
    metaDescription:
      'Spa boutique en Roma Norte, Ciudad de México. Masajes terapéuticos, faciales botánicos y rituales en cabinas privadas.',
  },

  theme: {
    accentColor: '#5B6B58',
    accentHoverColor: '#485645',
    accentSoftColor: 'rgba(91, 107, 88, 0.11)',
    bronzeAccent: '#967658',
    displayFont: '"EB Garamond", Georgia, serif',
    bodyFont: '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Manrope:wght@300;400;500;600&display=swap',
  },

  navigation: {
    links: [
      { label: 'La casa', href: '#esencia' },
      { label: 'Tratamientos', href: '#servicios' },
      { label: 'Rituales', href: '#rituales' },
      { label: 'Espacio', href: '#espacio' },
      { label: 'Ubicación', href: '#ubicacion' },
    ],
    primaryCtaLabel: 'Agendar cita',
    mobileMenuTitle: 'Menú',
    mobileMenuFooterNote: 'Atención solo con cita previa · Martes a domingo',
  },

  hero: {
    headline: 'Un refugio de calma y terapia manual en Roma Norte',
    subtitle:
      'Cabinas privadas en piedra natural, aceites botánicos tibios y terapeutas con formación clínica para pausar el ritmo de la ciudad.',
    detailLine: 'Roma Norte, CDMX · Martes a domingo, 9:30 a 20:30 h · Desde $1,250 MXN',
    primaryCtaLabel: 'Agendar por WhatsApp',
    secondaryCtaLabel: 'Ver menú de servicios',
    secondaryCtaHref: '#servicios',
    imageUrl:
      'https://images.unsplash.com/photo-1761470575018-135c213340eb?auto=format&fit=crop&w=2000&q=85',
    imageAlt:
      'Cabina minimalista de vapor y piedra natural iluminada con luz cálida de vela en Soraia',
  },

  essence: {
    heading: 'Hospitalidad silenciosa pensada para desacelerar',
    leadParagraph:
      'En Soraia recibimos a un máximo de cuatro personas por hora. Sin salas de espera ruidosas ni prisas entre sesiones: cada cabina se prepara con luz tenue, lino lavado a la piedra y temperatura calibrada antes de tu llegada.',
    bodyParagraph:
      'Trabajamos exclusivamente con fórmulas botánicas prensadas en frío, mantecas vegetales sin fragancias sintéticas y técnicas manuales precisas que liberan tensión real desde la primera sesión.',
    pillars: [
      {
        title: 'Cabinas privadas de principio a fin',
        detail:
          'Cambio de ropa, terapia y descanso posterior dentro del mismo espacio reservado solo para ti.',
      },
      {
        title: 'Terapia personalizada en cada visita',
        detail:
          'Antes de iniciar ajustamos presión, zonas de enfoque y perfil aromático según cómo llegues ese día.',
      },
      {
        title: 'Infusión herbal de cortesía',
        detail:
          'Cerramos cada tratamiento con tisana tibia de manzanilla orgánica y flor de azahar en nuestro patio interior.',
      },
    ],
    primaryImageUrl:
      'https://images.unsplash.com/photo-1781795035627-fa93f2863bba?auto=format&fit=crop&w=1200&q=85',
    primaryImageAlt:
      'Tina de cobre artesanal y muros de piedra natural bañados en luz cálida',
    detailImageUrl:
      'https://images.unsplash.com/photo-1791481708252-8bdee89a9ba3?auto=format&fit=crop&w=900&q=85',
    detailImageAlt:
      'Frascos ámbar de aceites esenciales botánicos sobre lavabo de piedra tallada',
  },

  servicesSection: {
    heading: 'Carta de tratamientos',
    intro:
      'Selecciona una categoría y reserva tu horario directamente por WhatsApp. Todos los tratamientos incluyen 15 minutos adicionales de recepción e infusión herbal.',
    reserveButtonLabel: 'Reservar',
    currencyNote: 'Precios en pesos mexicanos (MXN) · IVA incluido',
    categories: [
      {
        id: 'masajes',
        label: 'Masajes',
        summary:
          'Técnicas manuales lentas y precisas con aceite tibio de almendra dulce, árnica y vetiver.',
        items: [
          {
            id: 'masaje-relajante-soraia',
            name: 'Masaje Relajante Soraia',
            description:
              'Maniobras largas y envolventes de presión suave a media que calman el sistema nervioso y favorecen el descanso profundo.',
            duration: '60 min',
            price: '$1,350 MXN',
            badge: 'Más pedido',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Masaje Relajante Soraia de 60 min ($1,350 MXN).',
          },
          {
            id: 'masaje-descontracturante',
            name: 'Masaje Descontracturante Profundo',
            description:
              'Trabajo focalizado en cuello, espalda alta y lumbares con bálsamo de árnica tibia para disolver nudos y rigidez muscular.',
            duration: '60 min',
            price: '$1,550 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Masaje Descontracturante Profundo de 60 min ($1,550 MXN).',
          },
          {
            id: 'piedras-calientes-basalto',
            name: 'Terapia con Piedras Calientes de Basalto',
            description:
              'Piedras volcánicas lisas calentadas a 52 °C que deslizan calor constante sobre la musculatura profunda y las articulaciones.',
            duration: '75 min',
            price: '$1,850 MXN',
            badge: 'Más pedido',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la Terapia con Piedras Calientes de Basalto de 75 min ($1,850 MXN).',
          },
          {
            id: 'drenaje-linfatico-manual',
            name: 'Drenaje Linfático Manual',
            description:
              'Ritmo suave y secuencial que reduce la retención de líquidos, alivia piernas cansadas y devuelve ligereza corporal.',
            duration: '60 min',
            price: '$1,480 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Drenaje Linfático Manual de 60 min ($1,480 MXN).',
          },
          {
            id: 'masaje-prenatal',
            name: 'Masaje Prenatal de Acompañamiento',
            description:
              'Diseñado a partir del segundo trimestre en posición lateral con cojines ergonómicos para aliviar espalda baja y fatiga.',
            duration: '60 min',
            price: '$1,500 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Masaje Prenatal de Acompañamiento de 60 min ($1,500 MXN).',
          },
        ],
      },
      {
        id: 'faciales',
        label: 'Faciales',
        summary:
          'Cosmética botánica limpia y masaje escultor facial sin aparatología invasiva.',
        items: [
          {
            id: 'facial-botanico-luminosidad',
            name: 'Facial Botánico de Luminosidad',
            description:
              'Doble limpieza con bálsamo de camelia, exfoliación enzimática suave, mascarilla de arcilla blanca y sérum de vitamina C.',
            duration: '60 min',
            price: '$1,650 MXN',
            badge: 'Más pedido',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Facial Botánico de Luminosidad de 60 min ($1,650 MXN).',
          },
          {
            id: 'facial-kobido-escultor',
            name: 'Facial Escultor Kobido',
            description:
              'Masaje japonés de precisión que libera tensión mandibular, activa la microcirculación y redefine el óvalo facial de forma natural.',
            duration: '75 min',
            price: '$2,100 MXN',
            badge: 'Nuevo',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Facial Escultor Kobido de 75 min ($2,100 MXN).',
          },
          {
            id: 'facial-calma-barrera',
            name: 'Facial Calma y Reparación de Barrera',
            description:
              'Ideal para piel sensible o deshidratada por clima urbano. Compresas tibias de avena coloidal, escualano y niacinamida.',
            duration: '60 min',
            price: '$1,580 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Facial Calma y Reparación de Barrera de 60 min ($1,580 MXN).',
          },
          {
            id: 'limpieza-profunda-suave',
            name: 'Limpieza Facial Profunda sin Agresión',
            description:
              'Vapor herbal de lavanda, extracción cuidadosa, mascarilla calmante de manzanilla y sellado hidratante ligero.',
            duration: '75 min',
            price: '$1,790 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la Limpieza Facial Profunda sin Agresión de 75 min ($1,790 MXN).',
          },
        ],
      },
      {
        id: 'rituales-corporales',
        label: 'Rituales Corporales',
        summary:
          'Exfoliación mineral, envolturas tibias e hidratación profunda para renovar la textura de la piel.',
        items: [
          {
            id: 'exfoliacion-sal-marina-higo',
            name: 'Exfoliación de Sal de Mar y Aceite de Higo',
            description:
              'Pulido corporal completo con sal fina de Colima y aceite prensado en frío, seguido de ducha tibia y bálsamo de karité.',
            duration: '50 min',
            price: '$1,250 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la Exfoliación de Sal de Mar y Aceite de Higo de 50 min ($1,250 MXN).',
          },
          {
            id: 'envoltura-cacao-manteca',
            name: 'Envoltura Tibia de Cacao Oaxaqueño y Karité',
            description:
              'Nutrición intensiva rica en antioxidantes mientras recibes un masaje craneal con aceite ligero de romero.',
            duration: '75 min',
            price: '$1,920 MXN',
            badge: 'Más pedido',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la Envoltura Tibia de Cacao Oaxaqueño y Karité de 75 min ($1,920 MXN).',
          },
          {
            id: 'bano-inmersion-botanica',
            name: 'Baño de Inmersión en Tina de Cobre y Masaje',
            description:
              'Treinta minutos de baño mineral con sales de magnesio y eucalipto fresco seguidos de un masaje relajante de espalda y pies.',
            duration: '90 min',
            price: '$2,450 MXN',
            badge: 'Nuevo',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Baño de Inmersión en Tina de Cobre y Masaje de 90 min ($2,450 MXN).',
          },
          {
            id: 'ritual-piernas-pies',
            name: 'Ritual de Descanso para Piernas y Pies',
            description:
              'Baño podal con sales tibias, exfoliación con piedra pómez volcánica, reflexología y envoltura refrescante de menta silvestre.',
            duration: '50 min',
            price: '$1,280 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Ritual de Descanso para Piernas y Pies de 50 min ($1,280 MXN).',
          },
        ],
      },
      {
        id: 'experiencias-pareja',
        label: 'Experiencias en Pareja',
        summary:
          'Suite doble privada reservada exclusivamente para dos personas con tiempo de descanso sin interrupciones.',
        items: [
          {
            id: 'masaje-dupla-cabina-privada',
            name: 'Masaje en Pareja en Suite Privada',
            description:
              'Dos terapeutas en sincronía en nuestra suite doble. Cada persona elige entre enfoque relajante o descontracturante.',
            duration: '60 min',
            price: '$2,850 MXN',
            badge: 'Más pedido',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar el Masaje en Pareja en Suite Privada de 60 min ($2,850 MXN).',
          },
          {
            id: 'tarde-calma-dos',
            name: 'Tarde de Calma para Dos',
            description:
              'Masaje con piedras tibias de basalto, mini facial hidratante de luminosidad y brindis con infusión botánica o vino espumoso.',
            duration: '105 min',
            price: '$4,200 MXN',
            badge: 'Exclusivo',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la experiencia Tarde de Calma para Dos de 105 min ($4,200 MXN).',
          },
          {
            id: 'ritual-aniversario-suite',
            name: 'Suite Termal Privada & Masaje Completo',
            description:
              'Uso privado de sauna seco y tina de inmersión mineral seguido de masaje de cuerpo completo de 75 minutos.',
            duration: '120 min',
            price: '$4,850 MXN',
            whatsappMessage:
              'Hola Soraia, me gustaría agendar la Suite Termal Privada & Masaje Completo de 120 min ($4,850 MXN).',
          },
        ],
      },
    ],
  },

  ritualsSection: {
    heading: 'Rituales de firma y paquetes',
    intro:
      'Tres recorridos completos diseñados para quienes buscan desconectar media mañana o celebrar una ocasión especial sin mirar el reloj.',
    reserveButtonLabel: 'Reservar ritual',
    items: [
      {
        id: 'ritual-pausa-profunda',
        name: 'Ritual Pausa Profunda',
        duration: '105 min',
        price: '$2,650 MXN',
        note: 'Nuestro recorrido individual más elegido',
        description:
          'Combinamos el calor sostenido del basalto volcánico con una limpieza botánica que devuelve serenidad al cuerpo y frescura al rostro.',
        includes: [
          'Baño podal de bienvenida con sal de magnesio y lavanda',
          'Masaje de 60 min con piedras calientes de basalto',
          'Facial expreso de hidratación y masaje craneal de 30 min',
          'Infusión tibia en patio interior',
        ],
        imageUrl:
          'https://images.unsplash.com/photo-1696841212541-449ca29397cc?auto=format&fit=crop&w=1000&q=85',
        imageAlt: 'Terapia corporal con piedras calientes de basalto en cabina tenue',
        whatsappMessage:
          'Hola Soraia, quiero reservar el Ritual Pausa Profunda de 105 min ($2,650 MXN).',
      },
      {
        id: 'ritual-renovacion-botanica',
        name: 'Ritual Renovación Botánica',
        duration: '120 min',
        price: '$3,150 MXN',
        note: 'Cuidado integral de rostro y cuerpo',
        description:
          'Dos horas continuas pensadas para renovar la textura de la piel y liberar tensión facial acumulada por estrés y pantallas.',
        includes: [
          'Exfoliación corporal completa con sal de Colima y aceite de higo',
          'Masaje relajante de espalda, cuello y hombros',
          'Facial Escultor Kobido de 60 min con sérums botánicos',
          'Obsequio de aceite esencial roll-on de la casa (10 ml)',
        ],
        imageUrl:
          'https://images.unsplash.com/photo-1706795033728-9232ef548a16?auto=format&fit=crop&w=1000&q=85',
        imageAlt: 'Masaje facial escultor realizado con aceites naturales en cabina',
        whatsappMessage:
          'Hola Soraia, quiero reservar el Ritual Renovación Botánica de 120 min ($3,150 MXN).',
      },
      {
        id: 'ritual-santuario-dos',
        name: 'Santuario para Dos',
        duration: '120 min',
        price: '$4,600 MXN',
        note: 'Precio total para dos personas en suite privada',
        description:
          'Nuestra suite doble cerrada en exclusiva con circuito de calor seco, terapia manual simultánea y tiempo libre para descansar sin apuros.',
        includes: [
          'Acceso privado de 30 min a sauna de cedro con esencia de eucalipto',
          'Masaje corporal personalizado de 75 min para ambos',
          'Compresas tibias herbales en pies y cervicales',
          'Selección de tisanas artesanales y frutos secos tostados',
        ],
        imageUrl:
          'https://images.unsplash.com/photo-1790756548659-8f59858e0edd?auto=format&fit=crop&w=1000&q=85',
        imageAlt: 'Sauna privado de madera de cedro con piedras volcánicas y toallas dobladas',
        whatsappMessage:
          'Hola Soraia, quiero reservar la experiencia Santuario para Dos de 120 min ($4,600 MXN).',
      },
    ],
  },

  gallerySection: {
    heading: 'La arquitectura del silencio',
    intro:
      'Piedra travertino, madera de cedro sin barnices brillantes y luz natural filtrada definen cada rincón de la casa.',
    images: [
      {
        id: 'gal-pool',
        url: 'https://images.unsplash.com/photo-1776763018829-ad685e621871?auto=format&fit=crop&w=1400&q=85',
        alt: 'Sala de descanso junto al espejo de agua termal interior',
        layout: 'wide',
      },
      {
        id: 'gal-shower',
        url: 'https://images.unsplash.com/photo-1763485956343-61b0163a3e7e?auto=format&fit=crop&w=1000&q=85',
        alt: 'Ducha revestida en piedra travertino con grifería negra mate',
        layout: 'tall',
      },
      {
        id: 'gal-oil',
        url: 'https://images.unsplash.com/photo-1793100123530-91653f4ef0a1?auto=format&fit=crop&w=900&q=85',
        alt: 'Gotero de aceite botánico sobre piedra natural y lavanda seca',
        layout: 'square',
      },
      {
        id: 'gal-tea',
        url: 'https://images.unsplash.com/photo-1789109392284-cb0810284aa4?auto=format&fit=crop&w=1000&q=85',
        alt: 'Infusión de flores de manzanilla en tetera de cerámica artesanal',
        layout: 'square',
      },
      {
        id: 'gal-hands',
        url: 'https://images.unsplash.com/photo-1598901986949-f593ff2a31a6?auto=format&fit=crop&w=1200&q=85',
        alt: 'Terapeuta aplicando masaje facial suave bajo iluminación cálida',
        layout: 'landscape',
      },
    ],
  },

  testimonialsSection: {
    heading: 'Lo que comparten quienes nos visitan',
    intro:
      'Comentarios reales de huéspedes habituales que eligieron Soraia como su pausa mensual en la ciudad.',
    items: [
      {
        id: 'rev-1',
        quote:
          'Desde que cruzas la puerta baja el volumen de todo. Vine por una contractura cervical que llevaba semanas molestándome y salí con la espalda completamente suelta, sin ese trato apresurado que suele haber en spas grandes.',
        author: 'Mariana Velasco',
        treatment: 'Masaje Descontracturante Profundo',
        context: 'Visita mensual · Roma Norte',
      },
      {
        id: 'rev-2',
        quote:
          'Reservamos el Santuario para Dos por nuestro aniversario. La suite tiene una luz preciosa, las batas de lino se sienten impecables y el masaje fue coordinado al minuto. Un regalo que de verdad se disfruta.',
        author: 'Andrés y Sofía Salgado',
        treatment: 'Santuario para Dos',
        context: 'Reserva de fin de semana',
      },
      {
        id: 'rev-3',
        quote:
          'El Facial Escultor Kobido me sorprendió muchísimo. No usan máquinas frías ni productos con perfume fuerte; sales con la mandíbula descansada y la piel luminosa durante días.',
        author: 'Camila Ordoñez',
        treatment: 'Facial Escultor Kobido',
        context: 'Cliente desde 2025',
      },
    ],
  },

  faqSection: {
    heading: 'Preguntas frecuentes',
    intro:
      'Detalles prácticos para que disfrutes tu visita con total tranquilidad desde antes de llegar.',
    contactPrompt: '¿Tienes una consulta particular antes de agendar?',
    contactCtaLabel: 'Escribir por WhatsApp',
    items: [
      {
        id: 'faq-llegada',
        question: '¿Con cuánta anticipación debo llegar a mi cita?',
        answer:
          'Te recomendamos llegar 10 a 15 minutos antes de tu horario reservado. Así podemos recibirte con calma, ofrecerte una infusión tibia y confirmar tus preferencias de presión o aroma antes de entrar a cabina.',
      },
      {
        id: 'faq-cancelacion',
        question: '¿Cuál es la política de cambios o cancelaciones?',
        answer:
          'Puedes reagendar o cancelar sin costo avisándonos por WhatsApp con al menos 12 horas de anticipación. En cancelaciones con menos de 12 horas o inasistencias se retiene el anticipo de reserva.',
      },
      {
        id: 'faq-certificados',
        question: '¿Cuentan con certificados de regalo?',
        answer:
          'Sí. Preparamos certificados de regalo en formato digital inmediato o impresos en papel de algodón sellado a mano para recoger en recepción o enviar por mensajería dentro de CDMX. Tienen vigencia de 6 meses.',
      },
      {
        id: 'faq-estacionamiento',
        question: '¿Tienen estacionamiento o valet parking?',
        answer:
          'Contamos con servicio de valet parking justo en la entrada de la casa (tarifa fija de $70 MXN) y un estacionamiento público techado a media cuadra sobre la calle Colima.',
      },
      {
        id: 'faq-que-llevar',
        question: '¿Necesito llevar traje de baño o algún artículo personal?',
        answer:
          'No hace falta traer nada. En tu cabina encontrarás bata de lino, sandalias higienizadas, ropa interior desechable, toallas tibias y productos de higiene botánica. Si reservas tina de inmersión o sauna, puedes traer traje de baño si lo prefieres.',
      },
      {
        id: 'faq-condiciones',
        question: '¿Puedo tomar un masaje si estoy embarazada o tengo una lesión reciente?',
        answer:
          'Sí, siempre que nos lo indiques al reservar. Nuestro Masaje Prenatal está formulado a partir de la semana 14 con postura lateral y aceites neutros sin aceites esenciales contraindicados. Ante lesiones agudas o cirugías recientes, te orientamos antes de agendar.',
      },
    ],
  },

  locationSection: {
    heading: 'Visítanos en Roma Norte',
    intro:
      'Una casona restaurada a puerta cerrada en una calle arbolada. Atendemos únicamente con cita previa para preservar la tranquilidad de cada sesión.',
    addressLabel: 'Dirección',
    addressLine1: 'Calle Colima 214, Interior 2',
    addressLine2: 'Roma Norte, Cuauhtémoc, 06700 Ciudad de México',
    parkingNote: 'Valet parking en puerta y estacionamiento público a 80 metros.',
    hoursLabel: 'Horarios de atención',
    hours: [
      { days: 'Martes a viernes', hours: '10:00 – 20:30 h' },
      { days: 'Sábado', hours: '9:30 – 20:30 h' },
      { days: 'Domingo', hours: '10:00 – 18:00 h' },
      { days: 'Lunes', hours: 'Cerrado por descanso' },
    ],
    contactLabel: 'Contacto directo',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+Colima+214+Roma+Norte+Ciudad+de+Mexico',
    mapsButtonLabel: 'Abrir en Google Maps',
    bookingCtaLabel: 'Agendar cita por WhatsApp',
    imageUrl:
      'https://images.unsplash.com/photo-1780928379023-22a188a13e8d?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Lavabo tallado en piedra natural, espejo circular y madera cálida en Soraia',
  },

  social: [
    {
      platform: 'Instagram',
      handle: '@soraiaspa.mx',
      url: 'https://instagram.com',
    },
    {
      platform: 'Facebook',
      handle: 'Soraia Casa de Bienestar',
      url: 'https://facebook.com',
    },
    {
      platform: 'Pinterest',
      handle: 'soraiabienestar',
      url: 'https://pinterest.com',
    },
  ],

  footer: {
    navigationTitle: 'Navegación',
    socialTitle: 'Comunidad',
    closingStatement:
      'Reserva tu próxima pausa en menos de un minuto por WhatsApp. Te confirmamos disponibilidad real al instante.',
    copyright: '© 2026 Soraia Casa de Bienestar. Todos los derechos reservados.',
    photoCredits: 'Fotografía curada vía Unsplash.',
    floatingWhatsAppLabel: 'Agendar',
    floatingWhatsAppAriaLabel: 'Agendar cita por WhatsApp en Soraia',
  },
};
