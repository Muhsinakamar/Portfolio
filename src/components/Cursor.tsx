import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  const gx = useSpring(x, { stiffness: 80, damping: 20 }), gy = useSpring(y, { stiffness: 80, damping: 20 });
  const [fine, setFine] = useState(false);
  const [big, setBig] = useState(false);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setFine(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setBig(!!(e.target as HTMLElement).closest("a,button,input,textarea"));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  if (!fine) return null;
  return (
    <>
      <motion.div aria-hidden="true" style={{ x: gx, y: gy }} className="pointer-events-none fixed left-0 top-0 z-0">
        <div className="-ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,.16),transparent_65%)]" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[99]">
        <motion.div className="-ml-1.5 -mt-1.5 h-3 w-3 rounded-full border-[1.5px] border-cyan"
          animate={{ scale: big ? 3.6 : 1, backgroundColor: big ? "rgba(34,211,238,.12)" : "rgba(34,211,238,0)" }} />
      </motion.div>
    </>
  );
}
