import { defaultLocale, locales, type Locale } from '../i18n/config';

export type ProjectCategory = 'active' | 'startups' | 'historical';

export type ProjectIcon =
  | 'cocktail'
  | 'swim'
  | 'body'
  | 'sliders'
  | 'list'
  | 'qr'
  | 'chart'
  | 'youtube'
  | 'package'
  | 'database';

export type ProjectAccent =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'primary'
  | 'secondary'
  | 'error';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'demo' | 'github' | 'article' | 'youtube' | 'external';
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  icon: ProjectIcon;
  accent: ProjectAccent;
  domainLabel: string;
  hostLabel?: string;
  description: string;
  tags: string[];
  links?: ProjectLink[];
  badge?: {
    text: string;
    variant?: 'primary' | 'secondary' | 'surface' | 'outline';
  };
}

export interface CategoryInfo {
  id: ProjectCategory;
  title: string;
  description: string;
  badgeText: string;
}

interface LocalizedCategoryInfo {
  id: ProjectCategory;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  badgeText: Record<Locale, string>;
}

interface LocalizedProject {
  id: string;
  title: string;
  category: ProjectCategory;
  icon: ProjectIcon;
  accent: ProjectAccent;
  domainLabel: Record<Locale, string>;
  hostLabel?: string;
  description: Record<Locale, string>;
  tags: string[];
  links?: {
    label: Record<Locale, string>;
    url: string;
    type: ProjectLink['type'];
  }[];
  badge?: {
    text: Record<Locale, string>;
    variant?: 'primary' | 'secondary' | 'surface' | 'outline';
  };
}

const localizedCategories: LocalizedCategoryInfo[] = [
  {
    id: 'active',
    title: {
      es: 'Proyectos Activos 2026',
      en: 'Active Projects 2026',
      de: 'Aktive Projekte 2026',
    },
    description: {
      es: 'Aplicaciones web progresivas (PWA) offline-first con privacidad local absoluta y zero-backend.',
      en: 'Offline-first progressive web apps (PWA) with absolute local privacy and zero-backend.',
      de: 'Offline-First Progressive Web Apps (PWA) mit absoluter lokaler Privatsphäre und Zero-Backend.',
    },
    badgeText: {
      es: 'En producción · PWA',
      en: 'Live · PWA',
      de: 'Live · PWA',
    },
  },
  {
    id: 'startups',
    title: {
      es: 'Startups & Emprendimientos',
      en: 'Startups & Ventures',
      de: 'Start-ups & Unternehmungen',
    },
    description: {
      es: 'Compañías cofundadas en tecnología financiera, pagos digitales y análisis cuantitativo de mercados.',
      en: 'Co-founded companies in fintech, digital payments, and quantitative market analysis.',
      de: 'Mitgegründete Unternehmen in Finanztechnologie, digitalen Zahlungen und quantitativer Marktanalyse.',
    },
    badgeText: {
      es: 'Trayectoria fundacional',
      en: 'Foundational track record',
      de: 'Gründer-Erfahrung',
    },
  },
  {
    id: 'historical',
    title: {
      es: 'Archivo Histórico & Medios',
      en: 'Historical Archive & Media',
      de: 'Historisches Archiv & Medien',
    },
    description: {
      es: 'Bibliotecas open source en R para mercados bursátiles y divulgación audiovisual sobre tecnología y finanzas.',
      en: 'Open-source R packages for capital markets and audiovisual content on technology and finance.',
      de: 'Open-Source-R-Pakete für Kapitalmärkte und audiovisuelle Wissensvermittlung über Technologie und Finanzen.',
    },
    badgeText: {
      es: 'Open Source & Contenido',
      en: 'Open Source & Content',
      de: 'Open Source & Medien',
    },
  },
];

