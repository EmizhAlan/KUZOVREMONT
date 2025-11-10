import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";

export default function Hero() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [touchTimer, setTouchTimer] = useState(null);
  const [hoverTimer, setHoverTimer] = useState(null);
  const itemsRef = useRef([]);

  const priceItems = [
    { name: "Бампер передний", price: "от 6 000 ₽", image: "/images/cards/bamper.jpg" },
    { name: "Капот", price: "от 7 000 ₽", image: "/images/cards/hood.png" },
    { name: "Зеркало", price: "от 800 ₽", image: "/images/cards/mirror.jpg" },
    { name: "Крыша", price: "от 10 000 ₽", image: "/images/cards/roof.jpg" },
    { name: "Заднее крыло", price: "от 6 000 ₽", image: "/images/cards/fender-rear.jpg" },
    { name: "Бампер задний", price: "от 6 000 ₽", image: "/images/cards/bumper-rear.jpg" },
    { name: "Пороги", price: "от 4 000 ₽", image: "/images/cards/sills.jpg" },
    { name: "Двери", price: "от 6 000 ₽", image: "/images/cards/doors.jpg" },
    { name: "Ручка двери", price: "от 600 ₽", image: "/images/cards/door-handle.jpg" },
    { name: "Переднее крыло", price: "от 5 000 ₽", image: "/images/cards/fender-front.jpg" },
  ];

  const telegramLink = `https://web.telegram.org/a/#987073868`;

  // Обработчик для мобильных (долгое нажатие)
  const handleTouchStart = (item) => {
    const timer = setTimeout(() => {
      setSelectedItem(item);
    }, 500);
    setTouchTimer(timer);
  };

  const handleTouchEnd = () => {
    if (touchTimer) {
      clearTimeout(touchTimer);
      setTouchTimer(null);
    }
  };

  // Обработчик для десктопа с задержкой
  const handleMouseEnter = (item) => {
    // Очищаем предыдущий таймер
    if (hoverTimer) {
      clearTimeout(hoverTimer);
    }
    
    // Устанавливаем новый таймер с небольшой задержкой
    const timer = setTimeout(() => {
      setSelectedItem(item);
    }, 300); // 300ms задержка для десктопа
    
    setHoverTimer(timer);
  };

  const handleMouseLeave = () => {
    // Очищаем таймер при уходе мыши
    if (hoverTimer) {
      clearTimeout(hoverTimer);
      setHoverTimer(null);
    }
    setSelectedItem(null);
  };

  // Клик для мгновенного открытия на всех устройствах
  const handleClick = (item) => {
    // Очищаем все таймеры
    if (hoverTimer) {
      clearTimeout(hoverTimer);
      setHoverTimer(null);
    }
    if (touchTimer) {
      clearTimeout(touchTimer);
      setTouchTimer(null);
    }
    
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <section id="hero" className="w-full min-h-screen overflow-hidden bg-gradient-to-b from-black to-gray-900 px-3 sm:px-4 pb-8 sm:pb-20 pt-8 sm:pt-16 relative">
      {/* Видео на фоне */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/vid/viddd.mp4" type="video/mp4" />
        Ваш браузер не поддерживает видео.
      </video>
      
      {/* Затемнение поверх видео для лучшей читаемости текста */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-1"></div>

      <div className="relative w-full min-h-screen flex flex-col justify-between items-center text-center z-10">
        {/* Фоновые анимированные круги */}
        <motion.div
          className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-orange-500/20 rounded-full blur-3xl -z-10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-red-500/20 rounded-full blur-3xl -z-10 top-10 left-4"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute w-[350px] h-[350px] sm:w-[600px] sm:h-[600px] bg-yellow-400/10 rounded-full blur-3xl -z-10 bottom-5 right-4"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />

        {/* Основной контент */}
        <div className="flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto py-8 sm:py-0">
          {/* Основной заголовок */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-ultrabold text-orange-500 mb-4 sm:mb-6 drop-shadow-lg px-2 mt-20 sm:mt-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            СТО «Кузов Профи»
          </motion.h1>

          {/* Подзаголовок */}
          <motion.p
            className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl lg:max-w-3xl mb-6 sm:mb-8 leading-relaxed px-2 mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Премиальное качество, современное оборудование и гарантия результата.<br className="hidden sm:block" />
            Онлайн оценка стоимости ремонта по фото. Как у официала, но на 45% выгоднее.
          </motion.p>

          {/* Кнопки действия */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12 w-full max-w-xs sm:max-w-md px-2 mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.a
              href={telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3 bg-gradient-to-r from-orange-500 to-red-500 text-black font-semibold rounded-full shadow-lg relative overflow-hidden text-sm sm:text-base min-h-[44px]"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(249, 115, 22, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              
              <span className="whitespace-nowrap">Отправить фото</span>
            </motion.a>
            
            <motion.a
              href={telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3 bg-transparent border-2 border-orange-500 text-orange-500 font-semibold rounded-full text-sm sm:text-base min-h-[44px] hover:bg-orange-500 hover:text-black transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(249, 115, 22, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              
              <span className="whitespace-nowrap">Написать нам</span>
            </motion.a>
          </motion.div>

          {/* УСЛУГИ И ЦЕНЫ */}
          <motion.div 
            className="max-w-4xl mx-auto w-full px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <motion.h2 
              className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Популярные услуги и цены
            </motion.h2>
            
            {/* Сетка услуг */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 z-10 relative">
              {priceItems.map((item, idx) => (
                <motion.button
                  key={idx}
                  ref={el => itemsRef.current[idx] = el}
                  className="bg-black/80 backdrop-blur-sm text-white p-3 sm:p-4 rounded-xl shadow-lg hover:bg-orange-500 hover:text-black transition-all cursor-pointer relative overflow-hidden border border-gray-700/50 text-center min-h-[80px] flex flex-col justify-center group"
                  onMouseEnter={() => {}}
                  onMouseLeave={() => {}}
                  onTouchStart={() => handleTouchStart(item)}
                  onTouchEnd={handleTouchEnd}
                  onClick={() => setSelectedItem(item)}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.4,
                    delay: 0.9 + (idx * 0.03),
                    ease: "easeOut"
                  }}
                >
                  {/* Индикатор загрузки для десктопа */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500/0 group-hover:bg-orange-500/50 transition-colors duration-300"
                    initial={{ scaleX: 0 }}
                    whileHover={{ 
                      scaleX: 1,
                      transition: { duration: 0.3, delay: 0.1 }
                    }}
                  />
                  
                  <div className="font-semibold text-xs sm:text-sm leading-tight mb-1">
                    {item.name}
                  </div>
                  <div className="text-orange-400 font-bold text-xs sm:text-sm group-hover:text-black transition-colors">
                    {item.price}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Дополнительная информация - ПЕРЕМЕЩЕНА ВНИЗ */}
        <motion.div 
          className="w-full text-center text-gray-400 px-2 pb-4 sm:pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <p className="text-xs sm:text-sm">Работаем с 2015 года • Гарантия 2 года • Бесплатная диагностика</p>
        </motion.div>

        {/* МОДАЛЬНОЕ ОКНО ДЛЯ УСЛУГИ */}
        <AnimatePresence>
          {selectedItem && (
            <>
              {/* Затемнение фона */}
              <motion.div
                className="fixed inset-0 bg-black/70 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
              />
              
              {/* Модальное окно */}
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  type: "spring", 
                  damping: 25, 
                  stiffness: 300,
                  duration: 0.3
                }}
              >
                <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-auto overflow-hidden border-2 border-orange-500/20">
                  {/* Изображение */}
                  <div className="w-full h-48 bg-gray-200 relative">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%236b7280'%3E" + selectedItem.name + "%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                  
                  {/* Контент */}
                  <div className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {selectedItem.name}
                    </h3>
                    <p className="text-orange-500 font-bold text-3xl mb-6">
                      {selectedItem.price}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={closeModal}
                        className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm sm:text-base"
                      >
                        Закрыть
                      </button>
                      <a
                        href={telegramLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors text-sm sm:text-base"
                        onClick={closeModal}
                      >
                        Узнать подробнее
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}