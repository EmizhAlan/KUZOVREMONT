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
          className="text-center mb-16"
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

        {/* Ключевые преимущества */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Собственный техцентр",
                description: "Работаем без арендной платы",
                details: "Снижаем стоимость услуг за счет отсутствия арендных расходов"
              },
              {
                number: "02",
                title: "Прямые поставки",
                description: "Напрямую от производителей",
                details: "Исключаем наценки посредников на запчасти"
              },
              {
                number: "03", 
                title: "Без посредников",
                description: "Оптимизированные процессы",
                details: "Отсутствие менеджеров снижает затраты"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-orange-500 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute top-6 right-6 text-5xl font-black text-gray-600/30 group-hover:text-orange-500/20 transition-colors">
                  {item.number}
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-orange-500 font-semibold mb-3 text-lg">
                    {item.description}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Блок с графиком работы */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-transparent rounded-2xl p-6 border-l-4 border-orange-500">
            <div className="flex items-center gap-4">
              <FaClock className="text-orange-500 text-2xl" />
              <div>
                <h4 className="text-white font-bold text-lg">Работаем без выходных</h4>
                <p className="text-gray-300">Пн-Вс: 9:00-21:00 • Срочный ремонт за 24 часа</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Статистика */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700">
            <motion.h3 
              className="text-3xl font-bold text-center text-white mb-12"
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <span className="text-orange-500">КузовПрофи</span> в цифрах
            </motion.h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  value: "10+",
                  label: "Лет опыта",
                  description: "На рынке авторемонта"
                },
                {
                  value: "2000+", 
                  label: "Клиентов",
                  description: "Довольных работой"
                },
                {
                  value: "45%",
                  label: "Экономия",
                  description: "Против дилеров"
                },
                {
                  value: "98%",
                  label: "Отзывов",
                  description: "Рекомендуют нас"
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-white font-semibold mb-1 text-lg">
                    {stat.label}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stat.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Блок процесса работы */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Как мы работаем</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              {[
                { step: "01", title: "Диагностика", desc: "Бесплатный осмотр" },
                { step: "02", title: "Расчет", desc: "Смета за 15 минут" },
                { step: "03", title: "Ремонт", desc: "Качественные работы" },
                { step: "04", title: "Результат", desc: "Сдача автомобиля" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm mx-auto mb-2">
                    {item.step}
                  </div>
                  <div className="font-bold text-white mb-1">{item.title}</div>
                  <div className="text-gray-400 text-xs">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Основная информация */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Почему выбирают нас?
              </h3>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                <strong>СТО «КузовПрофи»</strong> - это современный техцентр, специализирующийся 
                на комплексном кузовном ремонте и покраске автомобилей любых марок. 
                Наш подход сочетает в себе высокое качество работ как у официальных дилеров, 
                но при этом стоимость услуг на 45% выгоднее за счет оптимизации бизнес-процессов 
                и прямых поставок материалов. 
                <br></br><br></br>
                Наш уникальный подход гармонично сочетает в себе безупречное качество работ, соответствующее 
                стандартам официальных дилеров, но при этом стоимость услуг остается на 45% выгоднее благодаря 
                глубокой оптимизации всех бизнес-процессов и налаженной системе прямых поставок материалов от 
                проверенных производителей.
                <br /><br />Мы инвестируем в современное оборудование и регулярно обучаем наших специалистов, 
                что позволяет нам поддерживать высочайшие стандарты качества при доступной цене. 
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  icon: <FaTools className="text-orange-500 text-xl" />,
                  text: "Современное оборудование - работаем на профессиональном итальянском и немецком оборудовании, включая стапельные системы, окрасочные камеры и компьютерные системы диагностики"
                },
                {
                  icon: <FaMedal className="text-orange-500 text-xl" />,
                  text: "Опытные специалисты - в нашей команде работают сертифицированные мастера с многолетним опытом, прошедшие обучение у ведущих производителей"
                },
                {
                  icon: <FaShieldAlt className="text-orange-500 text-xl" />,
                  text: "Гарантия качества - предоставляем официальную гарантию 2 года на все виды кузовных работ и 1 год на лакокрасочное покрытие"
                },
                {
                  icon: <FaClock className="text-orange-500 text-xl" />,
                  text: "Сжатые сроки - большинство работ выполняем в течение 1-3 дней благодаря отлаженным процессам и наличию всех необходимых запчастей на складе"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-gray-800/30 rounded-xl border border-gray-700 hover:border-orange-500 transition-all duration-300"
                  whileHover={{ x: 5 }}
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

          <div className="space-y-8">
            {/* Услуги */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700"
            >
              <h4 className="text-2xl font-bold text-orange-500 mb-8 text-center">
                Основные направления
              </h4>
              <div className="space-y-6">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    className="group flex items-start gap-4 p-4 rounded-lg hover:bg-gray-700/30 transition-all duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-orange-500 mt-1 text-lg">
                      {service.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-lg mb-2 group-hover:text-orange-500 transition-colors">
                        {service.title}
                      </h5>
                      <ul className="text-gray-400 text-sm space-y-1">
                        {service.items.map((item, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Преимущества в цифрах */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700"
            >
              <h4 className="text-2xl font-bold text-orange-500 mb-8 text-center">
                Наши достижения
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-4 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-orange-500 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-orange-500 mb-3">
                      {feature.icon}
                    </div>
                    <div className="font-bold text-white text-lg mb-1">
                      {feature.title}
                    </div>
                    <div className="text-gray-300 text-sm">
                      {feature.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Преимущества стоимости */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          
          
          
        </motion.div>

        

        {/* CTA секция */}
        <motion.div
          className="text-center bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl p-10 border border-orange-500/30"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Готовы начать ремонт?
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Приезжайте к нам в сервис для бесплатной диагностики или отправьте фото повреждения 
            для предварительной оценки стоимости. Ответим в течение 15 минут!
          </p>
          <motion.a
            href="https://web.telegram.org/a/#987073868"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-5 rounded-full font-bold text-lg shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Отправить фото на оценку
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}