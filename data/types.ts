export type DemoLabel = "Ver demo" | "Ver video" | "Ver release";

export type Project = {
  id: string;
  title: string;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageFit?: "cover" | "contain"; // por defecto "cover"
  imagePosition?: "center" | "top"; // por defecto "center"
  tags: string[];
  githubUrl: string; // "#" = aún no disponible
  githubLabel?: LocalizedText; // texto propio del enlace; por defecto el de la sección
  demoUrl: string; // "#" = aún no disponible
  // ID de YouTube por idioma. Con videoId, "Ver demo" abre el video ampliado;
  // sin él, demoUrl es un enlace externo ("#" = próximamente).
  videoId?: LocalizedText;
  demoLabel: DemoLabel;
  details: ProjectDetails;
};

// Un nombre de tecnología (texto único) o un texto traducible.
export type StackItem = string | LocalizedText;

export type ProjectDetails = {
  summary: LocalizedText;
  features: LocalizedText[];
  stack: { label: LocalizedText; items: StackItem[] }[];
  highlights?: LocalizedText[];
};

export type ProjectsData = {
  label: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  countSingular: LocalizedText;
  countPlural: LocalizedText;
  githubLabel: LocalizedText;
  comingSoon: LocalizedText;
  placeholderImage: string;
  moreInfo: LocalizedText;
  moreInfoAria: LocalizedText; // usa {title}
  close: LocalizedText;
  whatItDoes: LocalizedText;
  stackTitle: LocalizedText;
  detailsTitle: LocalizedText;
  githubDisabledAria: LocalizedText; // usa {title}
  demoDisabledAria: LocalizedText; // usa {kind} y {title}
  demoOpenAria: LocalizedText; // usa {title}
  videoTitle: LocalizedText; // título del iframe; usa {title}
  watchOnYoutube: LocalizedText;
  watchOnYoutubeAria: LocalizedText; // usa {title}
  demoKinds: Record<DemoLabel, LocalizedText>;
  demoLabels: Record<DemoLabel, LocalizedText>;
  projects: Project[];
};

// Los testimonios se traducen (ES y EN) y son citas de otras personas: la traducción debe ser fiel al original.
export type Testimonial = {
  id: string;
  name: string;
  role?: LocalizedText; // cargo o relación; opcional, no se muestra si falta
  quote: LocalizedText;
  avatar?: string;
  placeholder?: boolean; // true = contenido de ejemplo
};

export type TestimonialsData = {
  label: LocalizedText;
  headline: LocalizedText;
  listLabel: LocalizedText;
  readMore: LocalizedText; // botón de las citas largas
  readLess: LocalizedText;
  exampleBadge: LocalizedText;
  items: Testimonial[];
};

// En los campos que admiten null, null significa "por completar" y se muestra
// como un texto neutro; undefined significa que el dato no se muestra.
export type Experience = {
  id: string;
  kind: "academic" | "work";
  title: LocalizedText;
  organization?: LocalizedText | null; // institución, empresa u organizador
  organizationLabel?: LocalizedText; // p. ej. "Organizador"
  role?: LocalizedText;
  location?: LocalizedText;
  period?: LocalizedText | null;
  periodLabel?: LocalizedText; // p. ej. "Fecha de inicio"
  ongoing?: boolean; // muestra la etiqueta "En curso"
  description?: LocalizedText | null;
  // Ids de data/projects.ts; se muestran como "Proyectos destacados".
  relatedProjectIds?: string[];
  // Solo se muestra si el archivo existe en public/ (se comprueba en el servidor).
  badge?: { src: string; alt: LocalizedText };
};

export type ExperienceData = {
  label: LocalizedText;
  headline: LocalizedText;
  academicTitle: LocalizedText;
  workTitle: LocalizedText;
  pending: LocalizedText;
  ongoing: LocalizedText;
  featuredProjectsTitle: LocalizedText;
  viewBadge: LocalizedText;
  viewBadgeAria: LocalizedText; // usa {title}
  badgeHint: LocalizedText; // cómo mover la escarapela (arrastre o flechas)
  badgeMissing: LocalizedText; // si la imagen no carga
  close: LocalizedText;
  items: Experience[];
};

export type SkillItem = {
  name: string;
  icon?: string; // clave del mapa de iconos; sin ella se muestra solo texto
};

export type SkillGroup = {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  items: SkillItem[];
};

export type SkillsData = {
  label: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  hint: LocalizedText;
  groups: SkillGroup[];
};

export type SocialLink = {
  label: string;
  url: string;
};

export type NavLink = {
  label: LocalizedText;
  href: string;
};

export type Language = "es" | "en";

export type LocalizedText = Record<Language, string>;

export type LanguageOption = {
  code: Language;
  label: string;
};

export type UiLabels = {
  skipToContent: LocalizedText;
  mainContentId: string; // id del <main> al que lleva el enlace de saltar
  navAriaLabel: LocalizedText;
  menuOpen: LocalizedText;
  menuClose: LocalizedText;
  themeToLight: LocalizedText;
  themeToDark: LocalizedText;
  languageGroup: LocalizedText;
  downloadCv: LocalizedText;
  viewProjects: LocalizedText;
  projectsHref: string;
  socialAriaLabel: LocalizedText;
  profileCardLabel: LocalizedText;
  scrollHint: LocalizedText; // indicador decorativo al final del Hero
};

