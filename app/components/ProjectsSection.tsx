"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { siteData, localizeContent, type Project } from "../lib/site-data";
import { useLanguage } from "../lib/LanguageContext";
import { ProjectDetails } from "./ProjectDetails";
import { vitrineCopy } from "../lib/vitrine-copy";

const projects = siteData.projects;

const TECHNOLOGIES = [
  { label: "Astra", matches: /^(?:tema )?astra\b/i },
  { label: "Elementor", matches: /^elementor(?: pro)?$/i },
  { label: "Hello Elementor", matches: /^(?:tema )?hello elementor\b/i },
  { label: "JavaScript", matches: /^javascript\b/i },
  { label: "Next.js", matches: /^next\.js\b/i },
  { label: "PHP", matches: /^php\b/i },
  { label: "React", matches: /^react(?:\.js)?$/i },
  { label: "Spectra", matches: /^(?:gutenberg\/)?spectra\b/i },
  { label: "WebGL", matches: /^webgl\b/i },
  { label: "WooCommerce", matches: /^woocommerce\b/i },
  { label: "WordPress", matches: /^wordpress\b/i },
  { label: "WPBakery", matches: /^wpbakery\b/i },
];

const technologyOptions = TECHNOLOGIES.filter(({ matches }) =>
  projects.some((project) => project.stack.some((entry) => matches.test(entry.trim())))
);

const FILTER_COPY = {
  pt: {
    search: "Buscar projetos",
    placeholder: "Nome ou tecnologia",
    technology: "Tecnologia",
    anyTechnology: "Todas as tecnologias",
    clear: "Limpar filtros",
    empty: "Nenhum projeto combina com esses filtros.",
    results: (shown: number, total: number) => shown < total ? `${shown} de ${total} projetos` : shown === 1 ? "1 projeto" : `${shown} projetos`,
  },
  en: {
    search: "Search projects",
    placeholder: "Name or technology",
    technology: "Technology",
    anyTechnology: "All technologies",
    clear: "Clear filters",
    empty: "No projects match these filters.",
    results: (shown: number, total: number) => shown < total ? `${shown} of ${total} projects` : shown === 1 ? "1 project" : `${shown} projects`,
  },
  es: {
    search: "Buscar proyectos",
    placeholder: "Nombre o tecnología",
    technology: "Tecnología",
    anyTechnology: "Todas las tecnologías",
    clear: "Limpiar filtros",
    empty: "Ningún proyecto coincide con estos filtros.",
    results: (shown: number, total: number) => shown < total ? `${shown} de ${total} proyectos` : shown === 1 ? "1 proyecto" : `${shown} proyectos`,
  },
};

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

// ── Animated counter stat ────────────────────────────────────────────────────

function CounterStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        let startTs: number | null = null;
        const duration = 1500;
        const tick = (ts: number) => {
          if (!startTs) startTs = ts;
          const progress = Math.min((ts - startTs) / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="projects-stat">
      <span className="projects-stat__num">
        {count}
        <span className="projects-stat__suffix">{suffix}</span>
      </span>
      <span className="projects-stat__label">{label}</span>
    </div>
  );
}

// ── Word-by-word reveal heading ───────────────────────────────────────────────

function WordRevealTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <h2
      ref={ref}
      className={`projects-heading${revealed ? " is-revealed" : ""}`}
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <span key={i} className="word-clip" aria-hidden="true">
          <span className="word" style={{ "--word-i": i } as React.CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </h2>
  );
}

function ProjectDialog({ children, className, labelledBy, dialogRef, onDismiss }: {
  children: ReactNode;
  className: string;
  labelledBy?: string;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onDismiss: () => void;
}) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>("[data-dialog-initial-focus]")?.focus({ preventScroll: true });
    }
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      className={className}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}

type ProjectsSectionProps = {
  limit?: number;
  showAllLink?: boolean;
  showFilter?: boolean;
  carousel?: boolean;
  showcase?: boolean;
};

