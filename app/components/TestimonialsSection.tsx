"use client";

import { useEffect, useState } from "react";
import { siteData } from "../lib/site-data";
import { useLanguage } from "../lib/LanguageContext";
import type { Testimonial } from "../lib/site-data";
import { formatWorkanaScore, workanaRating } from "../lib/workana-rating";

const approvedTestimonials = (siteData.testimonials ?? []) as Testimonial[];

// Bandeira por código ISO do país (imagens — funcionam em qualquer sistema, inclusive Windows)
const flagUrl = (code?: string) =>
  code && /^[a-zA-Z]{2}$/.test(code) ? `https://flagcdn.com/${code.toLowerCase()}.svg` : null;

// ── Star rating display ──────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="testimonial-stars" aria-label={`${rating} estrelas`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? "star--filled" : "star--empty"} aria-hidden="true">
        ★
      </span>
    ))}
    </div>
  );
}

// Auto-advance when testimonials count exceeds this threshold
const AUTO_ADVANCE_THRESHOLD = 3;

// ── Section ──────────────────────────────────────────────────────────────────

export function TestimonialsSection() {
  const { t, lang } = useLanguage();
  const projects = siteData.projects;

  // ── Carousel state ──
  const total = approvedTestimonials.length;
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);
  const shouldAutoAdvance = total > AUTO_ADVANCE_THRESHOLD;

  // Auto-advance: reset timer on every slide change
  useEffect(() => {
    if (!shouldAutoAdvance || paused || !total) return;
    const timer = setTimeout(() => {
    setDir("next");
    setIdx((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearTimeout(timer);
  }, [shouldAutoAdvance, paused, total, idx]);

  const navigate = (direction: "next" | "prev") => {
    setDir(direction);
    setIdx((prev) =>
    direction === "next" ? (prev + 1) % total : (prev - 1 + total) % total
    );
  };

  const item = approvedTestimonials[idx];
  const linkedProject = item ? projects.find((p) => p.id === item.projectId) : undefined;

  return (
    <section className="section testimonials" id="depoimentos">
      {/* Section intro */}
      <div className="section__intro" data-animate>
        <p className="eyebrow">{t.testimonials.eyebrow}</p>
        <h2>{t.testimonials.title}</h2>
        <p>{t.testimonials.lead}</p>
      </div>

      {/* Verified Workana rating badge (estático — prova social, sem link) */}
      <div className="workana-badge workana-badge--static" data-animate>
        <span className="workana-badge__score">{formatWorkanaScore(lang)}</span>
        <span className="workana-badge__main">
          <span className="workana-badge__stars" aria-hidden="true">★★★★★</span>
          <span className="workana-badge__label">{t.testimonials.workana.label}</span>
          <span className="workana-badge__reviews">
            {workanaRating.reviews} {t.testimonials.workana.reviewsSuffix}
          </span>
        </span>
      </div>

      {/* Carousel */}
      {total > 0 && (
        <div
          className="tcarousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Slide — key change triggers re-mount + CSS animation */}
          <div
            key={idx}
            className={`tcarousel__slide tcarousel__slide--${dir}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <article className="testimonial-card testimonial-card--lg">
              <StarRating rating={item.rating} />
              <blockquote className="testimonial-card__text">
                <p>"{item.text}"</p>
              </blockquote>
              <footer className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {item.photo ? <img src={item.photo} alt="" /> : item.name.charAt(0)}
                </div>
                <div>
                  <strong className="testimonial-card__name">
                    {item.name}
                    {flagUrl(item.country) && (
                      <img
                        className="testimonial-flag"
                        src={flagUrl(item.country) as string}
                        alt={item.country}
                        title={item.country}
                      />
                    )}
                  </strong>
                  <span>
                    {item.role}
                    {item.role && item.company ? " · " : ""}
                    {item.company}
                  </span>
                  {linkedProject && (
                    <a className="testimonial-card__project" href="#projetos">
                      {t.testimonials.projectTag}: {linkedProject.title}
                    </a>
                  )}
                </div>
              </footer>
            </article>
          </div>

          {/* Navigation (arrows + dots) */}
          {total > 1 && (
            <div className="tcarousel__nav">
              <button
                className="tcarousel__arrow"
                type="button"
                aria-label="Depoimento anterior"
                onClick={() => navigate("prev")}
              >
                ←
              </button>

              <div className="tcarousel__dots" role="tablist">
                {Array.from({ length: total }).map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={`Depoimento ${i + 1}`}
                    className={`tcarousel__dot${i === idx ? " is-active" : ""}`}
                    onClick={() => {
                      setDir(i > idx ? "next" : "prev");
                      setIdx(i);
                    }}
                  />
                ))}
              </div>

              <button
                className="tcarousel__arrow"
                type="button"
                aria-label="Próximo depoimento"
                onClick={() => navigate("next")}
              >
                →
              </button>
            </div>
          )}

          {/* Progress bar — only when auto-advancing and not paused */}
          {shouldAutoAdvance && (
            <div className="tcarousel__progress" aria-hidden="true">
              <div
                key={`${idx}-${paused ? "paused" : "playing"}`}
                className={`tcarousel__bar${paused ? " is-paused" : ""}`}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