export type Profile = {
  name: string;
  initials: string;
  photo: string;
  photoAlt: LocalizedText;
  role: LocalizedText;
  tag: LocalizedText;
  tagline: LocalizedText;
  location: LocalizedText;
  semester: LocalizedText;
  email: string;
  cvUrl: LocalizedText; // ruta del PDF por idioma
  cvFileName: LocalizedText; // nombre de descarga por idioma
  social: SocialLink[];
};

export type ExtraItem = {
  id: string;
  title: string;
  description?: string;
  url?: string;
  icon?: string;
};

export type AboutEducation = {
  degree: LocalizedText;
  institution: string;
  campus: LocalizedText;
};

export type AboutData = {
  label: LocalizedText;
  technologiesTitle: LocalizedText;
  technologies: string[]; // nombres de herramientas de data/skills.ts
  allSkillsLabel: LocalizedText;
  allSkillsHref: string;
  headline: LocalizedText;
  paragraph: LocalizedText;
  interestsTitle: LocalizedText;
  interests: LocalizedText[];
  educationTitle: LocalizedText;
  education: AboutEducation;
  focusTitle: LocalizedText;
  focus: LocalizedText;
  locationLabel: LocalizedText;
  semesterLabel: LocalizedText;
};

export type PersonalCard = {
  id: string;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  text: LocalizedText;
  badge?: LocalizedText;
  label?: LocalizedText;
  subtitle?: LocalizedText;
  note?: LocalizedText;
  vinyl?: boolean;
  albumCover?: string; // etiqueta central del vinilo
  albumCoverAlt?: LocalizedText; // texto alternativo de la etiqueta
};

export type PersonalData = {
  label: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  cardsLabel: LocalizedText;
  thumbnailsLabel: LocalizedText;
  backLabel: LocalizedText;
  pauseLabel: LocalizedText;
  resumeLabel: LocalizedText;
  cards: PersonalCard[];
};

export type FooterData = {
  quickLinksLabel: LocalizedText;
  socialLabel: LocalizedText;
  backToTop: LocalizedText;
  credits: LocalizedText;
  voiceCredit: LocalizedText;
};

export type ContactFormData = {
  title: LocalizedText;
  name: LocalizedText;
  email: LocalizedText;
  message: LocalizedText;
  submit: LocalizedText;
  sending: LocalizedText;
  success: LocalizedText;
  error: LocalizedText;
  missingEndpoint: LocalizedText;
};

export type ContactData = {
  label: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
  copy: LocalizedText;
  copied: LocalizedText;
  copyError: LocalizedText;
  socialLabel: LocalizedText;
  form: ContactFormData;
};

// Iconos en píxeles del escritorio retro (lib/retroIcons.ts).
export type RetroIconId =
  | "perfil"
  | "proyectos"
  | "experiencia"
  | "habilidades"
  | "contacto"
  | "cv"
  | "intereses"
  | "testimonios";

export type RetroApp = {
  id: string;
  label: LocalizedText;
  icon: RetroIconId;
};

export type RetroData = {
  powerOn: LocalizedText; // botón del modo plano
  desktopLabel: LocalizedText;
  iconsLabel: LocalizedText;
  iconMoveHelp: LocalizedText; // ayuda accesible para mover los iconos
  windowsLabel: LocalizedText;
  taskbarLabel: LocalizedText;
  minimize: LocalizedText;
  close: LocalizedText;
  start: LocalizedText;
  startMenuLabel: LocalizedText;
  shutdown: LocalizedText;
  languageToEn: LocalizedText;
  languageToEs: LocalizedText;
  placeholder: LocalizedText;
  back: LocalizedText;
  projectListLabel: LocalizedText;
  skillGroupsLabel: LocalizedText;
  apps: RetroApp[];
};

export type AssistantQuickQuestion = {
  id: string;
  question: LocalizedText; // texto del botón y de la pregunta enviada
  answer: LocalizedText;
};

export type AssistantData = {
  identity: LocalizedText; // bloque de identidad que se añade al prompt de sistema
  openLabel: LocalizedText; // aria-label del botón con la gata
  bubble: LocalizedText;
  chatTitle: LocalizedText;
  greeting: LocalizedText;
  historyLabel: LocalizedText;
  quickLabel: LocalizedText;
  inputLabel: LocalizedText;
  send: LocalizedText;
  typing: LocalizedText;
  fallback: LocalizedText;
  rateLimited: LocalizedText;
  voiceOn: LocalizedText; // aria-label del altavoz cuando la voz está activa
  voiceOff: LocalizedText; // aria-label cuando está silenciada
  quickQuestions: AssistantQuickQuestion[];
};

// Textos de la habitación 3D (components/room/).
export type RoomData = {
  sceneLabel: LocalizedText;
  usePc: LocalizedText;
  usePcHint: LocalizedText;
  zoomOutHint: LocalizedText;
  skip: LocalizedText; // enlace para saltar al escritorio retro
  exit: LocalizedText; // volver al modo plano
  loading: LocalizedText;
  mullisLabel: LocalizedText; // aria-label del personaje
};

// Metadatos del sitio (title, Open Graph) y textos de la imagen para compartir.
export type SiteData = {
  url: string;
  title: string;
  description: string;
  siteName: string;
  locale: string; // idioma por defecto del sitio, p. ej. es_CO
  alternateLocale: string;
  ogImage: {
    windowTitle: string; // barra de título de la ventana retro
    subtitle: string;
    alt: string;
  };
};
