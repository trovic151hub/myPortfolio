import { m, useReducedMotion } from "framer-motion";

const start = { opacity: 0, y: 24 };
const end = { opacity: 1, y: 0 };
const viewport = { once: true, margin: "0px 0px -24px 0px" };

function Reveal({ as = "div", className, delay = 0, children, ...props }) {
  const reducedMotion = useReducedMotion();
  const canReveal = !reducedMotion && typeof IntersectionObserver !== "undefined";
  const Element = m[as];

  return (
    <Element
      {...props}
      className={"page-reveal " + className}
      initial={canReveal ? start : false}
      whileInView={canReveal ? end : undefined}
      viewport={viewport}
      transition={{ duration: 0.85, delay, ease: [0.36, 0.12, 0.24, 1] }}
    >
      {children}
    </Element>
  );
}

export default Reveal;
