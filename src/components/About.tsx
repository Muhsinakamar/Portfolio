import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import Section, { Reveal } from "./Section";
import { stats } from "../data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, value, { duration: 1.2, onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView, value, suffix]);
  return <b ref={ref} className="grad-text block font-display text-4xl font-extrabold">0{suffix}</b>;
}

export default function About() {
  return (
    <Section id="about" title="Beyond the code">
      <div className="grid items-start gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed">
            I’m Muhsina Kamar M, a Computer Science graduate passionate about building meaningful digital solutions. I enjoy exploring full-stack development, artificial intelligence, database technologies, and innovative software applications. I believe in continuous learning and transforming creative ideas into practical technology.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="glass p-6">
              <Counter value={s.value} suffix={s.suffix} />
              <span className="text-sm text-slate-400">{s.label}</span>
            </div>
          ))}
          <div className="glass p-6">
            <b className="grad-text block font-display text-4xl font-extrabold">Multi</b>
            <span className="text-sm text-slate-400">Technical skills</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
