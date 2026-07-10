import React, { useMemo } from "react";

export default function CertificateCard({
  title,
  issuer,
  year,
  image,
  link,
}) {
  const a11yLabel = useMemo(
    () => `${title} by ${issuer}, issued ${year}`,
    [title, issuer, year]
  );

  const content = (
    <>
      <div className="cert-media">
        {image ? (
          <img src={image} alt={`${title} certificate`} loading="lazy" />
        ) : (
          <div className="cert-media__ph">Certificate</div>
        )}
      </div>

      <div className="cert-meta">
        <div className="cert-title">{title}</div>
        <div className="cert-row">
          <div className="cert-issuer">{issuer}</div>
          <div className="cert-year">{year}</div>
        </div>
      </div>
    </>
  );

  if (link) {
    return (
      <a
        className="cert-card neumorphic-cert"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${a11yLabel}. Open certificate in a new tab.`}
      >
        {content}
      </a>
    );
  }

  return (
    <article
      className="cert-card neumorphic-cert"
      tabIndex={0}
      aria-label={a11yLabel}
    >
      {content}
    </article>
  );
}
