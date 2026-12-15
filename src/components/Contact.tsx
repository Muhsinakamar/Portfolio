import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import Section, { Reveal } from "./Section";
import Magnetic from "./Magnetic";
import { contact } from "../data/content";

const field = "w-full rounded-xl border border-cyan/15 bg-white/[0.04] px-3.5 py-3 text-slate-100 focus:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/15";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
    setSent(true);
    setTimeout(() => {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
      setSent(false);
    }, 700);
  };
  return (
    <Section id="contact" center title="Have an idea? Let’s build something amazing together.">
      <div className="mb-11 flex flex-wrap justify-center gap-3">
        <Magnetic><a className="btn" href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a></Magnetic>
        <Magnetic><a className="btn" href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a></Magnetic>
        <Magnetic><a className="btn" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a></Magnetic>
        <Magnetic><a className="btn" href={contact.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a></Magnetic>
      </div>
      <Reveal>
        <form onSubmit={submit} className="glass mx-auto grid max-w-[640px] gap-4 p-7 text-left">
          <label className="grid gap-1.5 text-sm text-slate-400">Name<input className={field} name="name" required autoComplete="name" /></label>
          <label className="grid gap-1.5 text-sm text-slate-400">Email<input className={field} name="email" type="email" required autoComplete="email" /></label>
          <label className="grid gap-1.5 text-sm text-slate-400">Subject<input className={field} name="subject" required /></label>
          <label className="grid gap-1.5 text-sm text-slate-400">Message<textarea className={field} name="message" rows={5} required /></label>
          <button type="submit" className="btn btn-p justify-center">
            Send message
            <motion.span animate={sent ? { x: 40, y: -30, opacity: 0 } : { x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.7 }}><Send size={18} /></motion.span>
          </button>
          <p role="status" className="min-h-[1.25em] text-center text-sm text-cyan">{sent ? "Opening your email app to send the message." : ""}</p>
        </form>
      </Reveal>
    </Section>
  );
}
