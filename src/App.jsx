import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-[#0B1120] text-white transition-all duration-500"
          : "min-h-screen bg-slate-100 text-slate-900 transition-all duration-500"
      }
    >
      {/* Fixed Navbar */}
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>

      {/* Page Content */}
      <main className="pt-20">
        <Hero darkMode={darkMode} />

        <About darkMode={darkMode} />

        <Skills darkMode={darkMode} />

        <Projects darkMode={darkMode} />

        <Education darkMode={darkMode} />

        <Experience darkMode={darkMode} />

        <Certifications darkMode={darkMode} />

        <Contact darkMode={darkMode} />

        <Footer darkMode={darkMode} />
      </main>
    </div>
  );
}

export default App;