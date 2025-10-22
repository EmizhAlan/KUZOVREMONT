import { motion } from "framer-motion";
import { FaAward, FaUsers, FaPercentage, FaThumbsUp, FaCog, FaShieldAlt, FaRocket, FaTools, FaPaintRoller, FaCar, FaClock, FaMedal } from "react-icons/fa";

export default function About() {
  const features = [
    {
      icon: <FaAward className="text-2xl" />,
      title: "10+ ЛЕТ",
      description: "На рынке авторемонта"
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "2000+",
      description: "Довольных клиентов"
    },
    {
      icon: <FaPercentage className="text-2xl" />,
      title: "-45%",
      description: "Экономия против дилеров"
    },
    {
      icon: <FaThumbsUp className="text-2xl" />,
      title: "98%",
      description: "Положительных отзывов"
    }
  ];

  const advantages = [
    {
      icon: <FaCog className="text-3xl" />,
      number: "01",
      title: "Собственное помещение",
      description: "Работаем в собственном техцентре без арендной платы, что позволяет значительно снизить стоимость услуг"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      number: "02",
      title: "Прямые поставки запчастей",
      description: "Сотрудничаем напрямую с производителями и официальными дистрибьюторами автозапчастей"
    },
    {
      icon: <FaRocket className="text-3xl" />,
      number: "03",
      title: "Работаем без посредников",
      description: "Отсутствие менеджеров и посредников позволяет оптимизировать процесс и снизить затраты"
    }
  ];

  const services = [
    {
      icon: <FaTools />,
      title: "Кузовной ремонт",
      items: ["Восстановление геометрии", "Ремонт жестянки", "Замена элементов кузова"]
    },
    {
      icon: <FaPaintRoller />,
      title: "Покраска",
      items: ["Локальная покраска", "Полная покраска", "Подбор цвета по VIN"]
    },
    {
      icon: <FaCar />,
      title: "Дополнительные услуги",
      items: ["Стапельные работы", "Удаление вмятин", "Антикоррозийная обработка"]
    }
  ];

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-16 bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Заголовок */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
            О компании
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mb-4" />
          <p className="text-gray-300 text-lg max-w-4xl mx-auto">
            СТО «КузовПрофи» - ведущий специалист по кузовному ремонту в Краснодаре с 2015 года. 
            Мы объединяем качество официальных дилеров и доступные цены частных сервисов.
          </p>
        </motion.div>

        {/* Основная информация */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Почему выбирают нас?
            </h3>
            <p className="text-gray-300 text-base leading-relaxed">
              <strong>СТО «КузовПрофи»</strong> - это современный техцентр, специализирующийся 
              на комплексном кузовном ремонте и покраске автомобилей любых марок. 
              Наш подход сочетает в себе высокое качество работ как у официальных дилеров, 
              но при этом стоимость услуг на 45% выгоднее за счет оптимизации бизнес-процессов 
              и прямых поставок материалов.
            </p>
            
            <div className="space-y-4">
              {[
                {
                  icon: <FaTools className="text-orange-500" />,
                  text: "Современное оборудование - работаем на профессиональном итальянском и немецком оборудовании, включая стапельные системы, окрасочные камеры и компьютерные системы диагностики"
                },
                {
                  icon: <FaMedal className="text-orange-500" />,
                  text: "Опытные специалисты - в нашей команде работают сертифицированные мастера с многолетним опытом, прошедшие обучение у ведущих производителей"
                },
                {
                  icon: <FaShieldAlt className="text-orange-500" />,
                  text: "Гарантия качества - предоставляем официальную гарантию 2 года на все виды кузовных работ и 1 год на лакокрасочное покрытие"
                },
                {
                  icon: <FaClock className="text-orange-500" />,
                  text: "Сжатые сроки - большинство работ выполняем в течение 1-3 дней благодаря отлаженным процессам и наличию всех необходимых запчастей на складе"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gray-800/30 rounded-lg border border-gray-700"
                  whileHover={{ x: 5, borderColor: "#f97316" }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              variants={itemVariants}
              className="bg-gray-800/50 rounded-xl p-6 border border-orange-500/20"
            >
              <h4 className="text-xl font-bold text-orange-500 mb-6 text-center">
                Наши преимущества в цифрах
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-4 bg-gray-700/30 rounded-lg border border-gray-600"
                    whileHover={{ scale: 1.05, borderColor: "#f97316" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-orange-500 mb-2">
                      {feature.icon}
                    </div>
                    <div className="font-bold text-white text-lg mb-1">
                      {feature.title}
                    </div>
                    <div className="text-gray-300 text-xs">
                      {feature.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gray-800/50 rounded-xl p-6 border border-orange-500/20"
            >
              <h4 className="text-xl font-bold text-orange-500 mb-4 text-center">
                Основные направления
              </h4>
              <div className="space-y-4">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-orange-500 mt-1">
                      {service.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-sm mb-1">
                        {service.title}
                      </h5>
                      <p className="text-gray-400 text-xs">
                        {service.items.join(", ")}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Преимущества */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-3xl font-bold text-center text-white mb-8"
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            Почему ремонт у нас стоит так дешево
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 rounded-xl p-6 border border-orange-500/20 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: "#f97316" }}
              >
                <div className="text-4xl font-bold text-orange-500 mb-3">
                  {advantage.number}
                </div>
                <div className="text-orange-500 mb-3">
                  {advantage.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-3">
                  {advantage.title}
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {advantage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Дополнительная информация */}
        <motion.div
          className="bg-gray-800/50 rounded-xl p-8 border border-orange-500/20 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-orange-500 mb-4 text-center">
            Наша философия
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <p className="mb-4 leading-relaxed">
                Мы убеждены, что качественный кузовной ремонт должен быть доступен каждому. 
                Поэтому постоянно работаем над оптимизацией процессов, закупаем материалы 
                крупными партиями и инвестируем в современное оборудование.
              </p>
              <p className="leading-relaxed">
                Наш принцип - прозрачность и честность. Вы всегда знаете, за что платите, 
                и можете быть уверены в качестве выполненных работ.
              </p>
            </div>
            <div>
              <p className="mb-4 leading-relaxed">
                С 2015 года мы отремонтировали более 2000 автомобилей и заслужили репутацию 
                надежного партнера. Наши клиенты возвращаются к нам снова и рекомендуют нас 
                друзьям и знакомым.
              </p>
              <p className="leading-relaxed">
                Мы работаем с любыми марками автомобилей - от бюджетных до премиальных 
                моделей, гарантируя одинаково высокое качество для всех.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA секция */}
        <motion.div
          className="text-center bg-orange-500/10 rounded-xl p-8 border border-orange-500/20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Готовы начать ремонт?
          </h3>
          <p className="text-gray-300 text-base mb-6 max-w-2xl mx-auto">
            Приезжайте к нам в сервис для бесплатной диагностики или отправьте фото повреждения 
            для предварительной оценки стоимости. Ответим в течение 15 минут!
          </p>
          <motion.a
            href="https://t.me/+987073868"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 text-black px-8 py-4 rounded-full font-bold text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📸 Отправить фото на оценку
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}