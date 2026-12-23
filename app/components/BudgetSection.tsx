"use client";

import { useEffect, useMemo, useState } from "react";
import { siteData, localizeContent, type BudgetService, type CategoryId } from "../lib/site-data";
import { useLanguage } from "../lib/LanguageContext";
import { translations, type Language } from "../lib/translations";

import { DEFAULT_PLUGIN_ESTIMATE, pricePluginService } from "../lib/plugin-pricing";
import { PluginPricing } from "./PluginPricing";

type BudgetChannel = "workana" | "upwork" | "direto";
type SendStatus = "idle" | "sending" | "sent" | "error";
type Currency = "BRL" | "USD";
type HostingOption = "have" | "help" | "acquire-client" | "acquire-victor";

const WHATSAPP_URL = "https://wa.me/5521975990988";

// Update this value when the exchange rate changes significantly
const USD_TO_BRL = 5.5;

// Domínio e hospedagem (valores em BRL — ajuste conforme seus preços)
const HOSTING_HELP_LABOR = 80; // configurar algo que o cliente já tem
const HOSTING_SETUP_LABOR = 120; // adquirir + configurar do zero
const HOSTING_RESOURCE_ANNUAL = 290; // repasse anual estimado (domínio + hospedagem)

const services: BudgetService[] = siteData.services;