export function ProjectsSection({ limit, showAllLink, showFilter, carousel, showcase }: ProjectsSectionProps = {}) {
  const { t, lang } = useLanguage();
  const copy = vitrineCopy[lang];
  const tagLabels: Record<string, string> = copy.tags;
  const filterCopy = FILTER_COPY[lang];
  // Newest first, so recently added projects surface automatically (localized to the UI language)
  const orderedProjects = useMemo(() => [...projects].reverse().map((p) => localizeContent(p, lang)), [lang]);

  // Unique filter tags across all projects (stable order by first appearance)
  const allTags = useMemo(() => {
    const tags: string[] = [];
    projects.forEach((p) => (p.tags ?? []).forEach((tag) => {
      if (tag && !tags.includes(tag)) tags.push(tag);
    }));
    return tags;
  }, []);

  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeTechnology, setActiveTechnology] = useState("");
  const [search, setSearch] = useState("");
  const hasFilters = Boolean(activeTag || activeTechnology || search.trim());

  const filteredProjects = useMemo(() => {
    const terms = normalizeSearch(search).trim().split(/\s+/).filter(Boolean);
    const technology = technologyOptions.find(({ label }) => label === activeTechnology);
    return orderedProjects.filter((project) => {
      if (activeTag && !project.tags?.includes(activeTag)) return false;
      if (technology && !project.stack.some((entry) => technology.matches.test(entry.trim()))) return false;

      const searchable = normalizeSearch([project.title, project.category, ...project.stack].join(" "));
      return terms.every((term) => searchable.includes(term));
    });
  }, [orderedProjects, activeTag, activeTechnology, search]);

  const displayedProjects = typeof limit === "number" && !hasFilters
    ? filteredProjects.slice(0, limit)
    : filteredProjects;

  const hasMore = !carousel && !showcase && Boolean(showAllLink) && displayedProjects.length < filteredProjects.length;

  const clearFilters = () => {
    setActiveTag(null);
    setActiveTechnology("");
    setSearch("");
  };
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = orderedProjects.find((project) => project.id === activeProjectId);
  const detailsDialog = useRef<HTMLDialogElement>(null);

  // Carrossel (modo vitrine): rolagem horizontal com auto-avanço + dots de progresso.
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const carouselStep = () => {
    const vp = carouselRef.current;
    if (!vp) return 0;
    const card = vp.querySelector<HTMLElement>(".project-card");
    return card ? card.offsetWidth + 18 : vp.clientWidth;
  };

  const scrollCarousel = (dir: 1 | -1) => {
    const vp = carouselRef.current;
    if (!vp) return;
    const step = carouselStep() || vp.clientWidth * 0.8;
    const atEnd = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 4;
    const atStart = vp.scrollLeft <= 4;
    if (dir === 1 && atEnd) vp.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) vp.scrollTo({ left: vp.scrollWidth, behavior: "smooth" });
    else vp.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  const scrollToIndex = (i: number) => {
    const vp = carouselRef.current;
    if (!vp) return;
    vp.scrollTo({ left: i * carouselStep(), behavior: "smooth" });
  };

  const onCarouselScroll = () => {
    const vp = carouselRef.current;
    const step = carouselStep();
    if (!vp || !step) return;
    setCarouselIndex(Math.round(vp.scrollLeft / step));
  };

  useEffect(() => {
    if (!carousel || carouselPaused) return;
    const id = window.setInterval(() => scrollCarousel(1), 4500);
    return () => window.clearInterval(id);
  }, [carousel, carouselPaused]);

  // Ao trocar o filtro, volta o carrossel pro início (mantém os dots em sincronia).
  useEffect(() => {
    if (!carousel) return;
    setCarouselIndex(0);
    carouselRef.current?.scrollTo({ left: 0 });
  }, [activeTag, carousel]);

  const openProject = (project: Project) => setActiveProjectId(project.id);
  const closeProject = () => {
    detailsDialog.current?.close();
    setActiveProjectId(null);
  };

  const renderCard = (project: Project, i: number) => (
    <article
      className="project-card"
      key={project.title}
      data-animate={carousel ? undefined : true}
      style={{ "--animate-delay": `${i * 100}ms` } as React.CSSProperties}
    >
      <div className="project-card__media">
        <img src={project.mainImage.src} alt={project.mainImage.alt} />
      </div>
      <p>{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <strong>{project.status}</strong>
      <ul>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="project-card__actions">
        <button className="project-card__button" onClick={() => openProject(project)} type="button">
          {t.projects.viewDetails} <span aria-hidden="true">→</span>
        </button>
        {project.link && (
          <a className="project-card__live" href={project.link} target="_blank" rel="noopener noreferrer">
            {t.projects.viewLive} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );

  const renderShowcaseCard = (project: Project, i: number) => (
    <article
      className={`showcase-card${activeTag === null && i === 0 ? " showcase-card--featured" : ""}`}
      key={project.id}
    >
      <div className="showcase-card__media">
        <img
          src={project.mainImage.src}
          alt=""
          loading={i > 0 ? "lazy" : "eager"}
          fetchPriority={i === 0 ? "high" : undefined}
        />
      </div>

      <div className="showcase-card__content">
        <div className="showcase-card__copy">
          <p className="showcase-card__category">
            {project.tags?.length ? project.tags.map((tag) => tagLabels[tag] ?? tag).join(" · ") : project.category}
          </p>
          <h2>{project.title}</h2>
          <p className="showcase-card__summary">{project.summary}</p>
        </div>

        <div className="showcase-card__actions">
          <button type="button" aria-haspopup="dialog" onClick={() => openProject(project)}>
            {t.projects.viewDetails} <span aria-hidden="true">→</span>
          </button>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              {t.projects.viewLive} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <>
      <section className="section projects" id="projetos">
        <div className="section__intro projects__intro">
          {showcase ? (
            <>
              <h1 className="projects-heading">{copy.title}</h1>
            </>
          ) : (
            <>
              <p className="eyebrow" data-animate>{t.projects.eyebrow}</p>
              <WordRevealTitle text={t.projects.title} />
            </>
          )}
          <div className="projects-stats" data-animate={showcase ? undefined : true}>
            {t.projects.stats.map((stat, i) => {
              const override = siteData.projectStats?.[i];
              if (showcase) {
                return (
                  <div className="projects-stat" key={stat.label}>
                    <span className="projects-stat__num">{override?.value ?? stat.value}{override?.suffix ?? stat.suffix}</span>
                    <span className="projects-stat__label">{stat.label}</span>
                  </div>
                );
              }
              return (
                <CounterStat
                  key={i}
                  value={override?.value ?? stat.value}
                  suffix={override?.suffix ?? stat.suffix}
                  label={stat.label}
                />
              );
            })}
          </div>
        </div>

        {showFilter && (
          <div className="project-search" data-animate={showcase ? undefined : true}>
            <div className="project-search__fields">
              <label>
                {filterCopy.search}
                <input type="search" placeholder={filterCopy.placeholder} value={search} onChange={(event) => setSearch(event.target.value)} />
              </label>
              <label>
                {filterCopy.technology}
                <select value={activeTechnology} onChange={(event) => setActiveTechnology(event.target.value)}>
                  <option value="">{filterCopy.anyTechnology}</option>
                  {technologyOptions.map(({ label }) => <option key={label} value={label}>{label}</option>)}
                </select>
              </label>
            </div>
            <div className="projects-filter" role="group" aria-label={copy.filter}>
              <button
                type="button"
                className={`projects-filter__chip${activeTag === null ? " is-active" : ""}`}
                aria-pressed={activeTag === null}
                onClick={() => setActiveTag(null)}
              >
                {t.projects.filterAll}
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`projects-filter__chip${activeTag === tag ? " is-active" : ""}`}
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                >
                  {tagLabels[tag] ?? tag}
                </button>
              ))}
            </div>
            <div className="project-search__status">
              <p role="status">{filterCopy.results(displayedProjects.length, filteredProjects.length)}</p>
              {hasFilters && <button type="button" onClick={clearFilters}>{filterCopy.clear}</button>}
            </div>
          </div>
        )}

        {displayedProjects.length === 0 ? (
          <p className="project-search__empty">{filterCopy.empty}</p>
        ) : showcase ? (
          <div className="showcase-grid">
            {displayedProjects.map(renderShowcaseCard)}
          </div>
        ) : carousel ? (
          <div className="projects-carousel-wrap">
          <div
            className="projects-carousel"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            data-animate
          >
            <button
              className="projects-carousel__arrow"
              type="button"
              aria-label="Anterior"
              onClick={() => scrollCarousel(-1)}
            >
              ←
            </button>
            <div className="projects-carousel__viewport" ref={carouselRef} onScroll={onCarouselScroll}>
              {displayedProjects.map(renderCard)}
            </div>
            <button
              className="projects-carousel__arrow"
              type="button"
              aria-label="Próximo"
              onClick={() => scrollCarousel(1)}
            >
              →
            </button>
          </div>
          <div className="projects-carousel__dots" role="tablist" aria-label="Navegação de projetos">
            {displayedProjects.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`projects-carousel__dot${i === carouselIndex ? " is-active" : ""}`}
                aria-label={`Projeto ${i + 1}`}
                aria-current={i === carouselIndex}
                onClick={() => scrollToIndex(i)}
              />
            ))}
          </div>
          </div>
        ) : (
          <div className="project-grid">{displayedProjects.map(renderCard)}</div>
        )}

        {hasMore && (
          <div className="projects-viewall" data-animate>
            <a className="button button--ghost" href="/projetos">
              {t.projects.viewAll} <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </section>

      {activeProject && (
        <ProjectDialog className="project-modal project-modal--readme" labelledBy="project-modal-title" dialogRef={detailsDialog} onDismiss={closeProject}>
          <button
            aria-label={t.projects.modal.closeDetails}
            className="project-modal__backdrop"
            onClick={closeProject}
            type="button"
            tabIndex={-1}
          />
          <article className="project-modal__panel">
            <button
              className="project-modal__close"
              onClick={closeProject}
              type="button"
              data-dialog-initial-focus
              aria-label={t.projects.modal.closeDetails}
            >
              ×
            </button>
            <ProjectDetails project={activeProject} showcase={showcase} />
          </article>
        </ProjectDialog>
      )}
    </>
  );
}
