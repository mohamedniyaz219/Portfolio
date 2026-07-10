import Globe from "../components/Globe.jsx";
import FadeInUp from "../components/FadeInUp.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const countries = [
  {
    name: "India",
    flag: "🇮🇳",
    description:
      "Built full-stack SaaS applications, AI/ML integrations, and enterprise-grade solutions for clients across the Indian market.",
    location: [20.59, 78.96],
  },
  {
    name: "United Arab Emirates",
    flag: "🇦🇪",
    description:
      "Delivered scalable web platforms and digital solutions for businesses operating in the UAE's fast-growing tech ecosystem.",
    location: [23.42, 53.85],
  },
  {
    name: "United States",
    flag: "🇺🇸",
    description:
      "Collaborated with US-based teams on modern web applications, leveraging cutting-edge frameworks and cloud infrastructure.",
    location: [37.09, -95.71],
  },
  {
    name: "Saudi Arabia",
    flag: "🇸🇦",
    description:
      "Developed digital solutions for Saudi clients, supporting the Kingdom's Vision 2030 digital transformation initiatives.",
    location: [23.89, 45.08],
  },
];

const markers = countries.map((c, i) => ({
  id: c.name.toLowerCase().replace(/\s+/g, "-"),
  location: c.location,
  label: c.name,
}));

const arcs = [
  { id: "arc-india-uae", from: [20.59, 78.96], to: [23.42, 53.85] },
  { id: "arc-india-us", from: [20.59, 78.96], to: [37.09, -95.71] },
  { id: "arc-uae-us", from: [23.42, 53.85], to: [37.09, -95.71] },
  { id: "arc-india-saudi", from: [20.59, 78.96], to: [23.89, 45.08] },
  { id: "arc-saudi-us", from: [23.89, 45.08], to: [37.09, -95.71] },
];

export default function WorksSection() {
  return (
    <section id="works" className="section works-section">
      <div className="container">
        <SectionHeading style={{ marginBottom: "0.5rem" }}>
          Global Reach
        </SectionHeading>
        <FadeInUp delay={100}>
          <p
            style={{
              color: "var(--color-text-soft)",
              maxWidth: 620,
              margin: "0 0 2.5rem 0",
              fontSize: "1.05rem",
            }}
          >
            I've had the privilege of working with clients across multiple
            countries, delivering impactful digital solutions worldwide.
          </p>
        </FadeInUp>

        <div className="works-grid">
          <FadeInUp delay={200}>
            <div className="works-globe-col">
              <Globe markers={markers} arcs={arcs} />
            </div>
          </FadeInUp>

          <div className="works-info-col">
            {countries.map((country, idx) => (
              <FadeInUp key={country.name} delay={300 + idx * 150}>
                <div className="works-country-card">
                  <div className="works-country-header">
                    <span className="works-country-flag">{country.flag}</span>
                    <h3 className="works-country-name">{country.name}</h3>
                  </div>
                  <p className="works-country-desc">{country.description}</p>
                </div>
              </FadeInUp>
            ))}

            <FadeInUp delay={750}>
              <div className="works-stat-row">
                <div className="works-stat">
                  <span className="works-stat-number">4</span>
                  <span className="works-stat-label">Countries</span>
                </div>
                <div className="works-stat">
                  <span className="works-stat-number">10+</span>
                  <span className="works-stat-label">Clients</span>
                </div>
                <div className="works-stat">
                  <span className="works-stat-number">1.5+</span>
                  <span className="works-stat-label">Years</span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
}
