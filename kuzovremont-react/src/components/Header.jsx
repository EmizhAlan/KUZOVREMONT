import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";

export default function Header() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [tooltipStyle, setTooltipStyle] = useState({});
  const itemsRef = useRef([]);

  const priceItems = [
    { name: "Бампер передний", price: "от 6 000 руб.", image: "/images/bumper-front.jpg" },
    { name: "Капот", price: "от 7 000 руб.", image: "/images/hood.jpg" },
    { name: "Зеркало", price: "от 800 руб.", image: "/images/mirror.jpg" },
    { name: "Крыша", price: "от 10 000 руб.", image: "/images/roof.jpg" },
    { name: "Заднее крыло", price: "от 6 000 руб.", image: "/images/fender-rear.jpg" },
    { name: "Бампер задний", price: "от 6 000 руб.", image: "/images/bumper-rear.jpg" },
    { name: "Пороги", price: "от 4 000 руб.", image: "/images/sills.jpg" },
    { name: "Двери", price: "от 6 000 руб.", image: "/images/doors.jpg" },
    { name: "Ручка двери", price: "от 600 руб.", image: "/images/door-handle.jpg" },
    { name: "Переднее крыло", price: "от 5 000 руб.", image: "/images/fender-front.jpg" },
  ];

  const handleMouseEnter = (item, index) => {
    setHoveredItem(item);

    setTimeout(() => {
      if (itemsRef.current[index]) {
        const rect = itemsRef.current[index].getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

        // Центр элемента
        const centerX = rect.left + rect.width / 2 + scrollLeft;

        setTooltipStyle({
          left: centerX - 150,
          top: rect.bottom + scrollTop + 10,
        });
      }
    }, 10);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <header className="relative w-full min-h-[80vh] flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-b from-black to-gray-900">
      {/* Фоновые анимации */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-3xl -z-10"
        animate={{ 
          scale: [1, 1.2, 1], 
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Контент шапки */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-orange-500 mb-4 drop-shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1,
          ease: "easeOut",
          delay: 0.2
        }}
      >
        СТО «Кузов Профи»
      </motion.h1>

      <motion.p
        className="text-gray-300 text-lg md:text-xl max-w-3xl mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          delay: 0.5, 
          duration: 0.8,
          ease: "easeOut"
        }}
      >
        Онлайн оценка стоимости ремонта по фото. Как у официала, но на 45% выгоднее.
      </motion.p>

      {/* Кнопки действия */}
      <motion.div
        className="flex flex-col md:flex-row gap-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 0.7, 
          duration: 0.6,
          ease: "easeOut"
        }}
      >
        <motion.button 
          className="bg-orange-500 text-black px-6 py-3 rounded font-semibold relative overflow-hidden"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 25px rgba(249, 115, 22, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <motion.span
            className="relative z-10"
            whileHover={{ x: 2 }}
          >
            Отправить фото
          </motion.span>
          <motion.div
            className="absolute inset-0 bg-orange-600"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
        
        <motion.button 
          className="bg-transparent border border-orange-500 text-orange-500 px-6 py-3 rounded font-semibold relative overflow-hidden"
          whileHover={{ 
            scale: 1.05,
            backgroundColor: "#f97316",
            color: "#000"
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          Написать нам
        </motion.button>
      </motion.div>

      {/* Быстрые цены */}
      <div className="flex flex-wrap justify-center gap-4 z-10 relative">
        {priceItems.map((item, idx) => (
          <motion.div
            key={idx}
            ref={el => itemsRef.current[idx] = el}
            className="bg-black text-white px-4 py-2 rounded-lg shadow-lg hover:bg-orange-500 hover:text-black transition-all min-w-[140px] cursor-pointer relative overflow-hidden border border-gray-700"
            onMouseEnter={() => handleMouseEnter(item, idx)}
            onMouseLeave={handleMouseLeave}
            whileHover={{ 
              scale: 1.08,
              y: -5,
              boxShadow: "0 15px 30px rgba(249, 115, 22, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.4,
              delay: 0.8 + (idx * 0.05),
              ease: "easeOut"
            }}
          >
            {/* Подсветка при наведении */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-500/0"
              whileHover={{
                background: "linear-gradient(45deg, rgba(249,115,22,0.2) 0%, rgba(249,115,22,0.4) 100%)"
              }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="font-semibold relative z-10">{item.name}</div>
            <div className="relative z-10">{item.price}</div>
          </motion.div>
        ))}
      </div>

      {/* Всплывающее фото с улучшенной анимацией */}
      <AnimatePresence>
        {hoveredItem && (
          <motion.div
            className="fixed z-50 pointer-events-none"
            style={{
              left: `${tooltipStyle.left}px`,
              top: `${tooltipStyle.top}px`,
            }}
            initial={{ 
              opacity: 0, 
              y: 20,
              scale: 0.8,
              rotateX: 15
            }}
            animate={{ 
              opacity: 1, 
              y: 0,
              scale: 1,
              rotateX: 0
            }}
            exit={{ 
              opacity: 0, 
              y: 10,
              scale: 0.9 
            }}
            transition={{ 
              duration: 0.4,
              ease: "easeOut"
            }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-4 max-w-xs border border-orange-200"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0,0,0,0.25)"
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={hoveredItem.image}
                alt={hoveredItem.name}
                className="w-64 h-48 object-cover rounded-xl mb-3"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='192' viewBox='0 0 256 192'%3E%3Crect width='256' height='192' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%236b7280'%3EФото " + hoveredItem.name + "%3C/text%3E%3C/svg%3E";
                }}
              />
              <motion.div 
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="font-bold text-gray-800 text-lg mb-1">{hoveredItem.name}</p>
                <p className="text-orange-500 font-bold text-xl">{hoveredItem.price}</p>
              </motion.div>
            </motion.div>
            
            {/* Стрелка с анимацией */}
            <motion.div 
  className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border border-orange-200"
  style={{
    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
  }}
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ delay: 0.1 }}
/>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}