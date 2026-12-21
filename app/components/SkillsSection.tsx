"use client";

import { useLanguage } from "../lib/LanguageContext";
import type { Language } from "../lib/translations";

type LocalizedLabel = Record<Language, string>;
const SYMBOL_PATHS = {
  api: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
  ai: "M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2zm7 14v6m-3-3h6",
  webhook: "M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM5 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm14 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM10 8 6 15m8-7 4 7M8 18h8",
  prototype: "M3 5h18v14H3zM3 9h18m-15 3h5v4H6z",
  design: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  uml: "M8 3h8v6H8zM2 16h8v5H2zM14 16h8v5h-8zM12 9v4m-6 3v-3h12v3",
  mobile: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3 17h2",
  accessibility: "M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 8l8 2 8-2m-8 2v5m-4 7 4-7 4 7",
  seo: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 6 6M7 11l2-2 2 2 3-4",
  performance: "M4 19a10 10 0 1 1 16 0H4zm8-3 4-5M5 13h2m5-6v2m5 4h2",
} as const;

type Skill = { name: string | LocalizedLabel } & (
  { slug: string; symbol?: never } |
  { symbol: keyof typeof SYMBOL_PATHS; slug?: never }
);
type Group = { label: LocalizedLabel; skills: Skill[] };

const GROUPS: Group[] = [
  {
    label: { pt: "Linguagens e web", en: "Languages and web", es: "Lenguajes y web" },
    skills: [
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css3" },
      { name: "JavaScript", slug: "javascript" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Python", slug: "python" },
      { name: "Java", slug: "java" },
      { name: "PHP", slug: "php" },
    ],
  },
  {
    label: { pt: "Frameworks e plataformas", en: "Frameworks and platforms", es: "Frameworks y plataformas" },
    skills: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "WordPress", slug: "wordpress" },
      { name: "Astra", slug: "astra" },
      { name: "WooCommerce", slug: "woocommerce" },
      { name: "Elementor", slug: "elementor" },
    ],
  },
  {
    label: { pt: "Dados, automação e IA", en: "Data, automation and AI", es: "Datos, automatización e IA" },
    skills: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MySQL", slug: "mysql" },
      { name: "n8n", slug: "n8n" },
      { name: "APIs REST", symbol: "api" },
      { name: "Webhooks", symbol: "webhook" },
      { name: { pt: "Integração com IA", en: "AI integration", es: "Integración con IA" }, symbol: "ai" },
    ],
  },
  {
    label: { pt: "Ferramentas e publicação", en: "Tools and deployment", es: "Herramientas y despliegue" },
    skills: [
      { name: "Figma", slug: "figma" },
      { name: "Git", slug: "git" },
      { name: "Docker", slug: "docker" },
      { name: "Vercel", slug: "vercel" },
      { name: "Netlify", slug: "netlify" },
    ],
  },
  {
    label: { pt: "Metodologias e práticas", en: "Methods and practices", es: "Metodologías y prácticas" },
    skills: [
      { name: { pt: "Prototipagem", en: "Prototyping", es: "Prototipado" }, symbol: "prototype" },
      { name: "Design systems", symbol: "design" },
      { name: { pt: "Modelagem UML", en: "UML modeling", es: "Modelado UML" }, symbol: "uml" },
      { name: "Mobile-first", symbol: "mobile" },
      { name: { pt: "Acessibilidade (WCAG)", en: "Accessibility (WCAG)", es: "Accesibilidad (WCAG)" }, symbol: "accessibility" },
      { name: { pt: "SEO técnico", en: "Technical SEO", es: "SEO técnico" }, symbol: "seo" },
      { name: "Core Web Vitals", symbol: "performance" },
    ],
  },
];

const STR = {
  pt: {
    eyebrow: "Habilidades",
    title: "Tecnologias e metodologias",
    lead: "Ferramentas e práticas que uso para projetar, desenvolver e publicar sites e aplicações.",
  },
  en: {
    eyebrow: "Skills",
    title: "Technologies and methods",
    lead: "The tools and practices I use to design, build and deploy websites and applications.",
  },
  es: {
    eyebrow: "Habilidades",
    title: "Tecnologías y metodologías",
    lead: "Herramientas y prácticas que utilizo para diseñar, desarrollar y publicar sitios y aplicaciones.",
  },
} as const;

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.slug !== undefined) {
    return (
      <img
        className="skills__icon"
        src={`/icons/skills/${skill.slug}.svg`}
        alt=""
        loading="lazy"
        width={22}
        height={22}
      />
    );
  }

  return (
    <svg
      className="skills__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={SYMBOL_PATHS[skill.symbol]} />
    </svg>
  );
}

export function SkillsSection() {
  const { lang } = useLanguage();
  const t = STR[lang];

  return (
    <section className="section skills" id="habilidades">
      <div className="section__intro" data-animate>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2>{t.title}</h2>
        <p>{t.lead}</p>
      </div>
      <div className="skills__groups" data-animate>
        {GROUPS.map((g) => (
          <div key={g.label.pt} className="skills__group">
            <h3 className="skills__group-title">{g.label[lang]}</h3>
            <ul className="skills__grid">
              {g.skills.map((skill) => {
                const name = typeof skill.name === "string" ? skill.name : skill.name[lang];
                return (
                  <li key={name} className="skills__chip">
                    <SkillIcon skill={skill} />
                    <span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
