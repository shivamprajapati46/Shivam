import { useState } from "react";
import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");

    try {
      const formData = new FormData(event.target);
      formData.append("access_key", "80cb9aa6-31d4-4d46-9135-426e3fbce541");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        event.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact section-container reveal">
      <div className="section-header">
        <span className="section-eyebrow">04 / Contact</span>
        <h2 className="section-heading">Get in Touch</h2>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h3 className="contact-lead-heading">Let&apos;s talk</h3>
          <p className="contact-lead-copy">
            I&apos;m open to full-time roles and select freelance projects. Feel
            free to reach out—I&apos;ll get back to you promptly.
          </p>

          <div className="contact-details">
            <a
              href="mailto:shivamprajapati.code@gmail.com"
              className="contact-detail"
            >
              <img src={mail_icon} alt="" />
              <span>shivamprajapati.code@gmail.com</span>
            </a>
            <a href="tel:+918445053254" className="contact-detail">
              <img src={call_icon} alt="" />
              <span>+91-84450-53254</span>
            </a>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <span>Gurgaon, Haryana, India</span>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="contact-right">
          <div className="contact-field">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="msg">Message</label>
            <textarea
              name="message"
              rows="6"
              id="msg"
              placeholder="Tell me about your project or role..."
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="contact-feedback is-success" role="status">
              Message sent successfully! I&apos;ll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="contact-feedback is-error" role="alert">
              Something went wrong. Please email me directly at
              shivamprajapati.code@gmail.com.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
