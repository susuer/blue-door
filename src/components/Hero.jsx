import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiDownload, FiExternalLink } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pale-blue opacity-5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cosmic-purple opacity-5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <div className="text-6xl md:text-8xl mb-4 animate-float">
            🚪
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl font-bold mb-6 gradient-text"
        >
          A Pale Blue Door
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4 mb-12"
        >
          <p className="text-xl md:text-2xl text-star-glow">
            Rapoon (Robin Storey)
          </p>
          <p className="text-lg text-gray-400">
            Мультимедийный ambient-проект • 2015/2016
          </p>
          <p className="text-md text-gray-500 max-w-2xl mx-auto">
            Музыка + 68-страничная новелла о загадке Солуэйского космонавта,
            путешествиях через измерения и тайнах Холодной войны
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.a
            href="https://rapoon.bandcamp.com/album/a-pale-blue-door"
            target="_blank"
            rel="noopener noreferrer"
            className="glass px-8 py-4 rounded-full flex items-center space-x-2 glow-on-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiPlay />
            <span>Слушать на Bandcamp</span>
          </motion.a>

          <motion.button
            onClick={() => document.getElementById('tracklist')?.scrollIntoView({ behavior: 'smooth' })}
            className="glass px-8 py-4 rounded-full flex items-center space-x-2 glow-on-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiDownload />
            <span>Треклист (9 треков)</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 text-sm text-gray-500 space-y-2"
        >
          <p>Dark Ambient • Experimental • Space Music • Drone</p>
          <p className="flex items-center justify-center space-x-2">
            <span>Soleilmoon Recordings</span>
            <span>•</span>
            <span>SOL 188 CD</span>
            <span>•</span>
            <span>~60 минут</span>
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-pale-blue rounded-full flex justify-center">
            <div className="w-1 h-3 bg-pale-blue rounded-full mt-2 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

