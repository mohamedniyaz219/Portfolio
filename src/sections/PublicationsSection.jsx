import SectionHeading from "../components/SectionHeading.jsx";
import FadeInUp from "../components/FadeInUp.jsx";
import PublicationCard from "../components/PublicationCard.jsx";

export default function PublicationsSection({ publications }) {
  return (
    <section id="publications" className="section pub-section">
      <div className="container">
        <SectionHeading>
          Publications
        </SectionHeading>
        <FadeInUp
          as="p"
          className="mb-4"
          delay={120}
          style={{ color: "var(--color-text-soft)" }}
        >
          My published research and academic contributions.
        </FadeInUp>
        <div className="pub-grid">
          {publications.map((pub, idx) => (
            <FadeInUp key={idx} as="div" delay={idx * 90}>
              <PublicationCard {...pub} />
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
