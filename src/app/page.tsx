import portfolio from "@/data/portfolio.json";
import LocalClock from "./local-clock";

export default function Home() {
  const whatsappNumber = portfolio.contact.phone.replace(/\D/g, "");

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Boutoutane Brahim, home">
          <span className="wordmark-mark">BB</span>
          <span>Boutoutane Brahim</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#services">Services</a>
                  <a href="#insights">Insights</a>
        </nav>
        <div className="header-actions">
          <a className="header-contact" href={`mailto:${portfolio.contact.email}`}>
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
          <a className="header-whatsapp" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
            Chat on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /><span className="availability-copy">{portfolio.profile.availability}</span></p>
            <h1>{portfolio.profile.name.split(" ")[0]}<br />{portfolio.profile.name.split(" ").slice(1).join(" ")}<span className="name-period">.</span></h1>
            <p className="hero-title">Procurement leadership for industries where every decision moves production.</p>
            <p className="hero-summary">{portfolio.profile.shortBio}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={`mailto:${portfolio.contact.email}`}>Discuss a mandate <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#expertise">Explore expertise <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-location"><span className="location-rule" />{portfolio.profile.location}<span className="location-divider">/</span> Algeria</div>
            <LocalClock />
          </div>
          <div className="hero-visual">
            <div className="hero-photo" role="img" aria-label="Steelmaking process at an industrial plant" />
            <div className="hero-portrait" role="img" aria-label="Portrait of Boutoutane Brahim" />
            <div className="photo-index"><span>STEELMAKING</span><span>ANNABA, ALGERIA</span></div>
            <div className="hero-stamp"><span>30+</span><span>years in<br />heavy industry</span></div>
          </div>
          <div className="hero-scroll" aria-hidden="true"><span /> Scroll to explore</div>
        </section>

        <section className="metrics-band" aria-label="Career highlights">
          <div className="metrics-inner">
            {portfolio.highlights.map((item, index) => (
              <div className="metric" key={item.metric}>
                <span className="metric-index">0{index + 1}</span>
                <div><strong>{item.metric}</strong><span>{item.label}</span></div>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="expertise">
          <div className="section-heading">
            <p className="section-kicker">01 / What I bring</p>
            <h2>Make complex<br /><em>supply chains</em> work.</h2>
            <p className="section-intro">Practical leadership across procurement, industrial inventory and public tender governance, grounded in the realities of production.</p>
          </div>
          <div className="expertise-list">
            {portfolio.expertise.map((item, index) => (
              <article className="expertise-item" key={item.title}>
                <span className="item-number">0{index + 1}</span>
                <div><h3>{item.title}</h3><p>{item.description}</p></div>
                <span className="item-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap experience-layout">
            <div className="experience-heading">
              <p className="section-kicker">02 / A career in motion</p>
              <h2>Built on the<br /><em>shop floor.</em></h2>
              <p>Three decades of translating operational pressure into clearer, more reliable procurement systems.</p>
              <a className="text-link light-link" href={portfolio.profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
            <div className="timeline">
              {portfolio.experience.map((item, index) => (
                <article className="timeline-item" key={item.role}>
                  <div className="timeline-meta"><span className="timeline-dot" />{item.period}</div>
                  <div className="timeline-content"><span className="timeline-count">0{index + 1}</span><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p>{item.details}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="services-topline"><p className="section-kicker">03 / Advisory &amp; training</p><p>Clear priorities. Measurable operational impact.</p></div>
          <h2>Where I can<br /><em>make a difference.</em></h2>
          <div className="service-grid">
            {portfolio.consultingPitches.map((pitch, index) => (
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
            {portfolio.valueProposition.map((item) => <div key={item.title}><strong>{item.title}</strong><span>{item.description}</span></div>)}
          </div>
        </section>

        <section className="insights-section section-wrap" id="insights">
          <div className="insights-heading">
            <p className="section-kicker">04 / Lessons learned &amp; field experience</p>
            <h2>Track Record &amp; Insights</h2>
          </div>
          <div className="insights-grid">
            <article className="insight-item">
              <h3>Field Experience &amp; Key Insights</h3>
              <p>Beyond theoretical advice, my approach is built on hands-on field experience. By sharing practical lessons learned from past industrial and procurement operations, I help partners anticipate challenges, streamline decision-making, and avoid costly mistakes from day one.</p>
            </article>
            <article className="insight-item">
              <h3>Proven Track Record &amp; Lessons Learned</h3>
              <p>Every project brings valuable operational insights. Through real-world feedback and documented results, I translate years of on-the-ground experience into clear, actionable guidance—giving partners the confidence and market intelligence needed to succeed.</p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-layout">
            <div><p className="section-kicker">05 / Begin a conversation</p><h2>Let’s get to<br /><em>work.</em></h2><p className="contact-intro">Available for advisory mandates, leadership roles and tailored training across Algeria.</p></div>
            <div className="contact-details">
              <a className="contact-email" href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}<span aria-hidden="true">↗</span></a>
              <div className="contact-meta"><span>Based in</span><strong>{portfolio.contact.location}</strong></div>
              <div className="contact-meta"><span>Languages</span><strong>{portfolio.profile.languages.join(" · ")}</strong></div>
              <a className="contact-linkedin" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn profile <span aria-hidden="true">↗</span></a>
              <a className="contact-resume" href="/Brahim%20Boutoutane%20%E2%80%94%20Resume%20Dec%202026%20V1.pdf" download="Brahim Boutoutane — Resume Dec 2026 V1.pdf" aria-label="Download Brahim Boutoutane Resume, December 2026 V1, PDF">Download CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">BB</span><span>Boutoutane Brahim</span></a>
        <span>Procurement / Supply Chain / Advisory</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
