import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, animate, domAnimation, m, useIsPresent, useMotionValue } from "framer-motion";
import { Download, Pause, Play } from "lucide-react";

const secondsPerSlide = 7.5;
const easeOut = [0.22, 1, 0.36, 1];

const slides = [
  {
    title: "Building full-stack web applications",
    text: "I build modern web applications that bring together clear interfaces, reliable APIs, and the data behind them.",
    image: "/images/original-hero.webp",
    label: "View my work",
    href: "#projects",
  },
  {
    title: "From interface to API",
    text: "I work across the stack, from responsive frontends to backend services and databases.",
    image: "/images/obsidian-helix.webp",
    label: "Explore my expertise",
    href: "#expertise",
  },
  {
    title: "Let’s build something together",
    text: "Tell me what you’re trying to build and where you need help.",
    image: "/images/afterhours-hero.webp",
    label: "Get in touch",
    href: "#contact",
  },
];

function SlideCopy({ slide, index, reducedMotion }) {
  const isPresent = useIsPresent();

  return (
    <m.div
      className="hero-copy"
      role="group"
      aria-roledescription="slide"
      aria-label={(index + 1) + " of " + slides.length}
      aria-hidden={!isPresent || undefined}
      inert={!isPresent || undefined}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -8, transition: { duration: reducedMotion ? 0 : 0.26 } }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: easeOut }}
    >
      <h2>{slide.title}</h2>
      <p>{slide.text}</p>
      <div className="hero-actions">
        <a className="button button-primary" href={slide.href}>{slide.label}</a>
        <a className="button button-outline" href="/Ogedengbe_Victor_CV.pdf" download="Victor-Adeyimika-CV.pdf">
          Download CV <Download size={16} aria-hidden="true" />
        </a>
      </div>
    </m.div>
  );
}

function PortfolioHero({ introComplete, reducedMotion }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [hovered, setHovered] = useState(false);
  const swipeStart = useRef(null);
  const progress = useMotionValue(0);
  const heroReady = introComplete || reducedMotion;

  useEffect(() => {
    if (!introComplete || !playing || hovered) return;
    const playback = animate(progress, 1, {
      duration: secondsPerSlide * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        progress.set(0);
        setActive((index) => (index + 1) % slides.length);
      },
    });
    return () => playback.stop();
  }, [active, hovered, introComplete, playing, progress]);

  useEffect(() => {
    if (reducedMotion) setPlaying(false);
  }, [reducedMotion]);

  function select(index) {
    const next = (index + slides.length) % slides.length;
    setPlaying(false);
    if (next !== active) {
      progress.set(0);
      setActive(next);
    }
  }

  return (
    <section
      id="home"
      className="hero layout"
      aria-label="Introduction"
      aria-roledescription="carousel"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={(event) => {
        if (!event.target.closest(".hero-playback")) setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        select(active + (event.key === "ArrowRight" ? 1 : -1));
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "touch" || event.target.closest("a, button")) return;
        swipeStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
      }}
      onPointerCancel={() => { swipeStart.current = null; }}
      onPointerUp={(event) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start || start.id !== event.pointerId) return;
        const x = event.clientX - start.x;
        const y = event.clientY - start.y;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.25) select(active + (x < 0 ? 1 : -1));
      }}
    >
      <LazyMotion features={domAnimation} strict>
        <div className="hero-backdrop" aria-hidden="true">
          {slides.map(({ image }, index) => (
            <m.img
              key={image} src={image} alt="" className={index === active ? "hero-image is-active" : "hero-image"}
              initial={false} animate={{ opacity: index === active ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, ease: "easeInOut" }}
              fetchPriority={index === 0 ? "high" : "low"}
            />
          ))}
        </div>
        <m.div
          className="hero-content page-reveal"
          aria-live={playing ? "off" : "polite"}
          initial={false}
          animate={{ opacity: heroReady ? 1 : 0.72, y: heroReady ? 0 : 16 }}
          transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.36, 0.12, 0.24, 1] }}
        >
          <AnimatePresence initial={false}>
            <SlideCopy key={slides[active].title} slide={slides[active]} index={active} reducedMotion={reducedMotion} />
          </AnimatePresence>
        </m.div>
        <div className="hero-controls" role="group" aria-label="Slide controls">
          <div className="hero-dots">
            {slides.map(({ title }, index) => (
              <button key={title} type="button" aria-label={"Slide " + (index + 1) + ": " + title}
                aria-pressed={active === index} onClick={() => select(index)}
              >
                <m.span className="hero-dot" aria-hidden="true" initial={false}
                  animate={{ width: active === index ? "3rem" : "1rem" }}
                  transition={{ duration: reducedMotion ? 0 : 0.3, ease: easeOut }}
                >
                  {active === index && !reducedMotion && <m.span className="hero-dot-progress" style={{ scaleX: progress }} />}
                </m.span>
              </button>
            ))}
          </div>
          <button type="button" className="hero-playback" onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        </div>
      </LazyMotion>
    </section>
  );
}

export default PortfolioHero;