const localizedProjects: LocalizedProject[] = [
  // 1. Proyectos Activos 2026
  {
    id: 'mibarcito',
    title: 'MiBarcito',
    category: 'active',
    icon: 'cocktail',
    accent: 'amber',
    domainLabel: {
      es: 'Coctelería & IA',
      en: 'Cocktails & AI',
      de: 'Cocktails & KI',
    },
    hostLabel: 'barcito.hasselpunk.com',
    description: {
      es: 'Gestión inteligente de stock en despensa, recetario dinámico y asistencia de IA multimodal con privacidad local.',
      en: 'Smart pantry stock management, dynamic recipe book, and multimodal AI assistance with local privacy.',
      de: 'Intelligente Vorratsverwaltung, dynamisches Rezeptbuch und multimodale KI-Unterstützung mit lokaler Privatsphäre.',
    },
    tags: ['React 19', 'TypeScript', 'PWA', 'IndexedDB', 'IA Multimodal'],
    links: [
      {
        label: {
          es: 'Abrir App',
          en: 'Open App',
          de: 'App öffnen',
        },
        url: 'https://barcito.hasselpunk.com',
        type: 'demo',
      },
      {
        label: {
          es: 'Código',
          en: 'Code',
          de: 'Code',
        },
        url: 'https://github.com/augustohassel/MiBarcito',
        type: 'github',
      },
    ],
  },
  {
    id: 'split',
    title: 'Split',
    category: 'active',
    icon: 'swim',
    accent: 'sky',
    domainLabel: {
      es: 'Natación & FINA',
      en: 'Swimming & FINA',
      de: 'Schwimmen & FINA',
    },
    hostLabel: 'split.hasselpunk.com',
    description: {
      es: 'Registro de marcas, parciales (splits), cálculo de Puntos FINA (World Aquatics) y evolución hacia objetivos 100% en dispositivo.',
      en: 'Timing records, splits, FINA (World Aquatics) points calculator, and progress tracking with 100% on-device privacy.',
      de: 'Bestzeiten, Zwischenzeiten (Splits), FINA-Punkteberechnung (World Aquatics) und Zielverfolgung mit 100% lokaler Privatsphäre.',
    },
    tags: ['React 18', 'TypeScript', 'PWA', 'IndexedDB', 'Recharts'],
    links: [
      {
        label: {
          es: 'Abrir App',
          en: 'Open App',
          de: 'App öffnen',
        },
        url: 'https://split.hasselpunk.com',
        type: 'demo',
      },
      {
        label: {
          es: 'Código',
          en: 'Code',
          de: 'Code',
        },
        url: 'https://github.com/augustohassel/Split',
        type: 'github',
      },
    ],
  },
  {
    id: 'antropopopo',
    title: 'AntropoPopo',
    category: 'active',
    icon: 'body',
    accent: 'emerald',
    domainLabel: {
      es: 'Antropometría ISAK',
      en: 'ISAK Anthropometry',
      de: 'ISAK Anthropometrie',
    },
    hostLabel: 'antropo.hasselpunk.com',
    description: {
      es: 'Antropometría ISAK Nivel 1, composición corporal y somatotipo Heath & Carter con Zero-Backend y enlaces cifrados AES-GCM.',
      en: 'ISAK Level 1 anthropometry, body composition, and Heath & Carter somatotype with zero-backend and AES-GCM encrypted links.',
      de: 'ISAK Level 1 Anthropometrie, Körperzusammensetzung und Heath & Carter Somatotyp mit Zero-Backend und AES-GCM-Links.',
    },
    tags: ['React 18', 'TypeScript', 'AES-GCM', 'PWA', 'IndexedDB'],
    links: [
      {
        label: {
          es: 'Abrir App',
          en: 'Open App',
          de: 'App öffnen',
        },
        url: 'https://antropo.hasselpunk.com/',
        type: 'demo',
      },
      {
        label: {
          es: 'Código',
          en: 'Code',
          de: 'Code',
        },
        url: 'https://github.com/augustohassel/AntropoPopo',
        type: 'github',
      },
    ],
  },
  {
    id: 'ratingsapp',
    title: 'RatingsApp',
    category: 'active',
    icon: 'sliders',
    accent: 'violet',
    domainLabel: {
      es: 'Auto-evaluación',
      en: 'Self-Assessment',
      de: 'Selbsteinschätzung',
    },
    hostLabel: 'ratings.hasselpunk.com',
    description: {
      es: 'Seguimiento ponderado dinámico de criterios vitales y laborales en tiempo real con privacidad absoluta en el dispositivo.',
      en: 'Dynamic weighted tracking of personal and professional criteria in real time with complete on-device privacy.',
      de: 'Dynamisch gewichtete Verfolgung persönlicher und beruflicher Kriterien in Echtzeit mit vollständiger lokaler Privatsphäre.',
    },
    tags: ['React 18', 'TypeScript', 'Recharts', 'PWA', 'IndexedDB'],
    links: [
      {
        label: {
          es: 'Abrir App',
          en: 'Open App',
          de: 'App öffnen',
        },
        url: 'https://ratings.hasselpunk.com/',
        type: 'demo',
      },
      {
        label: {
          es: 'Código',
          en: 'Code',
          de: 'Code',
        },
        url: 'https://github.com/augustohassel/RatingsApp',
        type: 'github',
      },
    ],
  },
  {
    id: 'listita',
    title: 'Listita',
    category: 'active',
    icon: 'list',
    accent: 'rose',
    domainLabel: {
      es: 'Listados & Rankings',
      en: 'Curated Lists',
      de: 'Listen & Rankings',
    },
    hostLabel: 'listita.hasselpunk.com',
    description: {
      es: 'Listados estructurados (vinos, bares, restaurantes) con atributos propios, notas y rankings personales curados a mano.',
      en: 'Structured personal lists (wines, bars, restaurants) with custom attributes, notes, and manually curated rankings.',
      de: 'Strukturierte persönliche Listen (Weine, Bars, Restaurants) mit eigenen Attributen, Notizen und manuellen Rankings.',
    },
    tags: ['React', 'TypeScript', 'Dexie.js', 'Vite', 'IndexedDB'],
    links: [
      {
        label: {
          es: 'Abrir App',
          en: 'Open App',
          de: 'App öffnen',
        },
        url: 'https://listita.hasselpunk.com',
        type: 'demo',
      },
      {
        label: {
          es: 'Código',
          en: 'Code',
          de: 'Code',
        },
        url: 'https://github.com/augustohassel/Listita',
        type: 'github',
      },
    ],
  },

  // 2. Startups & Emprendimientos
  {
    id: 'parra-payments',
    title: 'Parra Payments',
    category: 'startups',
    icon: 'qr',
    accent: 'primary',
    domainLabel: {
      es: 'Gastrotech · Pagos QR',
      en: 'Gastrotech · QR Payments',
      de: 'Gastrotech · QR-Zahlungen',
    },
    description: {
      es: 'Plataforma de software y pagos QR para gastronomía. Inversión de DC Ventures y posterior adquisición y fusión con Eastern Point Trust Company (NEMI).',
      en: 'Software and QR payment platform for hospitality. Backed by DC Ventures and later acquired and merged with Eastern Point Trust Company (NEMI).',
      de: 'Software- und QR-Zahlungsplattform für die Gastronomie. Investition durch DC Ventures und anschließende Übernahme durch Eastern Point Trust Company (NEMI).',
    },
    tags: ['Gastrotech', 'QR Payments', 'FinTech', 'M&A'],
    badge: {
      text: {
        es: 'Adquirida por NEMI',
        en: 'Acquired by NEMI',
        de: 'Von NEMI übernommen',
      },
      variant: 'primary',
    },
    links: [
      {
        label: {
          es: 'Leer lecciones aprendidas',
          en: 'Read lessons learned',
          de: 'Lektionen lesen',
        },
        url: 'https://www.linkedin.com/pulse/adi%C3%B3s-parra-lecciones-aprendidas-augusto-hassel-t3mxf/',
        type: 'article',
      },
    ],
  },
  {
    id: 'puerto-finanzas',
    title: 'Puerto Finanzas',
    category: 'startups',
    icon: 'chart',
    accent: 'secondary',
    domainLabel: {
      es: 'Red Social Financiera',
      en: 'Financial Social Network',
      de: 'Finanz-Netzwerk',
    },
    description: {
      es: 'Primera comunidad financiera argentina para análisis de mercados de capitales con modelos de procesamiento de lenguaje natural (NLP) y ML.',
      en: 'Pioneering financial social network in Argentina for capital markets analysis using natural language processing (NLP) and ML models.',
      de: 'Pionierhaftes soziales Finanznetzwerk in Argentinien für Kapitalmarktanalysen mittels NLP- und ML-Modellen.',
    },
    tags: ['Quant Finance', 'NLP', 'Machine Learning', 'Capital Markets'],
    badge: {
      text: {
        es: 'Startup Histórica',
        en: 'Historical Startup',
        de: 'Historisches Start-up',
      },
      variant: 'outline',
    },
    links: [],
  },

  // 3. Archivo Histórico & Medios
  {
    id: 'tecnoemprendedores',
    title: 'Tecnoemprendedores',
    category: 'historical',
    icon: 'youtube',
    accent: 'error',
    domainLabel: {
      es: 'YouTube',
      en: 'YouTube',
      de: 'YouTube',
    },
    description: {
      es: 'Serie audiovisual de divulgación sobre tecnología aplicada, IA, finanzas cuantitativas y cultura emprendedora.',
      en: 'Audiovisual series covering applied technology, AI, quantitative finance, and entrepreneurial culture.',
      de: 'Audiovisuelle Serie über angewandte Technologie, KI, quantitative Finanzen und Gründerkultur.',
    },
    tags: ['YouTube', 'Divulgación Tech', 'Finanzas'],
    links: [
      {
        label: {
          es: 'Ver Canal',
          en: 'Watch Channel',
          de: 'Kanal ansehen',
        },
        url: 'https://www.youtube.com/@AugustoHassel',
        type: 'youtube',
      },
    ],
  },
  {
    id: 'rrofex',
    title: 'rRofex',
    category: 'historical',
    icon: 'package',
    accent: 'primary',
    domainLabel: {
      es: 'CRAN · R',
      en: 'CRAN · R',
      de: 'CRAN · R',
    },
    description: {
      es: 'Conector oficial en R para la API REST y WebSockets de negociación de Matba Rofex, publicado en CRAN.',
      en: 'Official R package for Matba Rofex trading REST API and WebSockets, published on CRAN.',
      de: 'Offizielles R-Paket für die Matba Rofex Trading REST-API und WebSockets auf CRAN.',
    },
    tags: ['R', 'CRAN', 'Trading API', 'WebSockets'],
    links: [
      {
        label: {
          es: 'Repositorio',
          en: 'Repository',
          de: 'Repository',
        },
        url: 'https://github.com/matbarofex/rRofex',
        type: 'github',
      },
    ],
  },
  {
    id: 'acyrsa',
    title: 'acyRsa',
    category: 'historical',
    icon: 'database',
    accent: 'secondary',
    domainLabel: {
      es: 'R · Back Office',
      en: 'R · Back Office',
      de: 'R · Back Office',
    },
    description: {
      es: 'Paquete en R para automatizar la ingesta y consulta de datos operativos bursátiles mediante la API de ACyRSA.',
      en: 'R package automating ingestion and querying of brokerage back-office operational data via the ACyRSA API.',
      de: 'R-Paket zur Automatisierung von Datenabfragen im Wertpapier-Back-Office über die ACyRSA-API.',
    },
    tags: ['R', 'API Connector', 'Back Office'],
    links: [
      {
        label: {
          es: 'Repositorio',
          en: 'Repository',
          de: 'Repository',
        },
        url: 'https://github.com/augustohassel/acyRsa',
        type: 'github',
      },
    ],
  },
];

