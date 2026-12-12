import { ArrowUpRight, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";

export function WhatsAppLink({ number, floating = false }) {
  return (
    <a
      className={floating ? "whatsapp-float" : "contact-whatsapp"}
      href={"https://wa.me/" + number}
      target="_blank"
      rel="noreferrer"
      aria-label={floating ? "Open WhatsApp chat" : undefined}
      title={floating ? "Chat on WhatsApp" : undefined}
    >
      {floating ? <MessageCircle size={23} strokeWidth={2.15} fill="currentColor" aria-hidden="true" /> : (
        <>Prefer WhatsApp? Let’s chat <ArrowUpRight size={15} aria-hidden="true" /></>
      )}
    </a>
  );
}

function Contact({ developer }) {
  const { email, location, phone } = developer.contact;

  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = fields.get("project");
    const body = [
      "Hi Victor,",
      "",
      fields.get("brief"),
      "",
      fields.get("name"),
      "Email: " + fields.get("email"),
    ].join("\n");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  return (
    <section id="contact" className="contact-section layout" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <Reveal className="contact-heading">
          <p className="eyebrow">Start a project</p>
          <h2 id="contact-heading">Let’s build something your clients <span className="gradient-text">can trust</span></h2>
          <p>Share what you’re building, your timeline, and what you’d like the finished project to do.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-details" delay={0.06}>
            <div className="contact-detail"><span><Send size={20} aria-hidden="true" /></span><div><h3>Email</h3><a href={"mailto:" + email}>{email}</a></div></div>
            <div className="contact-detail"><span><MapPin size={20} aria-hidden="true" /></span><div><h3>Location</h3><p>{location}</p></div></div>
            <div className="contact-detail"><span><Phone size={20} aria-hidden="true" /></span><div><h3>Phone</h3><a href={"tel:" + phone.replace(/\s+/g, "")}>{phone}</a></div></div>
            <WhatsAppLink number={developer.socials.whatsapp} />
          </Reveal>
          <Reveal as="form" className="contact-form" aria-label="Project brief" onSubmit={openDraft} delay={0.14}>
            <input type="text" name="name" autoComplete="name" aria-label="Your name" placeholder="Your name" required />
            <input type="email" name="email" autoComplete="email" aria-label="Business email" placeholder="Business email" required />
            <input type="text" name="project" className="form-wide" aria-label="Project type" placeholder="Project type (website, dashboard, app…)" required />
            <textarea name="brief" className="form-wide" aria-label="Project details" placeholder="Tell me what success looks like for this project." rows={5} required />
            <button type="submit" className="form-wide contact-submit">Open project brief in email</button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
