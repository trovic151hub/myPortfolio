import { useEffect, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, House, Mail, PanelLeft, UserRound } from "lucide-react";
import About from "./components/About";
import Contact, { WhatsAppLink } from "./components/Contact";
import Expertise from "./components/Expertise";
import PortfolioHero from "./components/PortfolioHero";
import Projects from "./components/Projects";
import Reveal from "./components/Reveal";
import { MOCK_DATA } from "./lib/data";
import useScrollPosition from "./lib/useScrollPosition";
import "./App.css";

const { developer, projects, skills } = MOCK_DATA;

const navigation = [
  { label: "Home", href: "#home", icon: House },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Work", href: "#projects", icon: Briefcase },
  { label: "Contact", href: "#contact", icon: Mail },
];

const sidebarGlide = { duration: 0.65, ease: [0.4, 0.08, 0.26, 1] };
const instant = { duration: 0 };

function VictorMark() {
  return <span className="victor-mark" aria-hidden="true">VA<span>.</span></span>;
}

function Header({ collapsed, reducedMotion, onToggle }) {
  const [activeSection, setActiveSection] = useState("#home");
  const activeIndex = navigation.findIndex(({ href }) => href === activeSection);

  useEffect(() => {
    const sections = [
      ...navigation.slice(0, 2),
      { href: "#expertise", chapter: "#about" },
      ...navigation.slice(2),
    ].map(({ href, chapter }) => ({
      href: chapter || href,
      element: document.getElementById(href.slice(1)),
    })).reverse();

    function updateActiveSection() {
      const threshold = Math.min(window.innerHeight / 3, 180);
      const visible = sections.find(({ element }) => element?.getBoundingClientRect().top <= threshold);
      setActiveSection(visible?.href ?? "#home");
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="site-header" id="site-sidebar">
      <div className="rail-top">
        <a href="#home" className="brand-symbol" aria-label="Victor Adeyimika home">
          <VictorMark />
        </a>
        <button
          type="button"
          className="rail-toggle"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          aria-controls="site-sidebar"
          onClick={onToggle}
        >
          <PanelLeft size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="site-wordmark" aria-hidden={collapsed || undefined}>
        <span>DEV VICTOR</span>
        <small>Full-stack web development</small>
      </div>
      <a className="mobile-wordmark" href="#home" aria-label="Victor Adeyimika home">DEV VICTOR</a>
      <nav id="site-navigation" className="site-nav" aria-label="Main navigation">
        <m.span
          className="site-nav-indicator"
          aria-hidden="true"
          initial={false}
          animate={{ "--nav-position": activeIndex }}
          transition={reducedMotion ? instant : sidebarGlide}
        />
        {navigation.map(({ label, href, icon: Icon }) => (
          <a key={href} href={href} aria-label={label} title={label}
            aria-current={activeSection === href ? "location" : undefined}
          >
            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="layout site-footer">
      <Reveal className="footer-cta">
        <div>
          <h2>Have something you’d like to build?</h2>
          <p>Tell me about your project and I’ll help you figure out the next step.</p>
        </div>
        <a className="button button-light" href="#contact">Start a conversation <ArrowRight size={18} aria-hidden="true" /></a>
      </Reveal>
      <Reveal className="footer-body" delay={0.1}>
        <div className="footer-identity">
          <a className="footer-brand" href="#home"><VictorMark /> DEV VICTOR</a>
          <p>Full-stack web development for projects that need a clear interface and a reliable backend.</p>
          <div className="footer-socials">
            <a href={developer.socials.twitter} target="_blank" rel="noreferrer">X</a>
            <a href={developer.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={developer.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <h3>Navigation</h3>
          <a href="#projects">Work</a>
          <a href="#expertise">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </Reveal>
      <p className="copyright">© {new Date().getFullYear()} {developer.name}</p>
    </footer>
  );
}

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const [introComplete, setIntroComplete] = useState(reducedMotion);
  const featured = projects.find((project) => project.featured && !project.comingSoon);

  useScrollPosition();

  useEffect(() => {
    if (reducedMotion) setIntroComplete(true);
  }, [reducedMotion]);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        className="portfolio-shell"
        initial={false}
        animate={{ "--sidebar-expand": sidebarCollapsed ? 0 : 1 }}
        transition={reducedMotion ? instant : sidebarGlide}
      >
        <a className="skip-link" href="#main-content">Skip to content</a>
        {!introComplete && !reducedMotion && (
          <div className="signal-opening" aria-hidden="true" onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setIntroComplete(true);
          }}>
            <div className="signal-pane signal-pane-top">
              <div className="signal-opening-content signal-command">
                <span>❯</span><span className="signal-command-text">open ./portfolio</span>
              </div>
            </div>
            <div className="signal-pane signal-pane-bottom">
              <div className="signal-opening-content">
                <span className="signal-opening-name">{developer.name}</span>
              </div>
            </div>
          </div>
        )}
        <Header
          collapsed={sidebarCollapsed}
          reducedMotion={reducedMotion}
          onToggle={() => setSidebarCollapsed((value) => !value)}
        />
        <div className="portfolio-page">
          <main id="main-content" tabIndex={-1}>
            <h1 className="sr-only">{developer.name}</h1>
            <PortfolioHero introComplete={introComplete} reducedMotion={reducedMotion} />
            <About developer={developer} projectCount={projects.filter((project) => project.live).length} />
            <Expertise skills={skills} reducedMotion={reducedMotion} />
            <Projects projects={projects} featured={featured} />
            <Contact developer={developer} />
          </main>
          <SiteFooter />
        </div>
        <WhatsAppLink number={developer.socials.whatsapp} floating />
      </m.div>
    </LazyMotion>
  );
}

export default App;
