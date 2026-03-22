import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollToTop from './components/ScrollToTop';
import { AnimatePresence, motion } from 'framer-motion';

// Lazy loaded sections
const Hero = React.lazy(() => import('./sections/Hero'));
const About = React.lazy(() => import('./sections/About'));
const Skills = React.lazy(() => import('./sections/Skills'));
const Projects = React.lazy(() => import('./sections/Projects'));
const Certifications = React.lazy(() => import('./sections/Certifications'));
const Experience = React.lazy(() => import('./sections/Experience'));
const Contact = React.lazy(() => import('./sections/Contact'));

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <CustomCursor />
        <AnimatedBackground />
        <ScrollToTop />
        
        <AnimatePresence>
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-color)]"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 border-4 border-t-[var(--color-primary)] border-r-[var(--color-primary)] border-b-transparent border-l-transparent rounded-full shadow-[0_0_15px_rgba(170,59,255,0.5)]"
              />
            </motion.div>
          ) : (
            <div className="relative z-10 font-sans min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">
                <Suspense fallback={
                  <div className="h-screen flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                }>
                  <Hero />
                  <About />
                  <Skills />
                  <Projects />
                  <Certifications />
                  <Experience />
                  <Contact />
                </Suspense>
              </main>
              <Footer />
            </div>
          )}
        </AnimatePresence>
      </Router>
    </ThemeProvider>
  );
}

export default App;
