import { Braces, Layers, Laptop, Server } from "lucide-react";
import avatar from "../assets/avatar.jpg";
import Reveal from "./Reveal";

function About({ developer, projectCount }) {
  const details = [
    { icon: Layers, value: projectCount ?? 0, label: "Projects with live demos", href: "#projects" },
    { icon: Laptop, value: "Frontend", label: "Responsive web interfaces", href: "#expertise" },
    { icon: Braces, value: "Full stack", label: "From interface to API", href: "#expertise" },
    { icon: Server, value: "Backend", label: "APIs and databases", href: "#expertise" },
  ];

  return (
    <section id="about" className="about-section layout" aria-labelledby="about-heading">
      <div className="about-inner">
        <Reveal as="p" className="section-eyebrow">About</Reveal>
        <div className="about-grid">
          <Reveal className="about-copy">
            <h2 id="about-heading" className="gradient-text">Hi, I’m {developer.name}<span aria-hidden="true">|</span></h2>
            <h3>A Full Stack Developer</h3>
            <p>
              I build web applications across the frontend and backend. My work includes
              a hospital management platform, an online storefront, and a task planner.
              I like working on the whole experience, from how people move through an
              interface to how the application handles their data.
            </p>
          </Reveal>
          <Reveal className="about-photo" delay={0.12}>
            <img src={avatar} alt={developer.name} width="810" height="1080" loading="lazy" />
          </Reveal>
        </div>
        <div className="about-details">
          {details.map(({ icon: Icon, value, label, href }, index) => (
            <Reveal as="a" key={label} href={href} className="about-detail" delay={(index % 2) * 0.1}>
              <span className="about-detail-icon"><Icon size={19} aria-hidden="true" /></span>
              <strong>{value}</strong>
              <span>{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
