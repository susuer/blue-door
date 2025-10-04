import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const theories = [
  {
    title: "Автобиографическая",
    emoji: "📖",
    description: "Альбом — это история самого Робина",
    points: [
      "Детство на болотах (The Seas Withdraw)",
      "Видение призраков (паранормальный дар)",
      "Уход из родных мест (To Ends Unknown)",
      "Возвращение через искусство"
    ]
  },
  {
    title: "Научно-фантастическая",
    emoji: "🛸",
    description: "Буквальное прочтение сюжета",
    points: [
      "Временные путешественники",
      "Солуэйский космонавт — реальный пришелец/агент",
      "Множественные реальности существуют",
      "Научный эксперимент времён Холодной войны"
    ]
  },
  {
    title: "Метафизическая",
    emoji: "🔮",
    description: "Философское прочтение",
    points: [
      "Дверь — метафора смерти или трансценденции",
      "Космонавт — наше будущее \"я\"",
      "Путешествие — духовная эволюция",
      "Музыка — медитация на тему бытия"
    ]
  },
  {
    title: "Экологическая",
    emoji: "🌍",
    description: "Предупреждение о будущем",
    points: [
      "Болота исчезают (климатические изменения)",
      "\"Pale Blue Door\" — хрупкость Земли",
      "Космонавт — напоминание о нашем месте во Вселенной",
      "Необходимость сохранения природных мест"
    ]
  }
];

const Theories = () => {
  const [openTheory, setOpenTheory] = useState(null);

  return (
    <section id="theories" className="section bg-gradient-to-b from-transparent to-space-blue/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🔮 Интерпретации и теории
          </h2>
          <p className="text-gray-400">4 возможных прочтения альбома</p>
        </motion.div>

        <div className="space-y-4">
          {theories.map((theory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenTheory(openTheory === index ? null : index)}
                className="w-full p-6 flex items-center justify-between hover:bg-pale-blue/10 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-4xl">{theory.emoji}</span>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-pale-blue">{theory.title}</h3>
                    <p className="text-sm text-gray-400">{theory.description}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openTheory === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FiChevronDown className="text-2xl text-pale-blue" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openTheory === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-pale-blue/20"
                  >
                    <div className="p-6 space-y-2">
                      {theory.points.map((point, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start space-x-3"
                        >
                          <span className="text-star-glow">•</span>
                          <span className="text-gray-300">{point}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Theories;

