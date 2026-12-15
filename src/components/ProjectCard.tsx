import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github } from "lucide-react";
import { useState } from "react";
import type { Project } from "../data/content";
import ProjectModal from "./ProjectModal";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, initials, image, tags, github } = project;
  const [open, setOpen] = useState(false);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const cfg = { stiffness: 200, damping: 18 };
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), cfg);
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), cfg);

  return (
    <>
      <motion.article
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        whileHover={{ scale: 1.02 }}
        onPointerMove={(e) => {
          if (e.pointerType === "touch") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}
        className="glow-border group h-full rounded-3xl p-0.5"
      >
        <div className="flex h-full flex-col rounded-[22px] bg-[#0a111c] p-5">
          <div className="relative mb-5 h-[190px] overflow-hidden rounded-2xl border border-cyan/15 bg-[#0d1826] transition-colors group-hover:border-cyan">
            {image ? (
              <img src={image} alt={`${title} concept illustration`} loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <div aria-hidden="true" className="grid h-full place-items-center font-display text-7xl font-extrabold tracking-tighter text-cyan/15">{initials}</div>
            )}
          </div>
          <p className="font-display text-[13px] font-medium text-cyan">{category}</p>
          <h3 className="mb-2.5 mt-1.5 text-2xl font-bold tracking-tight">{title}</h3>
          <p className="mb-4 flex-1 text-[15px] text-slate-400">{description}</p>
          {tags && <ul className="mb-4 flex flex-wrap gap-2">{tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>}
          <div className="flex flex-wrap gap-3">
            <button className="btn" aria-haspopup="dialog" onClick={() => setOpen(true)}>View project</button>
            {github && <a className="btn" href={github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
          </div>
        </div>
      </motion.article>
      <ProjectModal project={project} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
