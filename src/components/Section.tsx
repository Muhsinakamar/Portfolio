import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type Props = { id: string; title: string; sub?: string; children: ReactNode; center?: boolean };

export default function Section({ id, title, sub, children, center }: Props) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-[6vw] py-[clamp(72px,10vw,120px)] ${center ? "text-center" : ""}`}>
      <Reveal>
        <h2 className={`mb-3 text-[clamp(30px,4.5vw,52px)] font-bold tracking-tight ${center ? "mx-auto max-w-[18ch]" : ""}`}>{title}</h2>
        {sub && <p className="mb-12 max-w-[60ch] text-[17px] text-slate-400">{sub}</p>}
      </Reveal>
      {children}
    </section>
  );
}
