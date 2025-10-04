import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative z-10 glass border-t border-pale-blue/20 py-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-display font-bold gradient-text">
            A Pale Blue Door
          </h3>
          <p className="text-gray-400">
            Rapoon (Robin Storey) • 2015/2016
          </p>
          <p className="text-sm text-gray-500">
            © 2024 Интерактивный гид по альбому
          </p>
          <p className="text-xs text-gray-600">
            Создано с любовью к ambient music и концептуальному искусству 🎵🌌🚪
          </p>
          <div className="pt-4 text-xs text-gray-600">
            <p>Все права на музыку и тексты принадлежат Robin Storey</p>
            <p>Лейбл: Soleilmoon Recordings • SOL 188 CD</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

