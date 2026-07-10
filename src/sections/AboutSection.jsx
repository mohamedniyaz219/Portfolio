import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SectionHeading from "../components/SectionHeading.jsx";
import FadeInUp from "../components/FadeInUp.jsx";
import TerminalAbout from "../components/TerminalAbout.jsx";
import aiMarketingLottie from "../assets/lottie/Blogging Black & White.lottie?url";

export default function AboutSection({ aboutRef, showAboutAnim }) {
  return (
    <section id="about" ref={aboutRef} className="section container">
      <div className="about-grid">
        <div>
          <SectionHeading>About Me</SectionHeading>
          <FadeInUp as="div" className="about-animation" delay={120}>
            {showAboutAnim && (
              <DotLottieReact
                src={aiMarketingLottie}
                loop
                autoplay
                style={{ width: "min(520px, 90vw)" }}
              />
            )}
          </FadeInUp>
        </div>
        <FadeInUp as="div" delay={240}>
          {showAboutAnim && (
            <TerminalAbout
              lines={[
                "I am a passionate Junior AI Engineer with a strong foundation in machine learning, generative AI, and software development. Having successfully completed my academic coursework and gained over a year of hands-on experience in the software engineering field, I am driven by the challenge of building intelligent, scalable solutions that solve complex real-world problems. My goal is to join a forward-thinking organization where I can contribute my skills to innovative AI initiatives and continue to grow my expertise in the rapidly evolving field of artificial intelligence.",
              ]}
            />
          )}
        </FadeInUp>
      </div>
    </section>
  );
}
