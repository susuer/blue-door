import React from 'react';
import { motion } from 'framer-motion';

const Analysis = () => {
  return (
    <section id="analysis" className="section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🎨 Художественный анализ
          </h2>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-4">🎼 Структура альбома</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl text-star-glow mb-2">Часть I: Открытие портала (треки 1-3)</h4>
                <p className="text-gray-400">Величественное открытие, космические просторы, погружение в неизвестное</p>
              </div>
              <div>
                <h4 className="text-xl text-star-glow mb-2">Часть II: Путешествие (треки 4-7)</h4>
                <p className="text-gray-400">Граница между мирами, мистическая пауза, переход</p>
              </div>
              <div>
                <h4 className="text-xl text-star-glow mb-2">Часть III: Эпическое разрешение (треки 8-9)</h4>
                <p className="text-gray-400">Кульминация (20 минут!), путь в неизвестность</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-pale-blue mb-4">🔊 Звуковые слои</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-lg text-star-glow mb-3">Нижний уровень</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Басовые дроны</li>
                  <li>• Космические эмиссии</li>
                  <li>• Гул моря</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg text-star-glow mb-3">Средний уровень</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Синтезаторные пады</li>
                  <li>• Полевые записи</li>
                  <li>• Реверберация</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg text-star-glow mb-3">Верхний уровень</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Крики птиц</li>
                  <li>• Радиосигналы</li>
                  <li>• Мерцания</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Analysis;

