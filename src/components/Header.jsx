import React from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Header = ({ activeSection, isMenuOpen, setIsMenuOpen }) => {
  const menuItems = [
    { id: 'hero', label: '🚪 Главная' },
    { id: 'info', label: '📀 Альбом' },
    { id: 'tracklist', label: '🎼 Треклист' },
    { id: 'concept', label: '🌌 Концепция' },
    { id: 'biography', label: '🗺️ Биография' },
    { id: 'analysis', label: '🎨 Анализ' },
    { id: 'theories', label: '🔮 Теории' },
    { id: 'recommendations', label: '🎧 Рекомендации' },
    { id: 'links', label: '🔗 Ссылки' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div
          className="font-display text-xl md:text-2xl font-bold gradient-text cursor-pointer"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
        >
          A Pale Blue Door
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex space-x-6">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm transition-colors ${
                activeSection === item.id
                  ? 'text-pale-blue'
                  : 'text-gray-400 hover:text-star-glow'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-2xl text-pale-blue"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden glass border-t border-gray-700"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left py-2 px-4 rounded transition-colors ${
                  activeSection === item.id
                    ? 'bg-pale-blue/20 text-pale-blue'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-star-glow'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
};

export default Header;

