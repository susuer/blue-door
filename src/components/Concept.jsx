import React from 'react';
import { motion } from 'framer-motion';

const Concept = () => {
  return (
    <section id="concept" className="section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🌌 Концепция альбома
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-4">📚 Литературная часть</h3>
            <p className="text-gray-300 mb-4">
              <strong className="text-star-glow">Жанр:</strong> Тёмная научная фантастика / Паранормальная фантастика
            </p>
            <ul className="space-y-3 text-gray-400">
              <li>• Группа персонажей путешествует через различные временные измерения</li>
              <li>• Исследование концепции множественных реальностей</li>
              <li>• Центральная тема — загадка "Солуэйского космонавта"</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-4">🎵 Музыкальная часть</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-star-glow font-semibold mb-2">🌟 Космические записи NASA:</h4>
                <p className="text-gray-400 text-sm">Звуки звёзд, радиосигналы, эмиссии планет</p>
              </div>
              <div>
                <h4 className="text-star-glow font-semibold mb-2">🌊 Полевые записи Солуэй-Ферт:</h4>
                <p className="text-gray-400 text-sm">Приливы, птицы, ветер над болотами</p>
              </div>
              <div>
                <h4 className="text-star-glow font-semibold mb-2">🎹 Синтезаторы:</h4>
                <p className="text-gray-400 text-sm">Многослойные дроны и эмбиентные текстуры</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-pale-blue mb-4">🛸 Солуэйский космонавт (1964)</h3>
          <p className="text-gray-300 leading-relaxed">
            23 мая 1964 года фотограф Джим Темплтон сделал снимок своей дочери на болотах Солуэй-Ферт (Cumbria, England).
            На проявленной фотографии за спиной девочки появился загадочный белый силуэт, похожий на космонавта в скафандре.
            Это событие произошло в разгар Холодной войны и стало одной из самых известных британских паранормальных загадок.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Concept;

