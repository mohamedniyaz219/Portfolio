import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import FadeInUp from "../components/FadeInUp.jsx";
import CertificateCard from "../components/CertificateCard.jsx";

export default function CertificationsSection({ certifications }) {
  const [showAll, setShowAll] = useState(false);
  
  const displayedCertifications = showAll ? certifications : certifications.slice(0, 4);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading>My Certifications</SectionHeading>
        <FadeInUp as="p" className="certs-lead" delay={120}>
          Professional certifications that demonstrate my expertise and
          commitment to continuous learning. Hover over each certificate to see
          more details.
        </FadeInUp>
        <div className="certs-grid">
          {displayedCertifications.map((c, idx) => (
            <FadeInUp key={idx} as="div" delay={idx * 90}>
              <CertificateCard {...c} />
            </FadeInUp>
          ))}
        </div>
        {certifications.length > 4 && (
          <FadeInUp as="div" className="text-center" delay={100} style={{ marginTop: '2.5rem' }}>
            <button 
              className="btn btn-outline" 
              onClick={() => setShowAll(!showAll)}
              style={{ borderRadius: '99px', padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
            >
              {showAll ? "Show Less" : "View More"}
            </button>
          </FadeInUp>
        )}
      </div>
    </section>
  );
}
