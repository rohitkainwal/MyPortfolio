import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Statement from "../components/Statement";
import Projects from "../components/Projects";
import Process from "../components/Process";
import Skills from "../components/Skills";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import TabBar from "../components/TabBar";
import { markEntrancesPlayed } from "../lib/session";
import { CaseStudy } from "./routes";
import afterLoad from "../lib/afterLoad";

export default function Home() {
  useEffect(() => {
    // Fetch the case study chunk once the page has loaded, so the first
    // click on a project doesn't wait on the network.
    afterLoad().then(CaseStudy.preload);

    return () => {
      // Coming back to this page shouldn't replay its entrances.
      markEntrancesPlayed();
    };
  }, []);

  return (
    <>
      <Navbar />

      <main id="main">
        <Hero />
        <Statement />
        <Projects />
        <Process />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
      <TabBar />
    </>
  );
}
