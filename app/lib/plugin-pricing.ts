import type { BudgetService } from "./site-data";
import type { Language } from "./translations";

export const PLUGIN_LEVELS = [
  {
    "id": "whatsapp",
    "difficulty": 1,
    "min": 1,
    "max": 2,
    "title": {
      "pt": "Botão personalizado de WhatsApp",
      "en": "Custom WhatsApp button",
      "es": "Botón personalizado de WhatsApp"
    },
    "description": {
      "pt": "Adiciona um botão de WhatsApp ao site com número, mensagem inicial e aparência personalizados. É indicado para facilitar o contato dos visitantes.",
      "en": "Adds a WhatsApp button with a custom number, opening message and appearance, making it easier for visitors to get in touch.",
      "es": "Agrega un botón de WhatsApp con número, mensaje inicial y apariencia personalizados para facilitar el contacto de los visitantes."
    }
  },
  {
    "id": "maintenance",
    "difficulty": 2,
    "min": 2,
    "max": 3,
    "title": {
      "pt": "Modo manutenção simples",
      "en": "Simple maintenance mode",
      "es": "Modo mantenimiento simple"
    },
    "description": {
      "pt": "Exibe uma página de manutenção para os visitantes enquanto o site recebe ajustes. É uma solução básica para avisar que o conteúdo está temporariamente indisponível.",
      "en": "Displays a maintenance page to visitors while the website is being updated, explaining that its content is temporarily unavailable.",
      "es": "Muestra una página de mantenimiento mientras se actualiza el sitio para avisar que el contenido está temporalmente indisponible."
    }
  },
  {
    "id": "exceptions",
    "difficulty": 4,
    "min": 4,
    "max": 6,
    "title": {
      "pt": "Manutenção com páginas liberadas",
      "en": "Maintenance with allowed pages",
      "es": "Mantenimiento con páginas permitidas"
    },
    "description": {
      "pt": "Permite manter o site em manutenção e liberar páginas específicas, como contato ou uma campanha. Exige regras para definir quais endereços continuam acessíveis.",
      "en": "Keeps the site in maintenance mode while allowing access to specific pages, such as contact or a campaign. Requires rules defining which URLs remain accessible.",
      "es": "Mantiene el sitio en mantenimiento y permite acceder a páginas específicas, como contacto o una campaña, mediante reglas de direcciones permitidas."
    }
  },
  {
    "id": "admin",
    "difficulty": 5,
    "min": 6,
    "max": 10,
    "title": {
      "pt": "Manutenção com painel administrativo",
      "en": "Maintenance with admin panel",
      "es": "Mantenimiento con panel administrativo"
    },
    "description": {
      "pt": "Inclui uma área de configurações no painel do WordPress para ativar ou desativar a manutenção, editar a mensagem e definir as páginas liberadas. Assim, o responsável pode alterar essas opções pelo próprio painel. A estimativa inclui a lógica de manutenção, a interface administrativa, as exceções e os testes de compatibilidade.",
      "en": "Includes a WordPress settings area for turning maintenance on or off, editing the message and choosing allowed pages. The site owner can manage these options in the dashboard. The estimate covers maintenance logic, the admin interface, exceptions and compatibility testing.",
      "es": "Incluye un área de configuración en WordPress para activar o desactivar el mantenimiento, editar el mensaje y elegir las páginas permitidas. El responsable puede gestionar estas opciones desde el panel. La estimación abarca lógica, interfaz administrativa, excepciones y pruebas de compatibilidad."
    }
  },
  {
    "id": "apis",
    "difficulty": 6,
    "min": 10,
    "max": 25,
    "title": {
      "pt": "Integração com APIs externas",
      "en": "External API integration",
      "es": "Integración con API externas"
    },
    "description": {
      "pt": "Conecta o WordPress a um serviço externo para enviar, consultar ou sincronizar dados. O trabalho varia conforme a documentação da API, a autenticação, as regras de sincronização e o tratamento de erros.",
      "en": "Connects WordPress to an external service to send, retrieve or synchronize data. The work depends on API documentation, authentication, synchronization rules and error handling.",
      "es": "Conecta WordPress con un servicio externo para enviar, consultar o sincronizar datos. El trabajo depende de la documentación de la API, la autenticación, las reglas y la gestión de errores."
    }
  },
  {
    "id": "points",
    "difficulty": 7,
    "min": 20,
    "max": 40,
    "title": {
      "pt": "Sistema de pontos e níveis",
      "en": "Points and levels system",
      "es": "Sistema de puntos y niveles"
    },
    "description": {
      "pt": "Cria regras para acumular pontos e avançar de nível conforme ações dos usuários. Pode envolver histórico de pontos, permissões e telas para acompanhar o progresso.",
      "en": "Creates rules for earning points and advancing through levels based on user actions. May involve points history, permissions and progress screens.",
      "es": "Crea reglas para acumular puntos y avanzar de nivel según las acciones de los usuarios. Puede incluir historial, permisos y pantallas de progreso."
    }
  },
  {
    "id": "students",
    "difficulty": 8,
    "min": 40,
    "max": 100,
    "title": {
      "pt": "Sistema de gestão de alunos",
      "en": "Student management system",
      "es": "Sistema de gestión de alumnos"
    },
    "description": {
      "pt": "Organiza cadastros e informações de alunos dentro do WordPress. Recursos como turmas, matrículas, acompanhamento e relatórios são definidos conforme o escopo e influenciam a estimativa.",
      "en": "Manages student records and information in WordPress. Features such as classes, enrollment, tracking and reports are defined by the scope and affect the estimate.",
      "es": "Organiza registros e información de alumnos en WordPress. Funciones como grupos, inscripciones, seguimiento e informes se definen según el alcance e influyen en la estimación."
    }
  },
  {
    "id": "payments",
    "difficulty": 9,
    "min": 60,
    "max": 150,
    "openEnded": true,
    "title": {
      "pt": "Plugin de pagamentos",
      "en": "Payment plugin",
      "es": "Plugin de pagos"
    },
    "description": {
      "pt": "Integra um provedor de pagamentos ao WordPress e trata o fluxo de cobrança, as confirmações e os estados das transações. A complexidade depende do provedor e de recursos como assinaturas ou reembolsos. A faixa pode ultrapassar 150 horas conforme o escopo.",
      "en": "Integrates a payment provider with WordPress and handles checkout, confirmations and transaction states. Complexity depends on the provider and features such as subscriptions or refunds. The scope may require more than 150 hours.",
      "es": "Integra un proveedor de pagos con WordPress y gestiona cobros, confirmaciones y estados de transacciones. La complejidad depende del proveedor y de funciones como suscripciones o reembolsos. El alcance puede superar las 150 horas."
    }
  }
] as const;

