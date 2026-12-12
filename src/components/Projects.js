import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" aria-label={"Live demo for " + (project.name || project.title)}>
          Live demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={"Source code for " + (project.name || project.title)}>
          Source code <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectCredits({ role, collaborators }) {
  if (!role && !collaborators?.length) return null;

  return (
    <dl className="project-credits">
      {role && <div><dt>My role</dt><dd>{role}</dd></div>}
      {collaborators?.length > 0 && (
        <div>
          <dt>Collaborators</dt>
          <dd>
            <ul>
              {collaborators.map(({ name, url }) => (
                <li key={name}>{url ? <a href={url} target="_blank" rel="noreferrer">{name}</a> : name}</li>
              ))}
            </ul>
          </dd>
        </div>
      )}
    </dl>
  );
}

function ProjectPreview({ preview }) {
  return (
    <div className="project-preview">
      <img src={preview.src} alt={preview.alt} width="1120" height="750" loading="lazy" />
    </div>
  );
}

function ProjectCard({ project, spread = false, decorative = false }) {
  const name = project.name || project.title;
  const highlights = project.highlights ?? [];

  return (
    <article
      id={decorative ? undefined : "project-" + project.id}
      className={spread ? "project-card project-featured" : "project-card"}
    >
      {!spread && project.preview && <ProjectPreview preview={project.preview} />}
      <div className="project-info">
        {project.category && <p className="eyebrow project-category">{project.category}</p>}
        <h3>{name}</h3>
        <p className="project-description">{project.description}</p>
        <ProjectCredits role={project.role} collaborators={project.collaborators} />
        <ul className="project-tech" aria-label="Technologies">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <ProjectLinks project={project} />
      </div>
      {spread && (project.preview || highlights.length > 0) && (
        <div className="feature-media">
          {project.preview && <ProjectPreview preview={project.preview} />}
          {highlights.length > 0 && (
            <div className="feature-detail">
              <h4>What it does</h4>
              <ul>
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function ProjectBook({ projects }) {
  const [page, setPage] = useState({});
  const swipe = useRef(null);
  const index = Math.max(0, projects.findIndex((project) => project.id === page.id));
  const current = projects[index];

  function turnTo(nextIndex) {
    const next = projects[nextIndex];
    if (!next || nextIndex === index) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setPage({
      id: next.id,
      outgoing: reducedMotion ? null : current,
      backward: nextIndex < index,
    });
  }

  return (
    <Reveal
      className="project-book"
      delay={0.1}
      role="group"
      aria-label="Project flipbook"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        turnTo(index + (event.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <div
        className="project-book-stage"
        onPointerDown={(event) => {
          if (event.pointerType !== "touch" || event.target.closest("a, button")) return;
          swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
        }}
        onPointerCancel={() => { swipe.current = null; }}
        onPointerUp={(event) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || event.pointerId !== start.id) return;
          const x = event.clientX - start.x;
          const y = event.clientY - start.y;
          if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.25) {
            turnTo(index + (x < 0 ? 1 : -1));
          }
        }}
      >
        <ProjectCard project={current} spread />
        {page.outgoing && (
          <div
            key={page.outgoing.id + "-" + current.id}
            className={page.backward ? "project-turn project-turn-back" : "project-turn"}
            aria-hidden="true"
            inert
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) {
                setPage((state) => ({ ...state, outgoing: null }));
              }
            }}
          >
            <div className="project-turn-front">
              <ProjectCard project={page.outgoing} spread decorative />
            </div>
            <div className="project-turn-backside" />
          </div>
        )}
      </div>
      {projects.length > 1 && (
        <div className="project-book-controls">
          <button type="button" onClick={() => turnTo(index - 1)} disabled={index === 0} aria-label="Previous project">
            <ArrowLeft size={17} aria-hidden="true" /> <span>Previous</span>
          </button>
          <p aria-live="polite" aria-atomic="true">{index + 1} / {projects.length} <span>{current.name || current.title}</span></p>
          <button
            type="button"
            onClick={() => turnTo(index + 1)}
            disabled={index === projects.length - 1}
            aria-label="Next project"
          >
            <span>Next</span> <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </Reveal>
  );
}

function Projects({ projects, featured }) {
  const liveProjects = projects.filter((project) => !project.comingSoon && project !== featured);
  const bookProjects = featured ? [featured, ...liveProjects] : liveProjects;
  const upcomingProjects = projects.filter((project) => project.comingSoon);

  return (
    <section id="projects" className="work-section" aria-labelledby="work-heading">
      <div className="layout">
        <Reveal className="work-heading">
          <h2 id="work-heading">Selected work<span>.</span></h2>
        </Reveal>
        {bookProjects.length > 0 && <ProjectBook projects={bookProjects} />}
        {upcomingProjects.length > 0 && (
          <Reveal as="details" className="upcoming-projects">
            <summary>
              Coming soon <span className="upcoming-count">({upcomingProjects.length})</span>
              <ChevronDown size={19} aria-hidden="true" />
            </summary>
            <div className="project-grid">
              {upcomingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export default Projects;