async function detectCountry(): Promise<"BR" | "other"> {
  try {
    const res = await fetch("https://ipapi.co/json/", {
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return "BR";
    const data: { country_code?: string } = await res.json();
    return data.country_code === "BR" ? "BR" : "other";
  } catch {
    return "BR";
  }
}

function formatAmount(brlValue: number, currency: Currency): string {
  if (currency === "USD") {
    return Math.ceil(brlValue / USD_TO_BRL).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  }
  return brlValue.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function formatServicePrice(service: BudgetService, currency: Currency, qty = 1): string {
  const value = service.price * qty;
  const formatted = formatAmount(value, currency);
  const suffix = service.billing === "monthly" ? (currency === "USD" ? "/mo" : "/mês") : "";
  const prefix = service.startingAt ? (currency === "USD" ? "From " : "A partir de ") : "";
  return `${prefix}${formatted}${suffix}`;
}

function buildBudgetMessage(
  msgLang: Language,
  currency: Currency,
  selectedItems: { service: BudgetService; quantity: number }[],
  onceTotal: number,
  monthlyTotal: number,
  hostingNote: string
): string {
  const hasSelected = selectedItems.length > 0;

  const perMonth = msgLang === "en" ? "/mo" : msgLang === "es" ? "/mes" : "/mês";
  const fromInline = msgLang === "en" ? "from " : msgLang === "es" ? "desde " : "a partir de ";

  const serviceLines = selectedItems
    .map(({ service, quantity }) => {
      const unitLabel = service.unitLabel || (msgLang === "en" ? "units" : "unidades");
      const qty = service.allowQuantity
        ? `${quantity} ${unitLabel}`
        : msgLang === "en" ? "1 service" : msgLang === "es" ? "1 servicio" : "1 serviço";
      const price = service.startingAt
        ? `${fromInline}${formatAmount(service.price * quantity, currency)}${service.billing === "monthly" ? perMonth : ""}`
        : `${formatAmount(service.price * quantity, currency)}${service.billing === "monthly" ? perMonth : ""}`;
      return `- ${service.title} (${qty}): ${price}`;
    })
    .join("\n");

  if (msgLang === "en") {
    if (!hasSelected) {
      return [
        "Hi Victor! I'd like to request a quote for my project.",
        "",
        "I haven't selected a specific service yet, but I'd like to explain what I need and get your recommendation.",
        "",
        "Could you please help me define the best scope and next steps?",
        "Thank you!",
      ].join("\n");
    }
    return [
      "Hi Victor! I'd like to request a quote for my project.",
      "",
      "I'm interested in the following services:",
      serviceLines,
      hostingNote || "",
      "",
      `Estimated one-time investment: ${formatAmount(onceTotal, "USD")}`,
      monthlyTotal ? `Estimated monthly investment: ${formatAmount(monthlyTotal, "USD")}/mo` : "",
      "",
      "Could you please review the scope and confirm the next steps?",
      "Thank you!",
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (msgLang === "es") {
    if (!hasSelected) {
      return [
        "¡Hola, Victor! Me gustaría solicitar un presupuesto para mi proyecto.",
        "",
        "Todavía no definí exactamente qué servicios voy a necesitar, pero me gustaría explicar mi idea y recibir tu recomendación.",
        "",
        "¿Puedes ayudarme a definir el mejor alcance y los próximos pasos?",
        "¡Gracias!",
      ].join("\n");
    }
    return [
      "¡Hola, Victor! Me gustaría solicitar un presupuesto para mi proyecto.",
      "",
      "Estoy interesado en los siguientes servicios:",
      serviceLines,
      hostingNote || "",
      "",
      `Inversión única estimada: ${formatAmount(onceTotal, currency)}`,
      monthlyTotal ? `Inversión mensual estimada: ${formatAmount(monthlyTotal, currency)}/mes` : "",
      "",
      "¿Puedes revisar el alcance y orientarme sobre los próximos pasos?",
      "¡Gracias!",
    ]
      .filter(Boolean)
      .join("\n");
  }

  // Portuguese (pt)
  if (!hasSelected) {
    return [
      "Olá, Victor! Gostaria de solicitar um orçamento para meu projeto.",
      "",
      "Ainda não defini exatamente quais serviços vou precisar, mas gostaria de explicar minha ideia e receber sua recomendação.",
      "",
      "Pode me ajudar a definir o melhor escopo e os próximos passos?",
      "Obrigado!",
    ].join("\n");
  }
  return [
    "Olá, Victor! Gostaria de solicitar um orçamento para meu projeto.",
    "",
    "Tenho interesse nos seguintes serviços:",
    serviceLines,
    hostingNote || "",
    "",
    `Investimento único estimado: ${formatAmount(onceTotal, "BRL")}`,
    monthlyTotal ? `Investimento mensal estimado: ${formatAmount(monthlyTotal, "BRL")}/mês` : "",
    "",
    "Pode revisar o escopo e me orientar sobre os próximos passos?",
    "Obrigado!",
  ]
    .filter(Boolean)
    .join("\n");
}

export function BudgetSection({ showcase = false, estimateOnly = false }: {
  showcase?: boolean;
  estimateOnly?: boolean;
} = {}) {
  const { t, lang } = useLanguage();
  const [budgetChannel] = useState<BudgetChannel>(showcase ? "workana" : "direto");
  const [detectedCurrency, setDetectedCurrency] = useState<Currency | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("todos");
  const [copyStatus, setCopyStatus] = useState("");
  const [sendStatus, setSendStatus] = useState<SendStatus>("idle");
  const [selectedServices, setSelectedServices] = useState<Record<string, number>>({});
  const [pluginEstimate, setPluginEstimate] = useState(DEFAULT_PLUGIN_ESTIMATE);
  const pricedServices = useMemo(() => services.map(service => pricePluginService(service, pluginEstimate)), [pluginEstimate]);
  const [hostingOption, setHostingOption] = useState<HostingOption>("have");

  const categories = useMemo(
    () => [
      { id: "todos", label: t.budget.allCategory },
      ...siteData.serviceCategories.map((c) => localizeContent(c, lang)),
    ],
    [t, lang]
  );

  const serviceCategoryLabels = useMemo(
    () =>
      siteData.serviceCategories.reduce<Record<string, string>>((acc, c) => {
        acc[c.id] = localizeContent(c, lang).label;
        return acc;
      }, {}),
    [lang]
  );

  const currency: Currency = useMemo(() => {
    if (budgetChannel === "upwork") return "USD";
    if (budgetChannel === "direto") return detectedCurrency ?? "BRL";
    return "BRL";
  }, [budgetChannel, detectedCurrency]);

  // Message language: Workana → always PT, Upwork → always EN, direto → follows UI lang
  const messageLang: Language = useMemo(() => {
    if (showcase) return lang; // vitrine: segue o idioma da interface
    if (budgetChannel === "workana") return "pt";
    if (budgetChannel === "upwork") return "en";
    return lang;
  }, [budgetChannel, lang, showcase]);

  // Portfólio principal: contratação direta — detecta a moeda (BRL/USD) na carga.
  // A vitrine (showcase) mantém o comportamento de plataforma, sem detecção.
  useEffect(() => {
    if (showcase) return;
    let active = true;
    detectCountry().then((country) => {
      if (active) setDetectedCurrency(country === "BR" ? "BRL" : "USD");
    });
    return () => {
      active = false;
    };
  }, [showcase]);

  const filteredServices = useMemo(() => {
    const base = activeCategory === "todos" ? services : services.filter((s) => s.category === activeCategory);
    return base.map((s) => localizeContent(s, lang));
  }, [activeCategory, lang]);

  const selectedItems = useMemo(
    () =>
      pricedServices
        .filter((s) => selectedServices[s.id])
        .map((s) => ({ service: s, quantity: selectedServices[s.id] })),
    [selectedServices, pricedServices]
  );

  const onceSubtotal = selectedItems.reduce((total, { service, quantity }) => {
    return service.billing === "monthly" ? total : total + service.price * quantity;
  }, 0);

  const monthlyTotal = selectedItems.reduce((total, { service, quantity }) => {
    return service.billing === "once" ? total : total + service.price * quantity;
  }, 0);

  // Domínio e hospedagem: mão de obra grátis quando há criação de site/loja.
  const hasCreation = selectedItems.some(
    ({ service }) => service.category === "sites" || service.category === "ecommerce"
  );
  const hostingLaborBase =
    hostingOption === "help"
      ? HOSTING_HELP_LABOR
      : hostingOption === "acquire-client" || hostingOption === "acquire-victor"
        ? HOSTING_SETUP_LABOR
        : 0;
  const hostingLabor = hasCreation ? 0 : hostingLaborBase;
  const hostingAnnual = hostingOption === "acquire-victor" ? HOSTING_RESOURCE_ANNUAL : 0;

  const onceTotal = onceSubtotal + hostingLabor;

  // Linha(s) de hospedagem para a mensagem, no idioma da mensagem.
  const hostingNote = useMemo(() => {
    if (hostingOption === "have") return "";
    const h = translations[messageLang].budget.hosting;
    const labor = hostingLabor > 0 ? formatAmount(hostingLabor, currency) : h.included;
    let note = `- ${h.configLabel}: ${labor}`;
    if (hostingAnnual > 0) {
      note += `\n- ${h.annualLabel}: ~${formatAmount(hostingAnnual, currency)}${h.perYear}`;
    }
    return note;
  }, [hostingOption, hostingLabor, hostingAnnual, messageLang, currency]);

  const budgetMessage = useMemo(
    () =>
      buildBudgetMessage(
        messageLang,
        currency,
        // títulos no idioma da mensagem (workana=pt, upwork=en, indicação=idioma do site)
        selectedItems.map(({ service, quantity }) => ({ service: localizeContent(service, messageLang), quantity })),
        onceTotal,
        monthlyTotal,
        hostingNote
      ),
    [messageLang, currency, selectedItems, onceTotal, monthlyTotal, hostingNote]
  );

  // Links de pagamento: só para indicação direta, filtrados pela moeda detectada.
  const paymentLinks = useMemo(() => {
    if (budgetChannel !== "direto") return [];
    const region = currency === "BRL" ? "br" : "intl";
    return (siteData.paymentLinks ?? []).filter((p) => p.region === region || p.region === "all");
  }, [budgetChannel, currency]);

  function addService(id: string) {
    setSelectedServices((current) => {
      const service = services.find((s) => s.id === id);
      return { ...current, [id]: service?.allowQuantity ? (current[id] || 0) + 1 : 1 };
    });
  }

  function decreaseService(id: string) {
    setSelectedServices((current) => {
      const next = { ...current };
      const qty = (current[id] || 0) - 1;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  function removeService(id: string) {
    setSelectedServices((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  async function prepareBudgetMessage() {
    setSendStatus("sending");
    setCopyStatus("");
    let copied = false;
    try {
      await navigator.clipboard.writeText(budgetMessage);
      setCopyStatus(t.budget.copyClipboard);
      copied = true;
    } catch {
      setCopyStatus(t.budget.couldNotCopyShort);
    }
    if (!copied && budgetChannel !== "direto") {
      setSendStatus("error");
      return;
    }
    if (budgetChannel === "direto") {
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(budgetMessage)}`, "_blank", "noopener,noreferrer");
    }
    setSendStatus("sent");
  }

  const serviceBrowser = (
    <div className="budget-layout">
      <div className="service-browser">
        <div className="category-tabs" aria-label="Categorias de serviços">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category.id}
              className={activeCategory === category.id ? "is-active" : ""}
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="service-grid">
          {filteredServices.map((service, i) => (
            <article
              className="service-card"
              key={service.id}
              data-animate
              style={{ "--animate-delay": `${i * 55}ms` } as React.CSSProperties}
            >
              <div>
                <p>{serviceCategoryLabels[service.category] || service.category}</p>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                {service.details ? (
                  <ul className="service-card__details">
                    {service.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
                {service.hourlyRate && (
                  <PluginPricing
                    rate={service.hourlyRate}
                    estimate={pluginEstimate}
                    onChange={setPluginEstimate}
                    formatAmount={(value) => formatAmount(value, currency)}
                  />
                )}
              </div>
              <div className="service-card__footer">
                <strong>{formatServicePrice(pricePluginService(service, pluginEstimate), currency)}</strong>
                <button
                  className={selectedServices[service.id] && !service.allowQuantity ? "is-selected" : ""}
                  disabled={Boolean(selectedServices[service.id] && !service.allowQuantity)}
                  type="button"
                  onClick={() => addService(service.id)}
                >
                  {selectedServices[service.id] && !service.allowQuantity
                    ? t.budget.selected
                    : service.allowQuantity && selectedServices[service.id]
                      ? `${t.budget.addMore} (${selectedServices[service.id]})`
                      : `+ ${t.budget.add}`}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside
        className="budget-panel"
        aria-label={t.budget.panelAriaLabel}
        data-animate
        style={{ "--animate-delay": "150ms" } as React.CSSProperties}
      >
        <div className="budget-panel__header">
          <p className="eyebrow">{t.budget.summary}</p>
          <h3>{t.budget.currentQuote}</h3>
        </div>

        <div className="selected-list">
          {selectedItems.length ? (
            selectedItems.map(({ service, quantity }) => (
              <div className="selected-item" key={service.id}>
                <div>
                  <strong>{localizeContent(service, lang).title}</strong>
                  <span>
                    {service.allowQuantity
                      ? `${quantity} ${localizeContent(service, lang).unitLabel || t.budget.units} × ${formatAmount(service.price, currency)}`
                      : formatServicePrice(service, currency)}
                    {service.allowQuantity && service.billing === "monthly" ? t.budget.perMonth : ""}
                  </span>
                </div>
                <div className="selected-item__actions">
                  {service.allowQuantity ? (
                    <>
                      <button
                        type="button"
                        onClick={() => decreaseService(service.id)}
                        aria-label={`${t.budget.decrease} ${service.title}`}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => addService(service.id)}
                        aria-label={`${t.budget.add} ${service.title}`}
                      >
                        +
                      </button>
                    </>
                  ) : null}
                  <button
                    className="selected-item__remove"
                    type="button"
                    onClick={() => removeService(service.id)}
                  >
                    {t.budget.remove}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="selected-list__empty">{t.budget.noService}</p>
          )}
        </div>

        <div className="budget-hosting">
          <p className="budget-hosting__title">{t.budget.hosting.title}</p>
          <p className="budget-hosting__hint">{t.budget.hosting.hint}</p>
          {(
            [
              ["have", t.budget.hosting.have],
              ["help", t.budget.hosting.help],
              ["acquire-client", t.budget.hosting.acquireClient],
              ["acquire-victor", t.budget.hosting.acquireVictor],
            ] as [HostingOption, string][]
          ).map(([val, label]) => (
            <label key={val} className={`budget-hosting__opt${hostingOption === val ? " is-active" : ""}`}>
              <input
                type="radio"
                name="hosting"
                checked={hostingOption === val}
                onChange={() => setHostingOption(val)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>

        <div className="totals">
          {hostingOption !== "have" && (
            <div className="totals__note">
              <span>{t.budget.hosting.configLabel}</span>
              <strong>
                {hostingLabor > 0 ? formatAmount(hostingLabor, currency) : t.budget.hosting.included}
              </strong>
            </div>
          )}
          {hostingAnnual > 0 && (
            <div className="totals__note">
              <span>{t.budget.hosting.annualLabel}</span>
              <strong>
                ~{formatAmount(hostingAnnual, currency)}
                {t.budget.hosting.perYear}
              </strong>
            </div>
          )}
          <div>
            <span>{t.budget.onceTotal}</span>
            <strong>{formatAmount(onceTotal, currency)}</strong>
          </div>
          <div>
            <span>{t.budget.monthly}</span>
            <strong>
              {formatAmount(monthlyTotal, currency)}
              {monthlyTotal > 0 ? t.budget.perMonth : ""}
            </strong>
          </div>
        </div>

        {!estimateOnly && (
          <>
            <div className="budget-message">
              <label htmlFor="budget-message">{t.budget.generatedMessage}</label>
              <textarea id="budget-message" readOnly value={budgetMessage} />
            </div>

            {copyStatus ? <p className="budget-status">{copyStatus}</p> : null}

            <button
              className="button button--primary budget-panel__cta"
              disabled={sendStatus === "sending"}
              onClick={prepareBudgetMessage}
              type="button"
            >
              {sendStatus === "sending"
                ? t.budget.preparing
                : showcase
                  ? t.budget.copyQuote
                  : budgetChannel === "direto"
                    ? t.budget.copyAndWhatsApp
                    : t.budget.copyMessage}
              <span aria-hidden="true">-&gt;</span>
            </button>

            {sendStatus === "sent" ? (
              <p className="budget-status">
                {showcase
                  ? t.budget.copiedQuote
                  : budgetChannel === "direto"
                    ? t.budget.copiedWhatsApp
                    : t.budget.copiedMessage}
              </p>
            ) : null}
            {sendStatus === "error" ? (
              <p className="budget-status budget-status--warning">{t.budget.couldNotCopy}</p>
            ) : null}

            {budgetChannel === "direto" && (
              <p className="budget-paymethods">
                {currency === "BRL" ? t.budget.payment.methodsBr : t.budget.payment.methodsIntl}
              </p>
            )}

            {paymentLinks.length > 0 && (
              <div className="budget-payment">
                <p className="budget-payment__title">{t.budget.payment.title}</p>
                <p className="budget-payment__hint">{t.budget.payment.hint}</p>
                <div className="budget-payment__links">
                  {paymentLinks.map((p) => (
                    <a
                      key={p.id}
                      className="budget-payment__btn"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="budget-payment__btn-label">{p.label}</span>
                      {p.note ? <span className="budget-payment__btn-note">{p.note}</span> : null}
                    </a>
                  ))}
                </div>
                <p className="budget-payment__secure">{t.budget.payment.secure}</p>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );

  if (estimateOnly) {
    return (
      <section className="section budget budget--optional" id="orcamento">
        <details className="budget-disclosure">
          <summary>{t.budget.consultPrices}</summary>
          {serviceBrowser}
        </details>
      </section>
    );
  }

  return (
    <section className="section budget" id="orcamento">
      <div className="section__intro section__intro--budget" data-animate>
        <h2>{t.budget.title}</h2>
        <p>{t.budget.lead}</p>
      </div>
      {serviceBrowser}
    </section>
  );
}
