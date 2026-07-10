import React from "react";

export default function PublicationCard({
  title,
  journal,
  volume,
  date,
  description,
  technologies,
  doi,
  link,
}) {
  return (
    <article className="pub-card">
      <div className="pub-card__inner">
        {/* Accent bar */}
        <div className="pub-card__accent" />

        <div className="pub-card__content">
          {/* Icon */}
          <div className="pub-card__icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M8 7h6" />
              <path d="M8 11h8" />
            </svg>
          </div>

          {/* Title */}
          <h3 className="pub-card__title">{title}</h3>

          {/* Meta row */}
          <div className="pub-card__meta">
            <span className="pub-card__journal">{journal}</span>
            <span className="pub-card__sep">•</span>
            <span className="pub-card__volume">{volume}</span>
            <span className="pub-card__date">{date}</span>
          </div>

          {/* Description */}
          <p className="pub-card__desc">{description}</p>

          {/* Tech tags */}
          {technologies && technologies.length > 0 && (
            <div className="pub-card__tags">
              {technologies.map((tech, i) => (
                <span key={i} className="pub-card__tag">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Actions / Links */}
          {(doi || link) && (
            <div className="pub-card__actions" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.8rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
              {link && (
                <a 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="pub-card__btn"
                >
                  View Publication
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              )}
              {doi && (
                <span className="pub-card__doi" style={{ fontSize: '0.82rem', color: 'var(--color-text-soft)', fontWeight: 500, wordBreak: 'break-all' }}>
                  DOI: {doi}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
