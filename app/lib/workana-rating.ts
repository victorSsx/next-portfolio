import type { Language } from "./translations";

type WorkanaReview = {
  id: string;
  client: string;
  title: Record<Language, string>;
  score: number;
  quote?: string;
};

const directHireTitle = {
  pt: "Contratação direta para Victor de Sousa Pires",
  en: "Direct hire for Victor de Sousa Pires",
  es: "Contratación directa de Victor de Sousa Pires",
};

// Public reviews supplied by Victor from his Workana profile, in their original order.
export const workanaReviews: readonly WorkanaReview[] = [
  {
    id: "revisao-site-wordpress",
    client: "Sidnei Lostado",
    title: {
      pt: "Revisão e otimização completa de site WordPress",
      en: "Full WordPress site review and optimization",
      es: "Revisión y optimización completa de un sitio WordPress",
    },
    score: 5,
    quote: "Vale a contratação. Ele já executou alguns projetos meus e todos muito bem sucedido",
  },
  {
    id: "contratacao-direta-2",
    client: "Sidnei Lostado",
    title: directHireTitle,
    score: 5,
    quote: "Victor é extremamente profissional, atende com atenção e muito organizado. Recomendo",
  },
  {
    id: "contratacao-direta-1",
    client: "Sidnei Lostado",
    title: directHireTitle,
    score: 5,
    quote: "O Victor foi uma das grandes surpresas na minha contratação aqui no Orc. Um profissional extremamente talentoso",
  },
  {
    id: "contratacao-direta",
    client: "Sidnei Lostado",
    title: directHireTitle,
    score: 5,
  },
  {
    id: "restauracao-blog-salient",
    client: "Sidnei Lostado",
    title: {
      pt: "Restauração e configuração de blog WordPress com tema Salient e integração com SharePoint",
      en: "WordPress blog restoration and setup with the Salient theme and SharePoint integration",
      es: "Restauración y configuración de un blog WordPress con el tema Salient e integración con SharePoint",
    },
    score: 5,
  },
  {
    id: "expansao-site-pessoal",
    client: "Pedro Alexandre da Silva",
    title: {
      pt: "Desenvolvimento e expansão de site pessoal em WordPress com conteúdo multimídia e educacional",
      en: "Development and expansion of a personal WordPress site with multimedia and educational content",
      es: "Desarrollo y ampliación de un sitio personal en WordPress con contenido multimedia y educativo",
    },
    score: 5,
  },
];

export const workanaRating = {
  score: workanaReviews.reduce((total, review) => total + review.score, 0) / workanaReviews.length,
  reviews: workanaReviews.length,
};

export function formatWorkanaScore(lang: Language, score = workanaRating.score) {
  return new Intl.NumberFormat(lang === "pt" ? "pt-BR" : lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(score);
}
