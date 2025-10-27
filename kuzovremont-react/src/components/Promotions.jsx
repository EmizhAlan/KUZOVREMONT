import React, { useState, useEffect } from 'react';

const Promotions = () => {
  const promotions = [
    {
      title: "Дороже ремонт – больше экономия!",
      description: "При стоимости ремонта от 90,000 руб. Вы получаете скидку 10%",
      badge: "10% СКИДКА",
      icon: "https://cdn-icons-png.flaticon.com/128/8622/8622708.png",
      isImage: true,
    },
    {
      title: "Полировка фар в подарок",
      description: "При ремонте любой детали кузова - полировка фар в подарок!",
      badge: "БЕСПЛАТНО",
      icon: "https://cdn-icons-png.flaticon.com/128/1023/1023757.png",
      isImage: true,
    },
    {
      title: "Карандаш для подкраски в подарок",
      description: "При покраске любой детали кузова - карандаш для подкраски сколов в подарок",
      badge: "БЕСПЛАТНО",
      icon: "https://cdn-icons-png.flaticon.com/128/3190/3190249.png",
      isImage: true,
    }
  ];

  // Функция для получения времени до конца месяца
  const getTimeUntilEndOfMonth = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    // Получаем последний день месяца
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    lastDayOfMonth.setHours(23, 59, 59, 999); // Конец дня
    
    return lastDayOfMonth.getTime();
  };

  // Функция для получения начального времени
  const getInitialTime = () => {
    const savedEndTime = localStorage.getItem('promotionEndTime');
    const now = new Date().getTime();
    const endOfMonthTime = getTimeUntilEndOfMonth();
    
    // Всегда отсчитываем до конца текущего месяца
    const targetTime = endOfMonthTime;
    
    // Сохраняем время окончания акции
    localStorage.setItem('promotionEndTime', targetTime.toString());
    
    return calculateTimeLeft(targetTime - now);
  };

  const calculateTimeLeft = (distance) => {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Устанавливаем время окончания - конец текущего месяца
    const endOfMonthTime = getTimeUntilEndOfMonth();
    localStorage.setItem('promotionEndTime', endOfMonthTime.toString());

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endOfMonthTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
      } else {
        setTimeLeft(calculateTimeLeft(distance));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Форматируем время в один блок
  const formatTime = () => {
    const { days, hours, minutes, seconds } = timeLeft;
    return `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Рассчитываем прогресс для прогресс-бара
  const calculateProgress = () => {
    const now = new Date().getTime();
    const endOfMonthTime = getTimeUntilEndOfMonth();
    
    // Начало месяца
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const totalDuration = endOfMonthTime - startOfMonth.getTime();
    const elapsed = now - startOfMonth.getTime();
    
    return Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);
  };

  // Получаем текущий месяц для отображения
  const getCurrentMonthName = () => {
    const months = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    return months[new Date().getMonth()];
  };

  // Получаем количество дней до конца месяца (для отладки)
  const getDaysUntilEndOfMonth = () => {
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const diffTime = endOfMonth - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
      {/* Анимированный фон */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-500 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-500 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-green-500 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            АКЦИИ {getCurrentMonthName().toUpperCase()}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-300 text-lg">Специальные предложения до конца месяца</p>
          {/* Отладочная информация */}
          <p className="text-orange-300 text-sm mt-2">
            
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promotions.map((promo, index) => (
            <div 
              key={index}
              className="group relative bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 flex flex-col h-full"
              style={{
                animationDelay: `${index * 200}ms`,
                animation: `fadeInUp 0.6s ease-out ${index * 200}ms both`
              }}
            >
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-orange-500 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  {promo.isImage ? (
                    <img
                      src={promo.icon}
                      alt="Иконка акции"
                      className="w-10 h-10 filter brightness-0 invert"
                    />
                  ) : (
                    <span className="text-3xl text-white">
                      {promo.icon}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors duration-300 leading-tight">
                    {promo.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 text-sm">
                    {promo.description}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3 px-6 rounded-full text-center transform group-hover:scale-105 group-hover:shadow-lg transition-all duration-300 hover:from-orange-600 hover:to-orange-700">
                  {promo.badge}
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Секция с компактным таймером */}
        <div className="mt-12 text-center bg-gray-800/50 rounded-2xl p-8 border border-gray-700 backdrop-blur-sm">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="text-orange-400 font-semibold text-lg mb-2">
              До конца акции осталось:
            </div>
            
            {/* Единый блок времени */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white font-mono text-3xl md:text-4xl font-bold py-4 px-8 rounded-2xl border-2 border-orange-400 shadow-2xl shadow-orange-500/30 transition-all duration-300">
              {isClient ? formatTime() : '00:00:00:00'}
            </div>

            {/* Анимированный прогресс-бар */}
            <div className="w-full max-w-md mt-4">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${isClient ? calculateProgress() : 0}%`
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Начало месяца</span>
                <span>{isClient ? `${timeLeft.days}д ${timeLeft.hours}ч` : 'Загрузка...'}</span>
                <span>Конец {getCurrentMonthName()}</span>
              </div>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm mt-6">
            *Акции действуют до конца {getCurrentMonthName()}. Подробности уточняйте у менеджеров.
          </p>
        </div>

        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/30">
            Получить скидку сейчас!
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Promotions;