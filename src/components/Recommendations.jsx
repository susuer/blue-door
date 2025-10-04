import React from 'react';
import { motion } from 'framer-motion';

const Recommendations = () => {
  return (
    <section id="recommendations" className="section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🎧 Рекомендации
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-6">✅ Идеально подойдёт:</h3>
            <ul className="space-y-3 text-gray-300">
              <li>✅ Любителям dark ambient и drone</li>
              <li>✅ Фанатам космической музыки</li>
              <li>✅ Читателям научной фантастики</li>
              <li>✅ Интересующимся паранормальным</li>
              <li>✅ Медитирующим</li>
              <li>✅ Художникам и креативным людям</li>
              <li>✅ Любителям концептуальных альбомов</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-6">🌟 Лучшее время:</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg text-star-glow mb-2">Время суток:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>🌙 Ночь (23:00 - 03:00)</li>
                  <li>🌅 Рассвет (04:00 - 06:00)</li>
                  <li>☁️ Пасмурная погода</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg text-star-glow mb-2">Обстановка:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>🎧 Качественные наушники</li>
                  <li>🕯️ Приглушённый свет или темнота</li>
                  <li>📖 Желательно с книгой</li>
                  <li>🧘 Медитативное состояние</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold text-pale-blue mb-4">🏆 Итоговая оценка</h3>
          <div className="text-6xl font-bold gradient-text mb-4">9/10</div>
          <div className="text-2xl text-star-glow mb-4">⭐⭐⭐⭐⭐</div>
          <p className="text-gray-300 max-w-3xl mx-auto">
            "A Pale Blue Door" — это не просто альбом, это <strong>опыт</strong>.
            Это путешествие через время, пространство и память одного художника,
            который решил поделиться своими самыми глубокими связями с родным местом и космосом.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Recommendations;

