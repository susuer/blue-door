import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import AlbumInfo from './components/AlbumInfo.jsx';
import Tracklist from './components/Tracklist.jsx';
import Concept from './components/Concept.jsx';
import Biography from './components/Biography.jsx';
import Analysis from './components/Analysis.jsx';
import Theories from './components/Theories.jsx';
import Recommendations from './components/Recommendations.jsx';
import Links from './components/Links.jsx';
import Footer from './components/Footer.jsx';
import StarField from './components/StarField.jsx';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'info', 'tracklist', 'concept', 'biography', 'analysis', 'theories', 'recommendations', 'links'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App relative min-h-screen bg-gradient-to-b from-space-dark via-space-blue to-cosmic-purple">
      <StarField />
      
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main className="relative z-10">
        <Hero />
        <AlbumInfo />
        <Tracklist />
        <Concept />
        <Biography />
        <Analysis />
        <Theories />
        <Recommendations />
        <Links />
      </main>

      <Footer />
    </div>
  );
}

export default App;

