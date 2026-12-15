import { MotionConfig } from "framer-motion";
import Loader from "./components/Loader";
import Background from "./components/Background";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[300] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-[#04111a]">
        Skip to content
      </a>
      <Loader />
      <Background />
      <Cursor />
      <Navbar />
      <main id="main" className="relative z-[2]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <footer className="relative z-[2] px-6 pb-16 pt-10 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Muhsina Kamar M. Designed and built with care.
      </footer>
      <BackToTop />
    </MotionConfig>
  );
}
