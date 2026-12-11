import AnchorLink from "react-anchor-link-smooth-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import profile_img from "../../assets/self.jpg";
import resume from "../../assets/Shivam_Prajapati_SDE.pdf";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero section-container">
      <div className="hero-content">
        <p className="hero-kicker">Software Engineer • Gurgaon, India</p>

        <h1 className="hero-title">
          Shivam Prajapati.
          <span className="hero-title-sub">
            Building reliable backend systems &amp; web products.
          </span>
        </h1>

        <p className="hero-subtitle">
          Software Engineer with 2 years of experience working with Node.js,
          NestJS, TypeScript, React.js, MySQL, and Redis—focused on clean API
          design, database performance, and production stability.
        </p>

        <div className="hero-action">
          <AnchorLink className="hero-connect" offset={72} href="#contact">
            Get in touch
          </AnchorLink>
          <a
            href={resume}
            download="Shivam_Prajapati_SDE.pdf"
            className="hero-resume"
          >
            Download Resume
          </a>
        </div>

        <div className="hero-links" aria-label="Developer profiles">
          <a
            href="https://github.com/shivamprajapati46/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/shivam-prajapati-87260723b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://leetcode.com/u/Shivamprajapati46/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiLeetcode />
            <span>LeetCode</span>
          </a>
        </div>
      </div>

      <div className="hero-portrait-wrap">
        <img
          src={profile_img}
          alt="Shivam Prajapati"
          className="hero-portrait"
        />
        <div className="hero-portrait-caption">
          <span>2 yrs experience</span>
          <span>B.Tech CS • A.K.T.U.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
