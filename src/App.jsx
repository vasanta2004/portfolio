import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-primary min-h-screen text-white font-sans selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="bg-slate-900 py-8 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-6">
          <p>© {new Date().getFullYear()} Vasanta S Mathad. All rights reserved.</p>
          <p className="mt-2">Built with React, Tailwind CSS & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
