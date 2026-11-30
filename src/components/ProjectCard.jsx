import Icon from './Icon';

// Moves the hover spotlight to follow the pointer.
export function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function BrowserFrame({ src, url, alt = '', eager = false }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
      </div>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
    </div>
  );
}

// The featured product: a two-column header, an optional screenshot and a feature grid.
// `hideTitle` drops the product name when the surrounding section heading already shows it.
export function FeaturedProject({ project, showImage = false, hideTitle = false }) {
  const { title, year, status, tagline, desc, highlights, image, links } = project;
  const host = links?.[0] ? new URL(links[0].href).host : '';

  return (
    <article className="featured">
      <header className="featured-head reveal">
        <div className="featured-lead">
          <div className="project-meta">
            {status && <span className="badge"><span className="dot" />{status}</span>}
            <span className="mono-caps muted">Since {year}</span>
          </div>
          {!hideTitle && <h2 className="featured-title">{title}</h2>}
          <p className="featured-tagline">{tagline}</p>
        </div>
        <div className="featured-side">
          <p className="featured-desc">{desc}</p>
          <div className="featured-actions">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={`pill-btn${i === 0 ? ' pill-btn--solid' : ''}`}
              >
                {l.label} <Icon name="arrowUpRight" size={13} />
              </a>
            ))}
          </div>
        </div>
      </header>

      {showImage && (
        <div className="showcase reveal">
          <div className="showcase-glow" aria-hidden="true" />
          <BrowserFrame src={image} url={host} alt={`${title} portfolio dashboard`} />
        </div>
      )}

      <ul className="feature-grid">
        {highlights.map((h) => (
          <li key={h.title} className="feature reveal" onPointerMove={trackPointer}>
            <span className="feature-icon"><Icon name={h.icon} size={18} /></span>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </li>
        ))}
      </ul>

    </article>
  );
}

export default function ProjectCard({ project }) {
  const { title, year, tagline, desc, image, links } = project;
  const primary = links?.[0];

  return (
    <article className="project-card reveal" onPointerMove={trackPointer}>
      <div className="project-media">
        <img src={image} alt="" loading="lazy" />
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span className="mono-caps muted">{year}</span>
        </div>
        <h3>
          {primary ? (
            <a href={primary.href} target="_blank" rel="noreferrer" className="stretched">
              {title}
              <Icon name="arrowUpRight" size={16} />
            </a>
          ) : title}
        </h3>
        <p className="project-tagline">{tagline}</p>
        <p className="muted project-desc">{desc}</p>
      </div>
    </article>
  );
}
