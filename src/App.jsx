import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Certifications from "./components/Certifications";
import "./index.css";

function App() {
  return (
    <div className="app">

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />
      <Certifications />

      <Contact />

    </div>
  );
}

export default App;