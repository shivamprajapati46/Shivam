import AnchorLink from "react-anchor-link-smooth-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <AnchorLink href="#home" className="footer-wordmark">
              Shivam<span className="brand-dot">.</span>
            </AnchorLink>
            <p className="footer-tagline">
              Software Engineer • Node.js, NestJS &amp; React.js
            </p>
          </div>

          <div className="social-links" aria-label="Social links">
            <a
              href="https://github.com/shivamprajapati46/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/shivam-prajapati-87260723b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://leetcode.com/u/Shivamprajapati46/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
            >
              <SiLeetcode />
            </a>
            <a
              href="mailto:shivamprajapati.code@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; 2026 Shivam Prajapati. All rights reserved.
          </p>
          <div className="footer-nav">
            <AnchorLink href="#home">Home</AnchorLink>
            <AnchorLink offset={72} href="#about">
              About
            </AnchorLink>
            <AnchorLink offset={72} href="#experience">
              Experience
            </AnchorLink>
            <AnchorLink offset={72} href="#work">
              Projects
            </AnchorLink>
            <AnchorLink offset={72} href="#contact">
              Contact
            </AnchorLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
