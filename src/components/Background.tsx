import { useEffect, useRef } from "react";

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: { x: number; y: number; vx: number; vy: number }[] = [];
    let raf = 0;
    const resize = () => {
      cv.width = innerWidth; cv.height = innerHeight;
      pts = Array.from({ length: Math.min(60, Math.floor(innerWidth / 18)) }, () => ({
        x: Math.random() * cv.width, y: Math.random() * cv.height,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + cv.width) % cv.width;
        p.y = (p.y + p.vy + cv.height) % cv.height;
        ctx.fillStyle = "rgba(34,211,238,.6)";
        ctx.fillRect(p.x, p.y, 1.6, 1.6);
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            ctx.strokeStyle = `rgba(45,212,191,${0.12 * (1 - d / 110)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return (
    <>
      <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="blob -right-20 -top-24 h-[420px] w-[420px] bg-azure" />
      <div className="blob -bottom-28 -left-24 h-[380px] w-[380px] bg-teal [animation-delay:-8s]" />
    </>
  );
}
