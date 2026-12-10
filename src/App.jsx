import { useState } from "react";
import Loader from "./components/Loader";
import ParticleField from "./components/ParticleField";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import SkillsExtras from "./components/SkillsExtras";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}

      {!loading && (
        <>
          <ParticleField />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechStack />
            <Experience />
            <Projects />
            <Education />
            <Certifications />
            <SkillsExtras />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
