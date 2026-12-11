import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import mywork_data from "../../assets/mywork_data";
import arrow_icon from "../../assets/arrow_icon.svg";
import "./MyWork.css";

const MyWork = () => {
  return (
    <section id="work" className="mywork section-container reveal">
      <div className="section-header">
        <span className="section-eyebrow">03 / Projects</span>
        <h2 className="section-heading">Selected Work</h2>
      </div>

      <div className="mywork-container">
        {mywork_data.map((work, index) => (
          <article key={work.w_no} className="mywork-card">
            <div className="mywork-card-top">
              <span className="mywork-badge">{work.w_badge}</span>
              <span className="mywork-index">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="mywork-body">
              <h3 className="mywork-name">{work.w_name}</h3>
              <p className="mywork-summary">{work.w_summary}</p>

              <ul className="mywork-highlights">
                {work.w_highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mywork-bottom">
              <div className="mywork-stack">
                {work.w_stack.map((tech) => (
                  <span key={tech} className="mywork-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mywork-links">
                {work.w_live && (
                  <a
                    href={work.w_live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mywork-link is-live"
                  >
                    <span>Live Demo</span>
                    <FaExternalLinkAlt />
                  </a>
                )}
                {work.w_github && (
                  <a
                    href={work.w_github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mywork-link"
                  >
                    <FaGithub />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mywork-footer">
        <a
          href="https://github.com/shivamprajapati46/"
          target="_blank"
          rel="noopener noreferrer"
          className="mywork-showmore"
        >
          <span>Explore All Repositories on GitHub</span>
          <img src={arrow_icon} alt="" />
        </a>
      </div>
    </section>
  );
};

export default MyWork;
