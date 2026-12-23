import type { BudgetService } from "./site-data";
import type { Language } from "./translations";

export const PLUGIN_LEVELS = [
  { id: "whatsapp", difficulty: 1, min: 1, max: 2, title: { pt: "Botão personalizado de WhatsApp", en: "Custom WhatsApp button", es: "Botón personalizado de WhatsApp" } },
  { id: "maintenance", difficulty: 2, min: 2, max: 3, title: { pt: "Modo manutenção simples", en: "Simple maintenance mode", es: "Modo mantenimiento simple" } },
  { id: "exceptions", difficulty: 4, min: 4, max: 6, title: { pt: "Manutenção com páginas liberadas", en: "Maintenance with allowed pages", es: "Mantenimiento con páginas permitidas" } },
  { id: "admin", difficulty: 5, min: 6, max: 10, title: { pt: "Manutenção com painel administrativo", en: "Maintenance with admin panel", es: "Mantenimiento con panel administrativo" } },
  { id: "apis", difficulty: 6, min: 10, max: 25, title: { pt: "Integração com APIs externas", en: "External API integration", es: "Integración con API externas" } },
  { id: "points", difficulty: 7, min: 20, max: 40, title: { pt: "Sistema de pontos e níveis", en: "Points and levels system", es: "Sistema de puntos y niveles" } },
  { id: "students", difficulty: 8, min: 40, max: 100, title: { pt: "Sistema de gestão de alunos", en: "Student management system", es: "Sistema de gestión de alumnos" } },
  { id: "payments", difficulty: 9, min: 60, max: 150, openEnded: true, title: { pt: "Plugin de pagamentos", en: "Payment plugin", es: "Plugin de pagos" } },
] as const;

export const PLUGIN_STAGES = [
  { hours: 1, title: { pt: "Planejamento", en: "Planning", es: "Planificación" } },
  { hours: 2, title: { pt: "Desenvolvimento da lógica", en: "Logic development", es: "Desarrollo de la lógica" } },
  { hours: 2, title: { pt: "Painel administrativo", en: "Admin panel", es: "Panel administrativo" } },
  { hours: 1, title: { pt: "Sistema de exceções", en: "Exception handling", es: "Sistema de excepciones" } },
  { hours: 2, title: { pt: "Testes e compatibilidade", en: "Testing and compatibility", es: "Pruebas y compatibilidad" } },
] as const;

export type PluginEstimate = { level: string; hours: number };
export const DEFAULT_PLUGIN_ESTIMATE: PluginEstimate = { level: "admin", hours: 8 };

export function pricePluginService(service: BudgetService, estimate: PluginEstimate): BudgetService {
  if (!service.hourlyRate) return service;
  const level = PLUGIN_LEVELS.find(item => item.id === estimate.level) ?? PLUGIN_LEVELS[3];
  const titleFor = (lang: Language) => {
    const base = lang === "pt" ? service.title : service.i18n?.[lang]?.title ?? service.title;
    return base + " · " + level.title[lang] + " · " + estimate.hours + "h";
  };
  return {
    ...service,
    title: titleFor("pt"),
    price: service.hourlyRate * estimate.hours,
    billing: "once",
    allowQuantity: false,
    startingAt: false,
    i18n: {
      ...service.i18n,
      en: { ...service.i18n?.en, title: titleFor("en") },
      es: { ...service.i18n?.es, title: titleFor("es") },
    },
  };
}
