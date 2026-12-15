import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import Section, { Reveal } from "./Section";
import { education } from "../data/content";

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  return (
    <Section id="education" title="Education" sub="Two degrees, one direction.">
      <div ref={ref} className="relative ml-2 border-l-2 border-cyan/15 pl-8">
        <motion.div aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute -left-0.5 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-teal to-azure" />
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.1}>
            <motion.div whileHover={{ x: 6 }} className="glass relative mb-7 p-6 transition-colors hover:border-cyan">
              <span aria-hidden="true" className="absolute -left-[43px] top-8 h-4 w-4 rounded-full border-[3px] border-cyan bg-ink shadow-[0_0_16px_#22d3ee]" />
              <small className="font-display text-cyan">{e.period}</small>
              <h3 className="text-[22px] font-bold">{e.degree}</h3>
              <p className="mt-1.5 text-slate-400">{e.place}</p>
              <p className="text-slate-400">{e.score}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
