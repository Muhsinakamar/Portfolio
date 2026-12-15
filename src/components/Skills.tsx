import { motion } from "framer-motion";
import Section, { Reveal } from "./Section";
import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" sub="The tools I build with.">
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.08}>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass h-full p-6 transition-colors hover:border-cyan">
              <h3 className="mb-4 text-lg font-bold">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => <li key={s} className="tag">{s}</li>)}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
