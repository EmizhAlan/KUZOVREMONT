import { motion } from 'framer-motion';
import { 
  FaPhone, 
  FaMapMarkerAlt, 
  FaClock, 
  FaCreditCard, 
  FaShieldAlt, 
  FaFileAlt,
  FaTelegram, 
  FaWhatsapp 
} from 'react-icons/fa';

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      scale: 1.02,
      y: -5,
      borderColor: "#f97316",
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 border-t border-orange-500/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Основной контент */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Контакты */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50"
            whileHover="hover"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6 flex items-center gap-3">
              
              Контакты
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Адрес</p>
                  <p className="text-sm">350053, г. Краснодар,<br />ул. Средняя, д. 32/8</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <FaPhone className="text-orange-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Телефон</p>
                  <a
                    href="tel:+79181502346"
                    className="text-sm hover:text-orange-400 transition-colors font-medium"
                  >
                    +7 (918) 150-23-46
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <FaClock className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Режим работы</p>
                  <p className="text-sm">Пн–Сб: 8:00–20:00<br />Воскресенье — выходной</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <FaCreditCard className="text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Оплата</p>
                  <p className="text-sm">Наличные, банковские карты,<br />безналичный расчёт</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Услуги */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50"
            whileHover="hover"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6">Услуги</h3>
            <div className="grid gap-2">
              {[
                'Кузовной ремонт',
                'Покраска автомобиля',
                'Ремонт бамперов',
                'Удаление вмятин',
                'Антикоррозийная обработка',
                'Ремонт подвески',
                'Детейлинг и полировка',
                'Ремонт мотоциклов'
              ].map((service, index) => (
                <motion.a
                  key={service}
                  href="#services"
                  className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-orange-500/10 hover:text-orange-400 transition-all group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full group-hover:scale-150 transition-transform" />
                  <span className="text-sm">{service}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Информация */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50"
            whileHover="hover"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6 flex items-center gap-3">
              
              Информация
            </h3>
            <div className="grid gap-2">
              {[
                'Гарантия на работы',
                'Политика конфиденциальности',
                'Обработка персональных данных',
                'Правила продажи услуг',
                'Реквизиты организации'
              ].map((item, index) => (
                <motion.a
                  key={item}
                  href="#about"
                  className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-orange-500/10 hover:text-orange-400 transition-all group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaFileAlt className="w-4 h-4 text-orange-400 opacity-70" />
                  <span className="text-sm">{item}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Соцсети и быстрые действия */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-800/30 rounded-2xl p-6 border border-gray-700/50"
            whileHover="hover"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6">Свяжитесь с нами</h3>
            <div className="space-y-4">
              <motion.a
                href="https://web.telegram.org/a/#987073868"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaTelegram className="text-xl" />
                <span>Написать в Telegram</span>
              </motion.a>
              
              <motion.a
                href="https://wa.me/79183391232?text=Здравствуйте!%20У%20меня%20есть%20вопрос%20по%20поводу%20ремонта%20автомобиля"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaWhatsapp className="text-xl" />
                <span>Написать в WhatsApp</span>
              </motion.a>
              
              <div className="pt-4 border-t border-gray-700">
                <p className="text-sm text-gray-400 mb-3">Быстрая связь</p>
                <a
                  href="tel:+79181502346"
                  className="inline-flex items-center gap-2 bg-orange-500 text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-400 transition-colors"
                >
                  <FaPhone />
                  Позвонить сейчас
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Нижняя часть */}
        <motion.div
          className="border-t border-gray-700 pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <motion.p
                className="text-gray-400 text-sm"
                whileHover={{ color: "#f97316" }}
              >
                Copyright © – 2025 СТО «Кузов Профи». Все права защищены.
              </motion.p>
              <p className="text-gray-500 text-xs mt-1">
                Указанные цены на сайте носят информационный характер и не являются публичной офертой.
              </p>
            </div>
            
            <motion.div
              className="flex items-center gap-6 text-xs text-gray-500"
            >
              <motion.a
                href="/files/politika_konf.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition-colors cursor-pointer"
                whileHover={{ color: "#f97316" }}
              >
                Политика конфиденциальности
              </motion.a>
              <span>•</span>
              <motion.a
                href="https://isni.ru/upload/iblock/c7a/c7ad024bdbc6056213cb684a8a956ce5.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition-colors cursor-pointer"
                whileHover={{ color: "#f97316" }}
              >
                Публичная оферта
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}