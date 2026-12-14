import { Toaster } from "react-hot-toast";
import useSmoothScroll from "./hooks/useSmoothScroll";
import Backdrop from "./components/Backdrop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Statement from "./components/Statement";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useSmoothScroll();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Backdrop />
      <Navbar />

      <main id="main">
        <Hero />
        <Statement />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />

      <Toaster
        position="top-center"
        containerStyle={{ top: "6rem" }}
        toastOptions={{
          style: {
            background: "var(--card)",
            color: "var(--ink)",
            border: "1px solid var(--line)",
            borderRadius: "999px",
            fontSize: "14px",
          },
        }}
      />
    </>
  );
}
