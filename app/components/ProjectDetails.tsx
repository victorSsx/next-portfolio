"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../lib/LanguageContext";
import type { Project } from "../lib/site-data";
import { vitrineTechnologyLabel } from "../lib/vitrine-copy";

const DEVICES = {
  desktop: 1440,
  tablet: 768,
  mobile: 390,
} as const;

type Device = keyof typeof DEVICES;

const COPY = {
  pt: {
    overview: "Visão geral",
    preview: "Prévia ao vivo",
    load: "Carregar prévia",
    hide: "Ocultar prévia",
    expand: "Expandir",
    shrink: "Reduzir",
    device: "Tamanho da tela",
    externalPreview: "Este projeto está disponível na versão ao vivo.",
    fallback: "Se a prévia não carregar, abra o site em outra aba.",
  },
  en: {
    overview: "Overview",
    preview: "Live preview",
    load: "Load preview",
    hide: "Hide preview",
    expand: "Expand",
    shrink: "Collapse",
    device: "Viewport size",
    externalPreview: "This project is available on the live site.",
    fallback: "If the preview does not load, open the site in a new tab.",
  },
  es: {
    overview: "Descripción general",
    preview: "Vista en vivo",
    load: "Cargar vista previa",
    hide: "Ocultar vista previa",
    expand: "Ampliar",
    shrink: "Reducir",
    device: "Tamaño de pantalla",
    externalPreview: "Este proyecto está disponible en el sitio en vivo.",
    fallback: "Si la vista previa no carga, abre el sitio en otra pestaña.",
  },
};

function getLiveUrl(link?: string) {
  try {
    const url = new URL(link ?? "");
    if (url.protocol === "https:" || url.protocol === "http:") return url;
  } catch {
    return undefined;
  }
}

function ProjectBrowser({ url, title }: { url: URL; title: string }) {
  const { t, lang } = useLanguage();
  const copy = COPY[lang];
  const [loaded, setLoaded] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [device, setDevice] = useState<Device>("desktop");
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setStageSize({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [loaded]);

  const width = DEVICES[device];
  const scale = stageSize.width ? Math.min(1, stageSize.width / width) : 1;

  return (
    <section className={expanded ? "project-browser project-browser--expanded" : "project-browser"}>
      <div className="project-browser__heading">
        <h3>{copy.preview}</h3>
        <button
          type="button"
          aria-expanded={loaded}
          onClick={() => {
            if (loaded) setExpanded(false);
            setLoaded(!loaded);
          }}
        >
          {loaded ? copy.hide : copy.load}
        </button>
      </div>
      {loaded && (
        <>
          <div className="project-browser__toolbar">
            <a href={url.href} target="_blank" rel="noopener noreferrer" title={url.hostname}>
              {url.hostname} ↗
            </a>
            <div className="project-browser__devices" role="group" aria-label={copy.device}>
              {(Object.keys(DEVICES) as Device[]).map((mode) => (
                <button key={mode} type="button" aria-pressed={device === mode} onClick={() => setDevice(mode)}>
                  {t.projects.modal[mode]}
                </button>
              ))}
            </div>
            <button type="button" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? copy.shrink : copy.expand}
            </button>
          </div>
          <div className="project-browser__stage" ref={stage}>
            <div className="project-browser__viewport" style={{ width: width * scale }}>
              <iframe
                src={url.href}
                title={copy.preview + " · " + title}
                sandbox="allow-scripts allow-forms"
                referrerPolicy="no-referrer"
                style={{ width, height: stageSize.height / scale, transform: "scale(" + scale + ")" }}
              />
            </div>
          </div>
          <p className="project-browser__hint">{copy.fallback}</p>
        </>
      )}
    </section>
  );
}

export function ProjectDetails({ project, showcase }: { project: Project; showcase?: boolean }) {
  const { t, lang } = useLanguage();
  const copy = COPY[lang];
  const url = getLiveUrl(project.link);
  const canEmbed = url?.protocol === "https:" && project.embedPreview !== false;

  return (
    <>
      <img className="project-modal__cover" src={project.mainImage.src} alt={project.mainImage.alt} />

      <div className="project-readme">
        <header className="project-readme__header">
          <p className="eyebrow">{project.category}</p>
          <h2 id="project-modal-title">{project.title}</h2>
          <div className="project-readme__meta">
            {project.status && <span>{project.status}</span>}
            {url && (
              <a className="project-modal__live-btn" href={url.href} target="_blank" rel="noopener noreferrer">
                {t.projects.viewLive} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>

        {url && (canEmbed
          ? <ProjectBrowser url={url} title={project.title} />
          : <p className="project-browser__external">{copy.externalPreview}</p>)}

        <article className="project-readme__article">
          <div className="project-readme__file">README.md</div>
          <div className="project-readme__body">
            <section>
              <h3>{copy.overview}</h3>
              <p>{project.summary}</p>
            </section>
            {project.workDone.length > 0 && (
              <section>
                <h3>{t.projects.modal.workDone}</h3>
                <ul className="project-readme__work">
                  {project.workDone.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
              </section>
            )}
            {project.stack.length > 0 && (
              <section>
                <h3>{t.projects.modal.technologies}</h3>
                <ul className="project-modal__tags">
                  {project.stack.map((item, index) => (
                    <li key={index}>{showcase ? vitrineTechnologyLabel(lang, item) : item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </article>
      </div>
    </>
  );
}
