"use client";

import { useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import { PLUGIN_LEVELS, PLUGIN_STAGES, type PluginEstimate } from "../lib/plugin-pricing";

const COPY = {
  pt: { level: "Tipo de plugin", hours: "Horas estimadas", difficulty: "Dificuldade", time: "Tempo estimado", estimate: "Estimativa", hourly: "por hora", levels: "Comparar níveis de complexidade", example: "Exemplo de planejamento · 8 horas", stage: "Etapa", total: "Total", hint: "Ajuste as horas conforme o escopo do plugin." },
  en: { level: "Plugin type", hours: "Estimated hours", difficulty: "Difficulty", time: "Estimated time", estimate: "Estimate", hourly: "per hour", levels: "Compare complexity levels", example: "Planning example · 8 hours", stage: "Stage", total: "Total", hint: "Adjust the hours to match the plugin scope." },
  es: { level: "Tipo de plugin", hours: "Horas estimadas", difficulty: "Dificultad", time: "Tiempo estimado", estimate: "Estimación", hourly: "por hora", levels: "Comparar niveles de complejidad", example: "Ejemplo de planificación · 8 horas", stage: "Etapa", total: "Total", hint: "Ajusta las horas según el alcance del plugin." },
};

export function PluginPricing({ rate, estimate, onChange, formatAmount }: {
  rate: number;
  estimate: PluginEstimate;
  onChange: (estimate: PluginEstimate) => void;
  formatAmount: (value: number) => string;
}) {
  const { lang } = useLanguage();
  const copy = COPY[lang];
  const [hoursInput, setHoursInput] = useState(String(estimate.hours));
  const level = PLUGIN_LEVELS.find(item => item.id === estimate.level) ?? PLUGIN_LEVELS[3];
  const time = (item: typeof PLUGIN_LEVELS[number]) => item.min + "–" + item.max + ("openEnded" in item ? "+" : "") + "h";

  return (
    <div className="plugin-pricing">
      <p className="plugin-pricing__rate">{formatAmount(rate)} {copy.hourly}</p>
      <label>
        {copy.level}
        <select value={estimate.level} onChange={(event) => {
          const next = PLUGIN_LEVELS.find(item => item.id === event.target.value);
          if (!next) return;
          setHoursInput(String(next.min));
          onChange({ level: next.id, hours: next.min });
        }}>
          {PLUGIN_LEVELS.map(item => <option key={item.id} value={item.id}>{item.title[lang]}</option>)}
        </select>
      </label>
      <p className="plugin-pricing__range">
        {copy.difficulty} {level.difficulty}/10 · {time(level)} · {formatAmount(level.min * rate)}–{formatAmount(level.max * rate)}{"openEnded" in level ? "+" : ""}
      </p>
      <label>
        {copy.hours}
        <input type="number" min="1" step="1" value={hoursInput} onChange={(event) => {
          setHoursInput(event.target.value);
          const hours = event.target.valueAsNumber;
          if (Number.isSafeInteger(hours) && hours >= 1 && Number.isSafeInteger(hours * rate)) onChange({ ...estimate, hours });
        }} onBlur={() => setHoursInput(String(estimate.hours))} />
      </label>
      <p className="plugin-pricing__hint">{copy.hint}</p>
      <p className="plugin-pricing__total" role="status">{estimate.hours}h × {formatAmount(rate)} = <strong>{formatAmount(estimate.hours * rate)}</strong></p>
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
