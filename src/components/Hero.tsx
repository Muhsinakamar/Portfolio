import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";
import { heroChips, roles } from "../data/content";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, c = 0, del = false, id = 0;
    const tick = () => {
      const word = words[w];
      setText(word.slice(0, c));
      let delay = del ? 40 : 80;
      if (!del && c < word.length) c++;
      else if (!del) { del = true; delay = 1400; }
      else if (c > 0) c--;
      else { del = false; w = (w + 1) % words.length; delay = 300; }
      id = window.setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);
  return text;
}

const chipPos = ["top-[2%] -left-[4%]", "top-[16%] -right-[8%]", "bottom-[14%] -left-[10%]", "bottom-0 right-[2%]", "top-[46%] -left-[16%]"];

export default function Hero() {
  const typed = useTyping(roles);
  const [photoOk, setPhotoOk] = useState(true);
  const [msg, setMsg] = useState("");

  const download = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const r = await fetch("/resume.pdf", { method: "HEAD" });
      if (!r.ok || !(r.headers.get("content-type") || "").includes("pdf")) throw new Error("missing");
      const a = document.createElement("a");
      a.href = "/resume.pdf"; a.download = "Muhsina_Kamar_Resume.pdf"; a.click();
    } catch {
      setMsg("Resume not found. Put resume.pdf in the public folder.");
      setTimeout(() => setMsg(""), 4000);
    }
  };

  return (
    <section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-[6vw] pb-16 pt-32 md:grid-cols-[1.2fr_.8fr]">
      <div>
        <p className="mb-2 text-lg text-slate-400">Hi, I’m</p>
        <h1 className="text-[clamp(44px,8vw,96px)] font-extrabold leading-[1.05] tracking-tight" aria-label="Muhsina Kamar">
          {["Muhsina", "Kamar"].map((word, wi) => (
            <span key={word} aria-hidden="true" className={`mr-[.25em] inline-block ${wi === 1 ? "grad-text" : ""}`}>
              {[...word].map((ch, i) => (
                <motion.span key={i} className="inline-block"
                  initial={{ opacity: 0, y: "60%", rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 1.2 + (wi * 7 + i) * 0.05, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
        <p className="mb-1.5 mt-6 font-display text-[15px] font-medium text-cyan">Computer Science Graduate | Full Stack Developer | Tech Enthusiast</p>
        <div className="caret min-h-[1.4em] font-display text-[clamp(20px,3vw,30px)] font-bold" aria-hidden="true">{typed}</div>
        <p className="mb-9 mt-3.5 max-w-[46ch] text-slate-400">Turning ideas into intelligent digital experiences.</p>
        <div className="flex flex-wrap gap-3.5">
          <Magnetic><a href="#projects" className="btn btn-p">Explore my work</a></Magnetic>
          <Magnetic><a href="/resume.pdf" download onClick={download} className="btn">Download resume</a></Magnetic>
        </div>
        <p role="status" className="mt-3 min-h-[1.5em] text-sm text-cyan">{msg}</p>
      </div>

      <motion.div className="relative mx-auto aspect-square w-[min(380px,80vw)]"
        initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 1 }}>
        <div className="ring ring-2" /><div className="ring" />
        <div className="absolute inset-[18px] grid place-items-center overflow-hidden rounded-full border border-cyan/15 bg-[radial-gradient(circle_at_30%_25%,#12263a,#0a1220)] text-center text-[13px] text-slate-400">
          {photoOk ? (
            <img src="/profile.jpg" alt="Muhsina Kamar M" className="h-full w-full object-cover" onError={() => setPhotoOk(false)} />
          ) : (
            <div><b className="grad-text block font-display text-6xl font-extrabold leading-none">MK</b>Add public/profile.jpg</div>
          )}
        </div>
        {heroChips.map((c, i) => (
          <span key={c} style={{ animationDelay: `${-i * 1.2}s` }}
            className={`float absolute ${chipPos[i]} rounded-xl border border-cyan/15 bg-[#0a121e]/80 px-3.5 py-2 font-display text-[13px] font-medium shadow-xl backdrop-blur`}>
            {c}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
