import type { Language } from "./translations";

export const vitrineCopy = {
  pt: {
    title: "Sites, lojas e aplicações sob medida",
    profession: "Desenvolvedor web freelancer",
    language: "Idioma",
    onWorkana: "na Workana",
    reviews: (count: number) => count === 1 ? "1 avaliação" : `${count} avaliações`,
    workanaReviews: "Avaliações na Workana",
    repeatClient: "Um cliente contratou Victor mais de uma vez.",
    portfolioTestimonials: "Depoimentos do portfólio",
    filter: "Filtrar projetos por categoria",
    tags: {
      "Landing pages": "Landing pages",
      "Sites institucionais": "Sites institucionais",
      "Lojas / E-commerce": "Lojas virtuais",
      "Web apps": "Aplicações web",
      Blog: "Blogs",
      "Portais de conteúdo": "Portais de conteúdo",
    },
    device: "Dispositivo",
    mobile: "Celular",
    cover: "Imagem principal",
    screenshot: "Captura de tela",
    enlargedImage: "Imagem ampliada",
    previousImage: "Imagem anterior",
    nextImage: "Próxima imagem",
    stars: (count: number) => `${count} de 5 estrelas`,
  },
  en: {
    title: "Custom websites, online stores and web apps",
    profession: "Freelance web developer",
    language: "Language",
    onWorkana: "on Workana",
    reviews: (count: number) => count === 1 ? "1 review" : `${count} reviews`,
    workanaReviews: "Workana reviews",
    repeatClient: "One client hired Victor more than once.",
    portfolioTestimonials: "Portfolio testimonials",
    filter: "Filter projects by category",
    tags: {
      "Landing pages": "Landing pages",
      "Sites institucionais": "Business websites",
      "Lojas / E-commerce": "Online stores",
      "Web apps": "Web apps",
      Blog: "Blogs",
      "Portais de conteúdo": "Content portals",
    },
    device: "Device",
    mobile: "Mobile",
    cover: "Main screenshot",
    screenshot: "Screenshot",
    enlargedImage: "Enlarged image",
    previousImage: "Previous image",
    nextImage: "Next image",
    stars: (count: number) => `${count} out of 5 stars`,
  },
  es: {
    title: "Sitios web, tiendas en línea y aplicaciones a medida",
    profession: "Desarrollador web freelance",
    language: "Idioma",
    onWorkana: "en Workana",
    reviews: (count: number) => count === 1 ? "1 valoración" : `${count} valoraciones`,
    workanaReviews: "Valoraciones en Workana",
    repeatClient: "Un cliente contrató a Victor más de una vez.",
    portfolioTestimonials: "Testimonios del portafolio",
    filter: "Filtrar proyectos por categoría",
    tags: {
      "Landing pages": "Páginas de aterrizaje",
      "Sites institucionais": "Sitios corporativos",
      "Lojas / E-commerce": "Tiendas en línea",
      "Web apps": "Aplicaciones web",
      Blog: "Blogs",
      "Portais de conteúdo": "Portales de contenido",
    },
    device: "Dispositivo",
    mobile: "Móvil",
    cover: "Captura principal",
    screenshot: "Captura de pantalla",
    enlargedImage: "Imagen ampliada",
    previousImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    stars: (count: number) => `${count} de 5 estrellas`,
  },
} satisfies Record<Language, { tags: Record<string, string> } & Record<string, unknown>>;

const screenshotLabels: Record<string, { en: string; es: string }> = {
  "Formulário desktop": { en: "Desktop form", es: "Formulario de escritorio" },
  "Cards de exames": { en: "Exam cards", es: "Tarjetas de pruebas" },
  "Benefícios": { en: "Benefits", es: "Beneficios" },
  "CTA, rodapé e mapa": { en: "Call to action, footer and map", es: "Llamada a la acción, pie de página y mapa" },
  "Hero mobile": { en: "Mobile hero", es: "Encabezado móvil" },
  "Formulário mobile": { en: "Mobile form", es: "Formulario móvil" },
};

