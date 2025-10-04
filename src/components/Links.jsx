import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiMusic, FiGlobe, FiBook } from 'react-icons/fi';

const Links = () => {
  const links = [
    {
      icon: <FiMusic />,
      title: "Bandcamp",
      description: "Слушать и купить альбом",
      url: "https://rapoon.bandcamp.com/album/a-pale-blue-door",
      color: "bg-blue-500/20 border-blue-500"
    },
    {
      icon: <FiGlobe />,
      title: "Rapoon.org",
      description: "Официальный сайт",
      url: "https://rapoon.org",
      color: "bg-purple-500/20 border-purple-500"
    },
    {
      icon: <FiBook />,
      title: "On the Borderline",
      description: "Автобиография Robin Storey (2024)",
      url: "#",
      color: "bg-green-500/20 border-green-500"
    },
  ];

  return (
    <section id="links" className="section bg-gradient-to-b from-transparent to-cosmic-purple/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🔗 Полезные ссылки
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {links.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass p-6 rounded-xl border-2 ${link.color} glow-on-hover flex flex-col items-center text-center`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-4xl mb-4">{link.icon}</div>
              <h3 className="text-xl font-bold text-pale-blue mb-2">{link.title}</h3>
              <p className="text-sm text-gray-400 mb-4">{link.description}</p>
              <FiExternalLink className="text-star-glow" />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold text-pale-blue mb-4">📚 Похожие артисты</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Lustmord', 'Steve Roach', 'Biosphere', 'Tangerine Dream', 'Klaus Schulze', 'Brian Eno', 'Chris Watson'].map((artist) => (
              <span key={artist} className="px-4 py-2 bg-pale-blue/10 rounded-full text-sm text-gray-300">
                {artist}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Links;

