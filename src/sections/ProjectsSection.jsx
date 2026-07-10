import SectionHeading from "../components/SectionHeading.jsx";
import FadeInUp from "../components/FadeInUp.jsx";
import { FaExternalLinkAlt, FaCodeBranch } from "react-icons/fa";

export default function ProjectsSection({ projects, tagIconMap, tagColorMap }) {
  return (
    <section id="projects" className="section container">
      <SectionHeading>Featured Projects</SectionHeading>
      <div className="projects-grid">
        {projects.map((proj, idx) => (
          <FadeInUp
            key={idx}
            as="div"
            className="project-card"
            delay={idx * 80}
          >
            {/* Image */}
            <div className="project-media">
              {proj.image ? (
                <img
                  src={proj.image}
                  alt={`${proj.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/640x480?text=No+Image";
                    e.currentTarget.onerror = null;
                  }}
                />
              ) : (
                <span>Image</span>
              )}
            </div>

            {/* Info bar */}
            <div className="project-info">
              <h3 className="project-title">{proj.title}</h3>
              <div className="project-tags">
                {proj.tags.map((tag, i) => {
                  const IconComp = tagIconMap[tag] || null;
                  const brand = tagColorMap[tag];
                  const iconColor = brand || undefined;
                  return (
                    <span key={i} className="tag tag--icon" title={tag}>
                      {IconComp ? (
                        <IconComp size={16} color={iconColor} />
                      ) : (
                        tag
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Hover overlay */}
            <div className="project-overlay">
              <h3 className="project-overlay__title">{proj.title}</h3>
              <p className="project-overlay__desc">{proj.desc}</p>
              <div className="project-overlay__actions">
                {proj.demo && (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener"
                    className="project-overlay__btn"
                  >
                    Live Demo <FaExternalLinkAlt size={13} />
                  </a>
                )}
                {proj.code && (
                  <a
                    href={proj.code}
                    target="_blank"
                    rel="noopener"
                    className="project-overlay__btn"
                  >
                    View Code <FaCodeBranch size={13} />
                  </a>
                )}
              </div>
            </div>
          </FadeInUp>
        ))}
      </div>
    </section>
  );
}
