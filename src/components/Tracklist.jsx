import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiMusic } from 'react-icons/fi';

const tracks = [
  { num: 1, title: "Across Skies", duration: "8:04", emoji: "🌌", description: "Открытие портала" },
  { num: 2, title: "In Unspoken Blue", duration: "6:37", emoji: "💙", description: "Погружение в неизвестное" },
  { num: 3, title: "Signal Comes", duration: "2:35", emoji: "📡", description: "Сигнал из другого измерения" },
  { num: 4, title: "A Line Of Stone", duration: "4:37", emoji: "🗿", description: "Граница между мирами" },
  { num: 5, title: "In Chapel Verse", duration: "1:18", emoji: "⛪", description: "Мистическая пауза" },
  { num: 6, title: "The Seas Withdraw", duration: "3:58", emoji: "🌊", description: "Отступление моря" },
  { num: 7, title: "An Empty Hand", duration: "2:45", emoji: "🖐️", description: "Одиночество путешественника" },
  { num: 8, title: "Cries Of Wonder", duration: "20:04", emoji: "⭐", description: "КУЛЬМИНАЦИЯ (20 минут!)", featured: true },
  { num: 9, title: "To Ends Unknown", duration: "10:23", emoji: "🚪", description: "Путь в неизвестность" },
];

const Tracklist = () => {
  const [hoveredTrack, setHoveredTrack] = useState(null);

  return (
    <section id="tracklist" className="section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🎼 Треклист
          </h2>
          <p className="text-gray-400 text-lg">
            9 треков • ~60 минут космического ambient
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Part I */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-pale-blue mb-4">
              Часть I: Открытие портала
            </h3>
            <p className="text-sm text-gray-400">
              Треки 1-3 • Начало путешествия через измерения
            </p>
          </motion.div>

          {/* Part II */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-pale-blue mb-4">
              Часть II: Путешествие
            </h3>
            <p className="text-sm text-gray-400">
              Треки 4-7 • Пересечение границ между мирами
            </p>
          </motion.div>

          {/* Part III */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-pale-blue mb-4">
              Часть III: Эпическое разрешение
            </h3>
            <p className="text-sm text-gray-400">
              Треки 8-9 • Кульминация и путь в неизвестность
            </p>
          </motion.div>
        </div>

        {/* Tracks list */}
        <div className="space-y-3">
          {tracks.map((track, index) => (
            <motion.div
              key={track.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredTrack(track.num)}
              onHoverEnd={() => setHoveredTrack(null)}
              className={`track-item glass p-4 md:p-6 rounded-xl cursor-pointer ${
                track.featured ? 'border-2 border-pale-blue' : ''
              }`}
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center space-x-4 flex-1">
                  <div className={`text-3xl md:text-4xl transition-transform ${
                    hoveredTrack === track.num ? 'scale-125' : 'scale-100'
                  }`}>
                    {track.emoji}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-gray-500 font-mono">
                        {String(track.num).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg md:text-xl font-semibold">
                        {track.title}
                      </h3>
                      <span className="text-sm text-gray-400 font-mono">
                        {track.duration}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      {track.description}
                    </p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="glass p-3 rounded-full hover:bg-pale-blue/20 transition-colors"
                >
                  <FiPlay className="text-pale-blue" />
                </motion.button>
              </div>

              {track.featured && (
                <div className="mt-4 p-3 bg-pale-blue/10 rounded-lg">
                  <p className="text-sm text-star-glow">
                    ⭐ Центральное произведение альбома — 20-минутное эпическое путешествие.
                    Возможная встреча с космонавтом.
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">
            💿 Общая продолжительность: <span className="text-pale-blue font-bold">~60:21</span>
          </p>
          <motion.a
            href="https://rapoon.bandcamp.com/album/a-pale-blue-door"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full glow-on-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiMusic />
            <span>Слушать полный альбом</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Tracklist;

