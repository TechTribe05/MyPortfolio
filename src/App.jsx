import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import Header from '../src/components/Header.jsx';
import Hero from '../src/components/Hero.jsx';
import About from '../src/components/About.jsx';
import Skills from '../src/components/Skill.jsx';
import Projects from '../src/components/Project.jsx';
// import Experience from '../src/components/Experience.jsx';
import Contact from '../src/components/Contact.jsx';
import Footer from '../src/components/Footer.jsx';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [particles, setParticles] = useState ([])

  // Track mouse movement for custom cursor
  useEffect(() => {
    const mouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', mouseMove);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
    };
  }, []);

  // Cursor animation variants
  const cursorVariants = {
    default: {
      x: cursorPosition.x - 8,
      y: cursorPosition.y - 8,
      scale: 1,
    },
    text: {
      x: cursorPosition.x - 20,
      y: cursorPosition.y - 20,
      scale: 2,
      backgroundColor: '#3B82F6',
      mixBlendMode: 'difference',
    },
    hover: {
      x: cursorPosition.x - 16,
      y: cursorPosition.y - 16,
      scale: 1.5,
      backgroundColor: '#8B5CF6',
    },
  };

  // ✅ Generate particles ONCE (fixes Math.random ESLint error)
     useEffect(() => {
    const generated = Array.from({ length: 20 }).map(() => ({
      startX: Math.random() * window.innerWidth,
      startY: Math.random() * window.innerHeight,
      moveX: Math.random() * 100,
      moveY: Math.random() * -100,
      duration: Math.random() * 10 + 10,
    }));

    setParticles(generated);
  }, []);

  return (
    <div className={`relative ${darkMode ? 'dark' : ''}`}>
      {/* Animated Background */}
      <div className="fixed inset-0 bg-grid opacity-20 z-0" />
      <div className="fixed inset-0 bg-gradient-to-br from-dark via-dark to-primary/5 z-0" />

      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden z-0">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full"
            initial={{
              x: p.startX,
              y: p.startY,
            }}
            animate={{
              y: [null, p.moveY],
              x: [null, p.moveX],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      {/* Custom Cursor */}
      <motion.div
        className="fixed w-4 h-4 bg-white/20 backdrop-blur-sm rounded-full pointer-events-none z-50"
        variants={cursorVariants}
        animate={cursorVariant}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />

      <div className="relative z-10">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          setCursorVariant={setCursorVariant}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Hero setCursorVariant={setCursorVariant} />
          <About setCursorVariant={setCursorVariant} />
          <Skills setCursorVariant={setCursorVariant} />
          <Projects setCursorVariant={setCursorVariant} />
          {/* <Experience setCursorVariant={setCursorVariant} /> */}
          <Contact setCursorVariant={setCursorVariant} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
