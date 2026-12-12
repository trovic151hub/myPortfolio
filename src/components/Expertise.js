import { useRef, useState } from "react";
import { LazyMotion, domAnimation, m } from "framer-motion";
import Reveal from "./Reveal";

const glide = { duration: 0.8, ease: [0.4, 0.08, 0.26, 1] };
const instant = { duration: 0 };
const panelGlide = { x: glide, opacity: { duration: 0.68, ease: "easeInOut" } };

const technologyImages = {
  React: "react",
  JavaScript: "javascript",
  "Tailwind CSS": "tailwind",
  TypeScript: "typescript",
  "Node.js": "node",
  Express: "express",
  Python: "python",
  PostgreSQL: "postgresql",
};

const services = [
  { title: "Frontend development", detail: "Responsive interfaces, product pages, and web dashboards.", image: "frontend-service" },
  { title: "Backend and API development", detail: "APIs, databases, and application logic.", image: "backend-service" },
  { title: "Full-stack applications", detail: "Web applications that connect the interface and the backend.", image: "fullstack-service" },
];

function currentTechnologies(skills, category) {
  const items = skills.find((skillGroup) => skillGroup.category === category)?.items ?? [];
  return items.slice(0, 4).map((title) => ({ title, image: technologyImages[title] }));
}

function ExpertiseMark({ image }) {
  return (
    <span className="expertise-mark" aria-hidden="true">
      {image && <img src={"/images/expertise/marks/" + image + ".webp"} alt="" width="96" height="96" />}
    </span>
  );
}

function Expertise({ skills, reducedMotion }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const tabs = [
    { name: "Frontend", tone: "sage", detail: "Tools for building responsive, interactive interfaces.", items: currentTechnologies(skills, "Frontend") },
    { name: "Backend", tone: "teal", detail: "Tools for the server, API, and data behind the interface.", items: currentTechnologies(skills, "Backend") },
    { name: "Services", tone: "olive", detail: "Ways I can help build your web application.", items: services },
  ];

  function navKey(event, index) {
    const shifts = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
    if (!Object.hasOwn(shifts, event.key)) return;
    event.preventDefault();
    const next = (shifts[event.key] + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <section id="expertise" className="layout expertise-section" aria-labelledby="expertise-heading">
      <Reveal className="expertise-heading">
        <div>
          <p className="section-eyebrow">Expertise</p>
          <h2 id="expertise-heading">Technologies <span>&amp; Services</span></h2>
        </div>
        <p>The tools I use and the work I can help you build.</p>
      </Reveal>
      <LazyMotion features={domAnimation} strict>
        <Reveal className="expertise-tabs" role="tablist" aria-label="Expertise categories" delay={0.08}>
          <div className="expertise-tab-track" aria-hidden="true">
            <m.span
              className="expertise-tab-indicator"
              initial={false}
              animate={{ x: (active * 100) + "%" }}
              transition={reducedMotion ? instant : glide}
            />
          </div>
          {tabs.map(({ name }, index) => (
            <button
              key={name} type="button" role="tab" id={"expertise-tab-" + index} aria-selected={index === active}
              aria-controls={"expertise-panel-" + index} tabIndex={index === active ? 0 : -1}
              ref={(element) => { refs.current[index] = element; }}
              onClick={() => setActive(index)} onKeyDown={(event) => navKey(event, index)}
            ><span>{name}</span></button>
          ))}
        </Reveal>
        <Reveal className="expertise-panels" delay={0.14}>
          {tabs.map(({ name, tone, detail, items }, index) => {
            const selected = index === active;
            const x = reducedMotion || selected ? 0 : Math.sign(index - active) * 42;

            return (
              <m.div
                key={name} className="expertise-panel" data-tone={tone} id={"expertise-panel-" + index} role="tabpanel"
                aria-labelledby={"expertise-tab-" + index} aria-hidden={!selected || undefined}
                inert={!selected || undefined} tabIndex={selected ? 0 : -1}
                initial={false}
                animate={{ x, opacity: selected ? 1 : 0 }}
                transition={reducedMotion ? instant : panelGlide}
              >
                <div className="expertise-panel-heading">
                  <div>
                    <h3>{name}</h3>
                    <p>{detail}</p>
                  </div>
                  <div className="expertise-heading-marks" aria-hidden="true">
                    {items.filter(({ image }) => image).map(({ title, image }) => (
                      <ExpertiseMark key={title} image={image} />
                    ))}
                  </div>
                </div>
                <ul className="expertise-rows">
                  {items.map(({ title, detail: description, image }) => (
                    <li key={title} className="expertise-row">
                      <ExpertiseMark image={image} />
                      <div className="expertise-row-copy">
                        <strong>{title}</strong>
                        <span className="expertise-row-bar" aria-hidden="true" />
                        {description && <p>{description}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </m.div>
            );
          })}
        </Reveal>
      </LazyMotion>
    </section>
  );
}

export default Expertise;
