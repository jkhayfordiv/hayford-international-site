import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import {
  COMPANY_FACTS,
  Lang,
  PageId,
  PENDING_INCORPORATION,
  SITE_COPY,
} from './data/content';

const VALID_PAGES: PageId[] = ['home', 'products', 'company', 'contact', 'privacy'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.includes(hash)) return hash;
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '') as PageId;
  if (VALID_PAGES.includes(path)) return path;
  return 'home';
}

function getInitialLang(): Lang {
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get('lang');
  if (qLang === 'ja' || qLang === 'en') return qLang;
  try {
    const stored = localStorage.getItem('hayford_site_lang');
    if (stored === 'ja' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [page, setPage] = useState<PageId>(getInitialPage);

  const t = SITE_COPY[lang];
  const facts = COMPANY_FACTS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('hayford_site_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const pageTitle =
      page === 'home' ? t.brandAlt : `${t.nav[page]} | ${t.brandAlt}`;
    document.title = pageTitle;
  }, [lang, page, t]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) setPage(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageId) => {
    setPage(next);
    window.location.hash = next === 'home' ? '' : next;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ja' : 'en'));
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        {t.skipLink}
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
          >
            <img
              src="/assets/hayford-lockup-horizontal-bilingual.svg"
              alt={t.brandAlt}
              className="brand-logo"
              width={250}
              height={44}
            />
          </a>

          <div className="header-controls">
            <nav aria-label={t.navLabel}>
              <ul className="nav-list">
                {VALID_PAGES.map((id) => (
                  <li key={id}>
                    <button
                      type="button"
                      className="nav-btn"
                      aria-current={page === id ? 'page' : undefined}
                      onClick={() => navigate(id)}
                    >
                      {t.nav[id]}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="lang-toggle"
              aria-label={t.langToggleAria}
              onClick={toggleLang}
            >
              {t.langToggleLabel}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {page === 'home' && (
          <>
            <section className="hero">
              <div className="container hero-grid">
                <div>
                  <span className="eyebrow">{t.home.eyebrow}</span>
                  <h1>{t.home.title}</h1>
                  <p className="lead">{t.home.lead}</p>
                  <div className="cta-row">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => navigate('products')}
                    >
                      {t.home.ctaPrimary}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => navigate('company')}
                    >
                      {t.home.ctaSecondary}
                    </button>
                  </div>
                </div>

                <aside className="flagship-card" aria-label={t.home.flagship.name}>
                  <span className="product-category">{t.home.flagship.badge}</span>
                  <img
                    src="/assets/myenghub-wordmark-horizontal.svg"
                    alt={t.home.flagship.name}
                    className="flagship-logo"
                    width={240}
                    height={52}
                  />
                  <p>{t.home.flagship.desc}</p>
                  <a
                    href="https://myenghub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    {t.home.flagship.cta} ↗
                  </a>
                </aside>
              </div>
            </section>

            <section className="page-section container">
              <h2 className="section-heading">{t.home.pillarsTitle}</h2>
              <div className="grid-3">
                {t.home.pillars.map((pillar) => (
                  <article key={pillar.title} className="card">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.desc}</p>
                  </article>
                ))}
              </div>

              <aside className="trust-banner trust-banner--with-crest">
                <img
                  src="/assets/hayford-logo-primary.svg"
                  alt=""
                  className="trust-crest"
                  width={48}
                  height={48}
                />
                <div>
                  <h2>{t.home.trustTitle}</h2>
                  <p>{t.home.trustBody}</p>
                </div>
              </aside>
            </section>
          </>
        )}

        {page === 'products' && (
          <section className="page-section container">
            <h1>{t.products.title}</h1>
            <p className="lead">{t.products.lead}</p>
            <div className="product-stack">
              {t.products.items.map((item) => {
                const isFlagship = 'isFlagship' in item && item.isFlagship;
                const logo = 'logo' in item ? item.logo : undefined;
                const logoAlt = 'logoAlt' in item ? item.logoAlt : item.name;
                return (
                  <article
                    key={item.name}
                    className={`product-card${isFlagship ? ' product-card--flagship' : ''}`}
                  >
                    <div className="product-meta">
                      <span className="product-category">{item.category}</span>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="product-link"
                        >
                          {item.urlLabel} ↗
                        </a>
                      ) : (
                        <span className="product-link">{item.urlLabel}</span>
                      )}
                    </div>
                    {logo && (
                      <img
                        src={logo}
                        alt={logoAlt}
                        className="product-logo"
                        width={220}
                        height={48}
                      />
                    )}
                    <h2>{item.name}</h2>
                    <p>{item.summary}</p>
                    <ul>
                      {item.highlights.map((hl) => (
                        <li key={hl}>{hl}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {page === 'company' && (
          <section className="page-section container">
            <h1>{t.company.title}</h1>
            <p className="lead">{t.company.lead}</p>

            <div className="profile-table-wrap">
              <table className="profile-table">
                <tbody>
                  <tr>
                    <th scope="row">{t.company.labels.companyName}</th>
                    <td>
                      <strong>{facts.name}</strong>
                      {PENDING_INCORPORATION && (
                        <span className="status-badge">{facts.statusNote}</span>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">{t.company.labels.members}</th>
                    <td>{facts.members}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.company.labels.address}</th>
                    <td>{facts.address}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.company.labels.activities}</th>
                    <td>{facts.activities}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.company.labels.email}</th>
                    <td>
                      <a href={`mailto:${COMPANY_FACTS.email}`}>{COMPANY_FACTS.email}</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <aside className="trust-banner">
              <h2>{t.company.noteTitle}</h2>
              <p>{t.company.noteBody}</p>
            </aside>
          </section>
        )}

        {page === 'contact' && <ContactSection lang={lang} />}

        {page === 'privacy' && (
          <section className="page-section container">
            <h1>{t.privacy.title}</h1>
            <p className="field-hint">{t.privacy.updated}</p>
            <p className="lead" style={{ marginTop: '0.75rem' }}>
              {t.privacy.lead}
            </p>
            <div className="privacy-list">
              {t.privacy.sections.map((sec) => (
                <article key={sec.heading} className="privacy-item">
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <img
                src="/assets/hayford-lockup-horizontal-white.svg"
                alt={t.brandAlt}
                className="footer-logo"
                width={200}
                height={36}
              />
              <p className="footer-tagline">{t.footer.tagline}</p>
            </div>

            <div className="footer-links">
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigate('company')}
              >
                {t.nav.company}
              </button>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigate('privacy')}
              >
                {t.nav.privacy}
              </button>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => navigate('contact')}
              >
                {t.nav.contact}
              </button>
            </div>
          </div>

          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
