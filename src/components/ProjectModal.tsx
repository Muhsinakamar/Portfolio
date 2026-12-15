import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data/content";

type Props = { project: Project; open: boolean; onClose: () => void };

export default function ProjectModal({ project, open, onClose }: Props) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const { title, category, image, overview, description, highlights, stack, github } = project;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[120] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan/20 bg-[#0a111c] shadow-[0_30px_80px_rgba(0,0,0,.6)]">
            <button ref={closeBtn} onClick={onClose} aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/20 bg-ink/80 hover:border-cyan">
              <X size={18} />
            </button>
            {image && (
              <figure>
                <img src={image} alt={`${title} concept illustration`} className="aspect-[16/9] w-full object-cover" />
                <figcaption className="px-7 pt-2 text-xs text-slate-500">Concept illustration</figcaption>
              </figure>
            )}
            <div className="p-7">
              <p className="font-display text-[13px] font-medium text-cyan">{category}</p>
              <h3 id="pm-title" className="mb-3 mt-1.5 text-3xl font-bold tracking-tight">{title}</h3>
              <p className="max-w-[62ch] text-slate-300">{overview ?? description}</p>

              {highlights && (
                <>
                  <h4 className="mb-3 mt-7 font-display text-lg font-bold">What it does</h4>
                  <ul className="grid gap-2.5">
                    {highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-slate-300">
                        <CheckCircle2 size={18} className="mt-1 shrink-0 text-teal" /> {h}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {stack && (
                <>
                  <h4 className="mb-3 mt-7 font-display text-lg font-bold">Built with</h4>
                  <ul className="flex flex-wrap gap-2">{stack.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                </>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {github && <a className="btn btn-p" href={github} target="_blank" rel="noopener noreferrer"><Github size={16} /> View on GitHub</a>}
                <button className="btn" onClick={onClose}>Close</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
