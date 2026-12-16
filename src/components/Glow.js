import { useEffect, useRef } from "react";

// The signature cursor glow: a soft light that follows the pointer and
// slowly shifts between the site's blue and gold. Mouse/trackpad only.
export default function Glow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let frame;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "0.24";
    };
    const onLeave = () => (el.style.opacity = "0");
    const tick = () => {
      cx += (x - cx) * (reduce ? 1 : 0.12);
      cy += (y - cy) * (reduce ? 1 : 0.12);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const swap = setInterval(() => el.classList.toggle("glow-gold"), 6000);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      clearInterval(swap);
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="glow" aria-hidden="true" />;
}
