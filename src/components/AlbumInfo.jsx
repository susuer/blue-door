import React from 'react';
import { motion } from 'framer-motion';

const AlbumInfo = () => {
  return (
    <section id="info" className="section bg-gradient-to-b from-transparent to-space-blue/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-12 rounded-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-8">
            📀 Информация об альбоме
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <InfoItem label="Исполнитель" value="Rapoon (Robin Storey)" />
              <InfoItem label="Название" value="A Pale Blue Door" />
              <InfoItem label="Год выпуска" value="2015/2016" />
              <InfoItem label="Лейбл" value="Soleilmoon Recordings" />
              <InfoItem label="Каталожный номер" value="SOL 188 CD" />
            </div>

            <div className="space-y-4">
              <InfoItem label="Формат" value="CD + 68-страничная книга / Digital (FLAC)" />
              <InfoItem label="Тираж" value="Ограниченный (200 экземпляров)" />
              <InfoItem label="Жанр" value="Dark Ambient, Experimental, Space Music, Drone" />
              <InfoItem label="Продолжительность" value="~60 минут" />
            </div>
          </div>

          <div className="mt-8 p-6 bg-cosmic-purple/20 rounded-xl border border-pale-blue/20">
            <h3 className="text-2xl font-bold text-pale-blue mb-4">
              🎨 Уникальность проекта
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start space-x-3">
                <span className="text-pale-blue">•</span>
                <span><strong>Мультимедийный:</strong> Музыка + литература (68-страничная новелла)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-pale-blue">•</span>
                <span><strong>Космические звуки:</strong> Использованы записи NASA (звёзды, радиосигналы, эмиссии планет)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-pale-blue">•</span>
                <span><strong>Полевые записи:</strong> Звуки болот Солуэй-Ферт (место детства Робина)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-pale-blue">•</span>
                <span><strong>Историческая основа:</strong> Загадка Солуэйского космонавта (1964)</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const InfoItem = ({ label, value }) => (
  <div className="flex flex-col md:flex-row md:items-center">
    <span className="text-gray-400 text-sm md:w-1/3">{label}:</span>
    <span className="text-star-glow font-medium mt-1 md:mt-0">{value}</span>
  </div>
);

export default AlbumInfo;

