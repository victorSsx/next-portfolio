"use client";

import { ProjectsSection } from "../components/ProjectsSection";
import { VitrineReviews } from "../components/VitrineReviews";
import { useLanguage } from "../lib/LanguageContext";
import { vitrineCopy } from "../lib/vitrine-copy";

const LOGO = "/images/logo-victor-ai-transparent.png";

export default function VitrinePage() {
  const { lang, setLang } = useLanguage();
  const copy = vitrineCopy[lang];

  return (
    <main className="next-portfolio vitrine-page" lang={lang === "pt" ? "pt-BR" : lang}>
      <header className="vitrine-topbar">
        <div className="vitrine-brand">
          <img className="vitrine-brand__logo" src={LOGO} alt="" />
          <div className="vitrine-brand__id">
            <strong>Victor</strong>
            <span>{copy.profession}</span>
          </div>
        </div>
        <div className="vitrine-langs" role="group" aria-label={copy.language}>
          {(["pt", "en", "es"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              lang={l === "pt" ? "pt-BR" : l}
              aria-label={{ pt: "Português", en: "English", es: "Español" }[l]}
              className={`vitrine-langs__btn${lang === l ? " is-active" : ""}`}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <ProjectsSection showcase showFilter />
      <VitrineReviews />
    </main>
  );
}
