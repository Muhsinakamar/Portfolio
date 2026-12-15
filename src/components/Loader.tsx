import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1300);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div aria-hidden="true" className="fixed inset-0 z-[200] grid place-items-center bg-ink"
          exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <motion.b className="grad-text font-display text-7xl font-extrabold"
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.94, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
            MK
          </motion.b>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
