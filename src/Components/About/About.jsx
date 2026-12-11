import { FaExternalLinkAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "./About.css";

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: "JavaScript, TypeScript, C++, SQL",
  },
  {
    label: "Frontend",
    items: "React.js, Redux, Tailwind CSS, Bootstrap, Material UI",
  },
  {
    label: "Backend & Real-Time",
    items: "Node.js, NestJS, Express.js, REST APIs, Socket.IO, WebSockets, Webhooks",
  },
  {
    label: "Databases & Messaging",
    items: "MySQL, MongoDB, Redis, RabbitMQ",
  },
  {
    label: "Cloud, DevOps & Security",
    items: "Docker, Nginx, AWS, CI/CD, Git, JWT, OAuth 2.0, Microservices",
  },
];

const About = () => {
  return (
    <section id="about" className="about section-container reveal">
      <div className="section-header">
        <span className="section-eyebrow">01 / About</span>
        <h2 className="section-heading">Background &amp; Stack</h2>
      </div>

      <div className="about-grid">
        <div className="about-bio-col">
          <div className="about-para">
            <p>
              I am a Software Engineer with 2 years of experience building and
              maintaining scalable backend applications and responsive UIs using
              Node.js, NestJS, Express.js, TypeScript, and React.js.
            </p>
            <p>
              My focus areas include RESTful API design, multi-tenant
              architecture, MySQL &amp; MongoDB query optimization, Redis caching,
              and reliable AWS deployments.
            </p>
          </div>

          <div className="about-meta-list">
            <div className="about-meta-item">
              <span className="about-meta-label">Education</span>
              <span className="about-meta-val">
                B.Tech in Computer Science — A.K.T.U. (2021 – 2025)
              </span>
            </div>

            <div className="about-meta-item">
              <span className="about-meta-label">Problem Solving</span>
              <a
                href="https://leetcode.com/u/Shivamprajapati46/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-leetcode-link"
              >
                <SiLeetcode className="about-leetcode-icon" />
                <span>leetcode.com/u/Shivamprajapati46</span>
                <FaExternalLinkAlt className="about-leetcode-arrow" />
              </a>
            </div>
          </div>
        </div>

        <div className="about-skills-col">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="about-skill-row">
              <span className="about-skill-cat">{group.label}</span>
              <span className="about-skill-items">{group.items}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
