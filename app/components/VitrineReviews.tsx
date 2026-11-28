"use client";

import { siteData, type Testimonial } from "../lib/site-data";
import { useLanguage } from "../lib/LanguageContext";
import { vitrineCopy } from "../lib/vitrine-copy";
import { formatWorkanaScore, workanaRating, workanaReviews } from "../lib/workana-rating";

const testimonials = (siteData.testimonials ?? []) as Testimonial[];

export function VitrineWorkanaSummary() {
  const { lang } = useLanguage();
  const copy = vitrineCopy[lang];

  return (
    <a className="vitrine-workana" href="#depoimentos">
      <span aria-hidden="true">★</span>
      {formatWorkanaScore(lang)} {copy.onWorkana} · {copy.reviews(workanaRating.reviews)}
    </a>
  );
}

const flagUrl = (code?: string) =>
  code && /^[a-zA-Z]{2}$/.test(code) ? `https://flagcdn.com/${code.toLowerCase()}.svg` : null;

// Avaliações + depoimentos para a vitrine (sem formulário — prova social pura).
export function VitrineReviews() {
  const { t, lang } = useLanguage();
  const copy = vitrineCopy[lang];

  return (
    <section className="vreviews" id="depoimentos" aria-labelledby="vitrine-reviews-title">
      <div className="vreviews__intro" data-animate>
        <p className="eyebrow">{t.testimonials.eyebrow}</p>
        <h2 id="vitrine-reviews-title">{t.testimonials.title}</h2>
        <p>{t.testimonials.lead}</p>
      </div>

      <div className="vreviews__badge" data-animate>
        <div className="workana-badge workana-badge--static">
          <span className="workana-badge__score">{formatWorkanaScore(lang)}</span>
          <span className="workana-badge__main">
            <span className="workana-badge__stars" aria-hidden="true">★★★★★</span>
            <span className="workana-badge__label">{t.testimonials.workana.label}</span>
            <span className="workana-badge__reviews">
              {copy.reviews(workanaRating.reviews)}
            </span>
          </span>
        </div>
      </div>

      <section className="vreviews__section" aria-labelledby="workana-reviews-title">
        <h3 id="workana-reviews-title">{copy.workanaReviews}</h3>
        <p className="vreviews__repeat">{copy.repeatClient}</p>
        <ul className="vreviews__grid vreviews__workana-list" role="list">
          {workanaReviews.map((review) => (
            <li className="testimonial-card workana-review" key={review.id}>
              <div className="workana-review__meta">
                <strong>{review.client}</strong>
                <span className="workana-review__score" role="img" aria-label={copy.stars(review.score)}>
                  <span aria-hidden="true">★</span> {formatWorkanaScore(lang, review.score)}
                </span>
              </div>
              <h4>{review.title[lang]}</h4>
              {review.quote && (
                <blockquote className="testimonial-card__text" lang="pt-BR">
                  <p>“{review.quote}”</p>
                </blockquote>
              )}
            </li>
          ))}
        </ul>
      </section>

      {testimonials.length > 0 && (
        <section className="vreviews__section" aria-labelledby="portfolio-testimonials-title">
          <h3 id="portfolio-testimonials-title">{copy.portfolioTestimonials}</h3>
          <div className="vreviews__grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.id}>
                <div className="testimonial-stars" aria-label={copy.stars(item.rating)}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < item.rating ? "star--filled" : "star--empty"} aria-hidden="true">
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="testimonial-card__text" lang="pt-BR">
                  <p>&quot;{item.text}&quot;</p>
                </blockquote>
                <footer className="testimonial-card__author">
                  <div className="testimonial-card__avatar" aria-hidden="true">
                    {item.photo ? <img src={item.photo} alt="" /> : item.name.charAt(0)}
                  </div>
                  <div>
                    <strong className="testimonial-card__name">
                      {item.name}
                      {flagUrl(item.country) ? (
                        <img
                          className="testimonial-flag"
                          src={flagUrl(item.country) as string}
                          alt={item.country}
                          title={item.country}
                        />
                      ) : null}
                    </strong>
                    <span>
                      {item.role}
                      {item.role && item.company ? " · " : ""}
                      {item.company}
                    </span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
