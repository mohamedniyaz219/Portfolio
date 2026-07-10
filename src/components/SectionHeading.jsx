import ScrollFloat from "./ScrollFloat.jsx";

export default function SectionHeading({ children, className = "", style = {}, as = "h2" }) {
  return (
    <div className={`section-heading animate__animated animate__fadeInUp ${className}`} style={style}>
      <ScrollFloat
        as={as}
        scrollStart="top bottom"
        scrub={false}
        once
        toggleActions="play none none none"
        animationDuration={0.7}
        stagger={0.06}
        textClassName=""
      >
        {children}
      </ScrollFloat>
    </div>
  );
}