function resolveLocale(locale: Locale = defaultLocale): Locale {
  return (locales as readonly string[]).includes(locale) ? locale : defaultLocale;
}

export function getProjectCategories(locale: Locale = defaultLocale): CategoryInfo[] {
  const safeLocale = resolveLocale(locale);

  return localizedCategories.map((cat) => ({
    id: cat.id,
    title: cat.title[safeLocale] ?? cat.title.es,
    description: cat.description[safeLocale] ?? cat.description.es,
    badgeText: cat.badgeText[safeLocale] ?? cat.badgeText.es,
  }));
}

export function getProjects(locale: Locale = defaultLocale): Project[] {
  const safeLocale = resolveLocale(locale);

  return localizedProjects.map((project) => ({
    id: project.id,
    title: project.title,
    category: project.category,
    icon: project.icon,
    accent: project.accent,
    domainLabel: project.domainLabel[safeLocale] ?? project.domainLabel.es,
    hostLabel: project.hostLabel,
    description: project.description[safeLocale] ?? project.description.es,
    tags: project.tags,
    links: project.links?.map((link) => ({
      label: link.label[safeLocale] ?? link.label.es,
      url: link.url,
      type: link.type,
    })),
    badge: project.badge
      ? {
          text: project.badge.text[safeLocale] ?? project.badge.text.es,
          variant: project.badge.variant,
        }
      : undefined,
  }));
}

// Compatibilidad retroactiva directa para imports no localizados
export const projectCategories = getProjectCategories('es');
export const projects = getProjects('es');
