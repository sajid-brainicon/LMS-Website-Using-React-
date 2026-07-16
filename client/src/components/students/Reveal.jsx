import React, { useEffect, useRef, useState } from "react";

/**
 * Reveals its children once when they scroll into view.
 *
 * IntersectionObserver, not a scroll listener — the browser does the work off
 * the main thread, so this costs nothing while scrolling. No dependency on
 * framer-motion; the animation is two CSS classes in index.css.
 */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion: show it immediately, never animate, never observe.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        // Fire once. Re-animating on every pass is a party trick that gets
        // annoying by the third scroll.
        observer.disconnect();
      },
      // Wait until the element is ~12% into the viewport before firing.
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;