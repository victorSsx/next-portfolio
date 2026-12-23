"use client";

import { useId, useRef } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { PLUGIN_LEVELS, PLUGIN_STAGES, pluginReferenceHours, type PluginEstimate } from "../lib/plugin-pricing";

const COPY = {
  pt: { level: "Tipo de plugin", hours: "Horas estimadas", difficulty: "Dificuldade", time: "Tempo estimado", estimate: "Estimativa", hourly: "por hora", levels: "Comparar níveis de complexidade", example: "Exemplo de planejamento · 8 horas", stage: "Etapa", total: "Total", reference: "Estimativa de referência", info: "Sobre este tipo de plugin", close: "Fechar explicação", hint: "Referência calculada pela média da faixa de horas. O escopo final define a estimativa." },
  en: { level: "Plugin type", hours: "Estimated hours", difficulty: "Difficulty", time: "Estimated time", estimate: "Estimate", hourly: "per hour", levels: "Compare complexity levels", example: "Planning example · 8 hours", stage: "Stage", total: "Total", reference: "Reference estimate", info: "About this plugin type", close: "Close explanation", hint: "Reference calculated from the midpoint of the hour range. The final scope determines the estimate." },
  es: { level: "Tipo de plugin", hours: "Horas estimadas", difficulty: "Dificultad", time: "Tiempo estimado", estimate: "Estimación", hourly: "por hora", levels: "Comparar niveles de complejidad", example: "Ejemplo de planificación · 8 horas", stage: "Etapa", total: "Total", reference: "Estimación de referencia", info: "Sobre este tipo de plugin", close: "Cerrar explicación", hint: "Referencia calculada con el promedio del rango de horas. El alcance final determina la estimación." },
};

export function PluginPricing({ rate, estimate, onChange, formatAmount }: {
  rate: number;
  estimate: PluginEstimate;
  onChange: (estimate: PluginEstimate) => void;
  formatAmount: (value: number) => string;
}) {
  const { lang } = useLanguage();
  const copy = COPY[lang];
  const id = useId();
  const infoDialog = useRef<HTMLDialogElement>(null);
  const level = PLUGIN_LEVELS.find(item => item.id === estimate.level) ?? PLUGIN_LEVELS[3];
  const hours = pluginReferenceHours(level);
  const time = (item: typeof PLUGIN_LEVELS[number]) => item.min + "–" + item.max + ("openEnded" in item ? "+" : "") + "h";

  return (
    <div className="plugin-pricing">
      <p className="plugin-pricing__rate">{formatAmount(rate)} {copy.hourly}</p>
      <div className="plugin-pricing__selection">
        <div className="plugin-pricing__label">
          <label htmlFor={id + "-type"}>{copy.level}</label>
          <button
            className="plugin-pricing__info"
            type="button"
            aria-label={copy.info + " · " + level.title[lang]}
            aria-haspopup="dialog"
            aria-controls={id + "-info"}
            onClick={() => infoDialog.current?.showModal()}
          >
            <span aria-hidden="true">i</span>
          </button>
        </div>
        <select id={id + "-type"} value={estimate.level} onChange={(event) => onChange({ level: event.target.value })}>
          {PLUGIN_LEVELS.map(item => <option key={item.id} value={item.id}>{item.title[lang]}</option>)}
        </select>
      </div>
      <p className="plugin-pricing__range">
        {copy.difficulty} {level.difficulty}/10 · {copy.time}: {time(level)} · {formatAmount(level.min * rate)}–{formatAmount(level.max * rate)}{"openEnded" in level ? "+" : ""}
      </p>
      <p className="plugin-pricing__total" role="status">
        {copy.reference}: {hours}h × {formatAmount(rate)} = <strong>{formatAmount(hours * rate)}</strong>
      </p>
      <p className="plugin-pricing__hint">{copy.hint}</p>
      <dialog
        ref={infoDialog}
        id={id + "-info"}
        className="plugin-info"
        aria-labelledby={id + "-info-title"}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="plugin-info__content">
          <button className="plugin-info__close" type="button" aria-label={copy.close} onClick={() => infoDialog.current?.close()}>×</button>
          <h4 id={id + "-info-title"}>{level.title[lang]}</h4>
          <p>{level.description[lang]}</p>
          <p className="plugin-pricing__range">{copy.difficulty} {level.difficulty}/10 · {time(level)}</p>
        </div>
      </dialog>
      <details>
        <summary>{copy.levels}</summary>
        <div className="plugin-pricing__table">
          <table>
            <thead><tr><th scope="col">{copy.level}</th><th scope="col">{copy.difficulty}</th><th scope="col">{copy.time}</th><th scope="col">{copy.estimate}</th></tr></thead>
            <tbody>
              {PLUGIN_LEVELS.map(item => <tr key={item.id}><th scope="row">{item.title[lang]}</th><td>{item.difficulty}/10</td><td>{time(item)}</td><td>{formatAmount(item.min * rate)}–{formatAmount(item.max * rate)}{"openEnded" in item ? "+" : ""}</td></tr>)}
            </tbody>
          </table>
        </div>
      </details>
      <details>
        <summary>{copy.example}</summary>
        <div className="plugin-pricing__table">
          <table>
            <thead><tr><th scope="col">{copy.stage}</th><th scope="col">{copy.hours}</th><th scope="col">{copy.estimate}</th></tr></thead>
            <tbody>{PLUGIN_STAGES.map((stage, index) => <tr key={index}><th scope="row">{stage.title[lang]}</th><td>{stage.hours}h</td><td>{formatAmount(stage.hours * rate)}</td></tr>)}</tbody>
            <tfoot><tr><th scope="row">{copy.total}</th><td>8h</td><td>{formatAmount(8 * rate)}</td></tr></tfoot>
          </table>
        </div>
      </details>
    </div>
  );
}