const technologyLabels: Record<string, { en: string; es: string }> = {
  "CSS personalizado": { en: "Custom CSS", es: "CSS personalizado" },
  "Tema Astra Child": { en: "Astra child theme", es: "Tema hijo de Astra" },
  "Astra (tema-pai) + tema-filho 100% customizado": { en: "Astra parent theme + fully customized child theme", es: "Tema padre Astra + tema hijo totalmente personalizado" },
  "PHP (templates e hooks/filtros)": { en: "PHP (templates, hooks and filters)", es: "PHP (plantillas, hooks y filtros)" },
  "CSS3 (design system com variáveis, Grid, Flexbox, animações)": { en: "CSS3 (design system with variables, Grid, Flexbox and animations)", es: "CSS3 (sistema de diseño con variables, Grid, Flexbox y animaciones)" },
  "JavaScript vanilla (IntersectionObserver, canvas de partículas, filtros client-side, steppers de quantidade, validação de formulário)": { en: "Vanilla JavaScript (IntersectionObserver, particle canvas, client-side filters, quantity steppers and form validation)", es: "JavaScript puro (IntersectionObserver, canvas de partículas, filtros en el navegador, controles de cantidad y validación de formularios)" },
  "BrasilAPI Banco Central (BCB)": { en: "BrasilAPI / Central Bank of Brazil (BCB)", es: "BrasilAPI / Banco Central de Brasil (BCB)" },
  "Tema Salient": { en: "Salient theme", es: "Tema Salient" },
  "leadlovers (automação de marketing)": { en: "leadlovers (marketing automation)", es: "leadlovers (automatización de marketing)" },
  "Webhook / Integração de dados": { en: "Webhook / data integration", es: "Webhook / integración de datos" },
  "Storefront (tema-filho sob medida)": { en: "Storefront (custom child theme)", es: "Storefront (tema hijo a medida)" },
  "Figma-free (design system próprio)": { en: "Figma-free (custom design system)", es: "Figma-free (sistema de diseño propio)" },
  "Tema próprio (classic, compatível com Elementor)": { en: "Custom classic theme compatible with Elementor", es: "Tema clásico propio compatible con Elementor" },
  "Plugin próprio (CPTs/meta/busca/schema)": { en: "Custom plugin (CPTs/metadata/search/schema)", es: "Plugin propio (CPT, metadatos, búsqueda y schema)" },
  "HTML5 + CSS3 (design system próprio, sem framework)": { en: "HTML5 + CSS3 (custom design system, no framework)", es: "HTML5 + CSS3 (sistema de diseño propio, sin framework)" },
  "Custom Post Types & Taxonomias": { en: "Custom post types and taxonomies", es: "Tipos de contenido y taxonomías personalizados" },
  "Rank Math-ready": { en: "Rank Math-ready", es: "Preparado para Rank Math" },
  "Export estático + deploy no Vercel/Netlify": { en: "Static export + deployment on Vercel/Netlify", es: "Exportación estática + publicación en Vercel/Netlify" },
  "Astra (tema-pai) + tema-filho próprio": { en: "Astra parent theme + custom child theme", es: "Tema padre Astra + tema hijo propio" },
  "CSS3 (custom properties, CSS Grid, responsivo mobile-first)": { en: "CSS3 (custom properties, CSS Grid, mobile-first layout)", es: "CSS3 (propiedades personalizadas, CSS Grid, diseño mobile-first)" },
  "JavaScript (vanilla, sem framework)": { en: "Vanilla JavaScript (no framework)", es: "JavaScript puro (sin framework)" },
  "Local (ambiente de desenvolvimento)": { en: "Local (development environment)", es: "Local (entorno de desarrollo)" },
};

export function vitrineTechnologyLabel(lang: Language, technology: string) {
  return lang === "pt" ? technology : technologyLabels[technology]?.[lang] ?? technology;
}

export function vitrineScreenshotLabel(lang: Language, label: string | undefined, index: number, device: string) {
  const copy = vitrineCopy[lang];
  const numbered = label?.match(/^(?:print|mobile)\s+(\d+)$/i);
  if (numbered) return `${copy.screenshot} ${numbered[1]}`;
  if (label) return lang === "pt" ? label : screenshotLabels[label]?.[lang] ?? label;
  if (device === "desktop" && index === 0) return copy.cover;
  return `${copy.screenshot} ${index + 1}`;
}
