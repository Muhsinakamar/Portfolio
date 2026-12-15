import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); io.disconnect(); };
  }, []);

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: bar }} className="fixed left-0 top-0 z-[150] h-[3px] w-full origin-left bg-gradient-to-r from-teal via-cyan to-azure" />
      <nav aria-label="Main" className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[5vw] py-3.5 transition ${scrolled ? "border-b border-cyan/15 bg-ink/60 backdrop-blur-xl" : ""}`}>
        <a href="#home" className="grad-text font-display text-[22px] font-extrabold">MK</a>
        <button className="rounded-xl border border-cyan/20 p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-4 border-b border-cyan/15 bg-ink/95 px-[6vw] py-5 md:static md:flex md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
          {nav.map((n) => {
            const id = n.toLowerCase();
            return (
              <li key={n}>
                <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
                  className={`group relative py-1.5 text-sm transition-colors ${active === id ? "text-slate-100" : "text-slate-400 hover:text-slate-100"}`}>
                  {n}
                  <span className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-teal to-azure transition-transform duration-300 ${active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
