import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './Page/Hero';
import Testimonials from './components/Testimonials';
import BlogHighlights from './components/BlogHighlights';
import About from './Page/About';
import Skills from './Page/Skills';
import Projects from './Page/Projects';
import Contact from './Page/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
      
      <Navbar />
      
      <main>
        <section id="home">
          <Hero />
          <Testimonials />
          <BlogHighlights />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="skills">
          <Skills />
        </section>
        
        <section id="projects">
          <Projects />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
