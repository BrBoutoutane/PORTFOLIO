"use client";

import { useEffect, useSyncExternalStore } from "react";
import { interfaceCopy, languages, portfolioByLanguage, type Language } from "@/data/locales";
import LocalClock from "./local-clock";

const languageChangeEvent = "portfolio-language-change";

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(languageChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(languageChangeEvent, onChange);
  };
}

function getStoredLanguage(): Language {
  const savedLanguage = window.localStorage.getItem("portfolio-language");
  return savedLanguage && languages.includes(savedLanguage as Language)
    ? (savedLanguage as Language)
    : "en";
}

function getServerLanguage(): Language {
  return "en";
}

function saveLanguage(language: Language) {
  window.localStorage.setItem("portfolio-language", language);
  window.dispatchEvent(new Event(languageChangeEvent));
}

export default function Home() {
  const language = useSyncExternalStore(subscribeToLanguage, getStoredLanguage, getServerLanguage);
  const content = portfolioByLanguage[language];
  const text = interfaceCopy[language];
  const whatsappNumber = content.contact.phone.replace(/\D/g, "");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = text.documentTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", text.metaDescription);
  }, [language, text.documentTitle, text.metaDescription]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${content.profile.name}, ${text.footer.backToTop}`}>
          <span className="wordmark-mark">BB</span>
          <span>{content.profile.name}</span>
        </a>
        <nav className="main-nav" aria-label={text.navigationLabel}>
          <a href="#experience">{text.nav.experience}</a>
          <a href="#expertise">{text.nav.expertise}</a>
          <a href="#services">{text.nav.services}</a>
          <a href="#insights">{text.nav.insights}</a>
        </nav>
        <div className="language-switcher" role="group" aria-label={text.chooseLanguage}>
          {languages.map((option) => (
            <button
              aria-label={`${text.chooseLanguage}: ${text.languageNames[option]}`}
              aria-pressed={language === option}
              className={language === option ? "language-option is-selected" : "language-option"}
              key={option}
              onClick={() => saveLanguage(option)}
              type="button"
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="header-actions">
          <a className="header-contact" href={`mailto:${content.contact.email}`}>
            {text.header.email} <span aria-hidden="true">↗</span>
          </a>
          <a className="header-whatsapp" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
            {text.header.whatsapp} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /><span className="availability-copy">{content.profile.availability}</span></p>
            <h1 className="profile-name" dir="ltr">{content.profile.name.split(" ")[0]}<br />{content.profile.name.split(" ").slice(1).join(" ")}<span className="name-period">.</span></h1>
            <p className="hero-title">{content.profile.title}</p>
            <p className="hero-summary">{content.profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={`mailto:${content.contact.email}`}>{text.hero.discuss} <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#expertise">{text.hero.explore} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-location"><span className="location-rule" />{content.profile.location}</div>
            <LocalClock language={language} label={text.clock.label} accessibleLabel={text.clock.accessibleLabel} />
          </div>
          <div className="hero-visual">
            <div className="hero-photo" role="img" aria-label={text.hero.steelmakingImage} />
            <div className="hero-portrait" role="img" aria-label={text.hero.portraitImage} />
            <div className="photo-index"><span>{text.hero.photoLabel}</span><span>{text.hero.photoLocation}</span></div>
            <div className="hero-stamp"><span>30+</span><span>{text.hero.yearsInIndustry}</span></div>
          </div>
          <div className="hero-scroll" aria-hidden="true"><span /> {text.hero.scroll}</div>
        </section>

        <section className="metrics-band" aria-label={text.hero.metricsLabel}>
          <div className="metrics-inner">
            {content.highlights.map((item, index) => (
              <div className="metric" key={item.metric}>
                <span className="metric-index">0{index + 1}</span>
                <div><strong>{item.metric}</strong><span>{item.label}</span></div>
              </div>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap experience-layout">
            <div className="experience-heading">
              <p className="section-kicker">{text.experience.kicker}</p>
              <h2>{text.experience.headingFirst}<br /><em>{text.experience.headingEmphasis}</em></h2>
              <p>{text.experience.description}</p>
              <a className="text-link light-link" href={content.profile.linkedin} target="_blank" rel="noreferrer">{text.experience.linkedin} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="timeline">
              {content.experience.map((item, index) => (
                <article className="timeline-item" key={item.role}>
                  <div className="timeline-meta"><span className="timeline-dot" />{item.period}</div>
                  <div className="timeline-content"><span className="timeline-count">0{index + 1}</span><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p>{item.details}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="expertise">
          <div className="section-heading">
            <p className="section-kicker">{text.expertise.kicker}</p>
            <h2>{text.expertise.headingFirst}<br /><em>{text.expertise.headingEmphasis}</em> {text.expertise.headingLast}</h2>
            <p className="section-intro">{text.expertise.description}</p>
          </div>
          <div className="expertise-list">
            {content.expertise.map((item, index) => (
              <article className="expertise-item" key={item.title}>
                <span className="item-number">0{index + 1}</span>
                <div><h3>{item.title}</h3><p>{item.description}</p></div>
                <span className="item-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="services-topline"><p className="section-kicker">{text.services.kicker}</p><p>{text.services.promise}</p></div>
          <h2>{text.services.headingFirst}<br /><em>{text.services.headingEmphasis}</em></h2>
          <div className="service-grid">
            {content.consultingPitches.map((pitch, index) => (
              <article className="service-item" key={pitch.id}>
                <span className="service-index">0{index + 1} / {pitch.targetAudience}</span>
                <h3>{pitch.subject}</h3>
                {"phases" in pitch && pitch.phases ? (
                  <div className="service-phases">
                    {pitch.phases.map((phase) => (
                      <section className="service-phase" key={phase.title}>
                        <h4>{phase.title}</h4>
                        <ul>
                          {phase.items.map((item) => (
                            <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                ) : (
                  <ul>{pitch.keyOfferings.map((offering) => <li key={offering}>{offering}</li>)}</ul>
                )}
              </article>
            ))}
          </div>
          <div className="value-strip">
            {content.valueProposition.map((item) => <div key={item.title}><strong>{item.title}</strong><span>{item.description}</span></div>)}
          </div>
        </section>

        <section className="insights-section section-wrap" id="insights">
          <div className="insights-heading">
            <p className="section-kicker">{text.insights.kicker}</p>
            <h2>{text.insights.heading}</h2>
          </div>
          <div className="insights-grid">
            <article className="insight-item">
              <h3>{text.insights.firstTitle}</h3>
              <p>{text.insights.firstDescription}</p>
            </article>
            <article className="insight-item">
              <h3>{text.insights.secondTitle}</h3>
              <p>{text.insights.secondDescription}</p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-layout">
            <div><p className="section-kicker">{text.contact.kicker}</p><h2>{text.contact.headingFirst}<br /><em>{text.contact.headingEmphasis}</em></h2><p className="contact-intro">{text.contact.description}</p></div>
            <div className="contact-details">
              <a className="contact-email" href={`mailto:${content.contact.email}`}>{content.contact.email}<span aria-hidden="true">↗</span></a>
              <div className="contact-meta"><span>{text.contact.basedIn}</span><strong>{content.contact.location}</strong></div>
              <div className="contact-meta"><span>{text.contact.languages}</span><strong>{content.profile.languages.join(" · ")}</strong></div>
              <a className="contact-linkedin" href={content.contact.linkedin} target="_blank" rel="noreferrer">{text.contact.linkedin} <span aria-hidden="true">↗</span></a>
              <a className="contact-resume" href="/Brahim%20Boutoutane%20%E2%80%94%20Resume%20Dec%202026%20V1.pdf" download="Brahim Boutoutane — Resume Dec 2026 V1.pdf" aria-label={text.contact.resumeAccessibleLabel}>{text.contact.resume} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">BB</span><span>{content.profile.name}</span></a>
        <span>{text.footer.description}</span>
        <a href="#home">{text.footer.backToTop} ↑</a>
      </footer>
    </div>
  );
}