export const PLUGIN_STAGES = [
  { hours: 1, title: { pt: "Planejamento", en: "Planning", es: "Planificación" } },
  { hours: 2, title: { pt: "Desenvolvimento da lógica", en: "Logic development", es: "Desarrollo de la lógica" } },
  { hours: 2, title: { pt: "Painel administrativo", en: "Admin panel", es: "Panel administrativo" } },
  { hours: 1, title: { pt: "Sistema de exceções", en: "Exception handling", es: "Sistema de excepciones" } },
  { hours: 2, title: { pt: "Testes e compatibilidade", en: "Testing and compatibility", es: "Pruebas y compatibilidad" } },
] as const;

export type PluginEstimate = { level: string };
export const DEFAULT_PLUGIN_ESTIMATE: PluginEstimate = { level: "admin" };

export function pluginReferenceHours(level: typeof PLUGIN_LEVELS[number]) {
  return (level.min + level.max) / 2;
}

export function pricePluginService(service: BudgetService, estimate: PluginEstimate): BudgetService {
  if (!service.hourlyRate) return service;
  const level = PLUGIN_LEVELS.find(item => item.id === estimate.level) ?? PLUGIN_LEVELS[3];
  const hours = pluginReferenceHours(level);
  const titleFor = (lang: Language) => {
    const base = lang === "pt" ? service.title : service.i18n?.[lang]?.title ?? service.title;
    return base + " · " + level.title[lang] + " · " + hours + "h";
  };
  return {
    ...service,
    title: titleFor("pt"),
    price: service.hourlyRate * hours,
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
