import React from 'react';
import { motion } from 'framer-motion';

const Biography = () => {
  return (
    <section id="biography" className="section bg-gradient-to-b from-transparent to-cosmic-purple/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-4">
            🗺️ Связь с биографией
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl"
        >
          <h3 className="text-3xl font-bold text-pale-blue mb-6">Солуэй-Ферт (Solway Firth)</h3>
          
          <blockquote className="border-l-4 border-pale-blue pl-6 py-4 my-8 italic text-lg text-gray-300">
            "Море на западном побережье большую часть времени отсутствовало, а затем дважды в день прилив накрывал
            обширные болота и илистые отмели залива Солуэй-Ферт... Резкие крики чибиса и печальные крики кроншнепов.
            Я до сих пор чувствую тоску по дому, когда слышу, как пролетает стая гусей."
            <footer className="text-sm text-gray-500 mt-2">— Robin Storey, "On the Borderline"</footer>
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-star-glow">Личное значение:</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Newton Arlosh — деревня детства на берегу Солуэй-Ферт</li>
                <li>• Фотография 1964 года сделана в тех же местах</li>
                <li>• Атмосфера меланхолии пронизывает музыку</li>
                <li>• Робин с детства видел призраков ("дар")</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-star-glow">Место действия:</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• Рядом с секретными военными объектами</li>
                <li>• Американская военная база в детстве Робина</li>
                <li>• Радарные установки времён Холодной войны</li>
                <li>• Центр для атомных подводных лодок</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Biography;

