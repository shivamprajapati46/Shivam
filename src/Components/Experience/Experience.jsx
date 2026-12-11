import "./Experience.css";

const EXPERIENCES = [
  {
    company: "C-Zentrix",
    role: "Full Stack Developer",
    period: "Nov 2025 – Present",
    location: "India",
    points: [
      "Developed NestJS REST APIs integrating social media, email, live chat, voice, and video channels.",
      "Optimized NestJS APIs and MySQL queries, reducing response times by 69.2% with service logging and monitoring.",
      "Built REST API integrations, custom filters, and Excel bulk-upload workflows across ERP modules.",
      "Implemented real-time communication with Socket.IO and event-driven webhook integrations.",
    ],
    stack: "NestJS · TypeScript · MySQL · Socket.IO · Webhooks",
  },
  {
    company: "Ojasvin Group",
    role: "Full Stack Developer",
    period: "Sep 2025 – Oct 2025",
    location: "India",
    points: [
      "Collaborated with design teams to deliver user-focused features and improve website performance by 30%.",
      "Integrated Razorpay Payment Gateway for subscription plans and secure online payments.",
      "Implemented secure user authentication and deployed production builds on AWS with CI/CD pipelines.",
    ],
    stack: "Node.js · React.js · Razorpay · AWS · CI/CD",
  },
  {
    company: "Explorin",
    role: "Web Developer Intern",
    period: "Jul 2024 – Dec 2024",
    location: "India",
    points: [
      "Developed responsive UI using React.js and Redux, achieving 40% faster load times.",
      "Built reusable React.js components and optimized Node.js APIs, improving system efficiency by 25%.",
      "Optimized MongoDB queries and database schemas, reducing database latency by 35%.",
    ],
    stack: "React.js · Redux · Node.js · MongoDB",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience section-container reveal">
      <div className="section-header">
        <span className="section-eyebrow">02 / Experience</span>
        <h2 className="section-heading">Work History</h2>
      </div>

      <div className="exp-list">
        {EXPERIENCES.map((exp) => (
          <article key={`${exp.company}-${exp.period}`} className="exp-row">
            <div className="exp-left">
              <div className="exp-period">{exp.period}</div>
              <div className="exp-company">{exp.company}</div>
              <div className="exp-location">{exp.location}</div>
            </div>

            <div className="exp-right">
              <h3 className="exp-role">{exp.role}</h3>
              <ul className="exp-points">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="exp-stack">{exp.stack}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
