import { motion } from "framer-motion";
import Section, { Reveal } from "./Section";
import { achievements, languages } from "../data/content";

export default function Achievements() {
  return (
    <Section id="achievements" title="Certifications & achievements" sub="Scroll sideways for more.">
      <div tabIndex={0} aria-label="Achievements carousel" className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-0.5 pb-5 pt-1.5">
        {achievements.map((a) => (
          <motion.div key={a.title} whileHover={{ y: -6 }} className="glass w-[min(320px,82%)] shrink-0 snap-start p-6 transition-colors hover:border-cyan">
            <div className="text-[26px]" aria-hidden="true">{a.icon}</div>
            <h3 className="mb-1.5 mt-3 text-lg font-bold">{a.title}</h3>
            <p className="text-sm text-slate-400">{a.org}</p>
          </motion.div>
        ))}
      </div>
      <Reveal className="mt-16">
        <h3 className="mb-6 text-3xl font-bold">Languages</h3>
        <div className="flex flex-wrap gap-5">
          {languages.map((l) => (
            <div key={l.name} className="glass min-w-[200px] px-9 py-5">
              <b className="block font-display text-[22px]">{l.name}</b>
              <span className="text-teal">{l.level}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
