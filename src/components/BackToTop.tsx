import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(scrollY > 600);
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}
          className="fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full border border-cyan/20 bg-ink/80 text-cyan hover:shadow-[0_0_24px_rgba(34,211,238,.5)]">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
