import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailHost = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let lastTrail = 0;
    let raf;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;

      const now = performance.now();
      if (now - lastTrail > 60) {
        lastTrail = now;
        spawnTrail(mouseX, mouseY);
      }
    };

    const spawnTrail = (x, y) => {
      const el = document.createElement("span");
      el.className = "cyber-trail";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      trailHost.current.appendChild(el);
      setTimeout(() => el.remove(), 600);
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      raf = requestAnimationFrame(animateRing);
    };
    animateRing();

    const interactiveSelector = "a, button, [data-cursor='link'], input, textarea";
    const onOver = (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.add("scale-150", "border-signal");
        ring.classList.remove("border-cyan-glow");
      }
    };
    const onOut = (e) => {
      if (e.target.closest(interactiveSelector)) {
        ring.classList.remove("scale-150", "border-signal");
        ring.classList.add("border-cyan-glow");
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{`
        .cyber-trail {
          position: fixed;
          width: 6px;
          height: 6px;
          margin-left: -3px;
          margin-top: -3px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(46,242,255,0.8), transparent 70%);
          pointer-events: none;
          z-index: 9998;
          animation: trailFade 0.6s ease-out forwards;
        }
        @keyframes trailFade {
          0% { opacity: 0.8; transform: scale(1); }
          100% { opacity: 0; transform: scale(2.2); }
        }
      `}</style>
      <div ref={trailHost} />
      <div
        ref={dotRef}
        className="cyber-cursor fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-cyan-glow shadow-glow-cyan"
      />
      <div
        ref={ringRef}
        className="cyber-cursor fixed top-0 left-0 w-9 h-9 rounded-full border border-cyan-glow transition-[transform] duration-150"
        style={{ transitionProperty: "border-color" }}
      />
    </>
  );
}
