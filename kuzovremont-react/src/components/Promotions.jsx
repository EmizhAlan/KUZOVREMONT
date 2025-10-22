import React from 'react';

const Promotions = () => {
  const promotions = [
    {
      title: "Дороже ремонт – больше экономия!",
      description: "При стоимости ремонта от 90,000 руб. Вы получаете скидку 10%",
      badge: "10% СКИДКА",
      icon: "💰",
      iconColor: "text-yellow-400"
    },
    {
      title: "Полировка фар в подарок",
      description: "При ремонте любой детали кузова - полировка фар в подарок!",
      badge: "БЕСПЛАТНО",
      icon: "🔦",
      iconColor: "text-blue-400"
    },
    {
      title: "Карандаш для подкраски в подарок",
      description: "При покраске любой детали кузова - карандаш для подкраски сколов в подарок",
      badge: "БЕСПЛАТНО",
      icon: "🖊️",
      iconColor: "text-green-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
      {/* Анимированный фон */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-500 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-500 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-green-500 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Заголовок с анимацией */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent animate-pulse">
            СКИДКИ НА КУЗОВНОЙ РЕМОНТ АВТОМОБИЛЕЙ
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-300 text-lg">Специальные предложения этого месяца</p>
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
              {/* Блестящий уголок */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-orange-500 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Иконка с цветом и анимацией */}
              <div className={`text-4xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 ${promo.iconColor} drop-shadow-lg`}>
                {promo.icon}
              </div>

              {/* Заголовок */}
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-orange-400 transition-colors duration-300">
                {promo.title}
              </h3>

              {/* Описание */}
              <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300 flex-grow">
                {promo.description}
              </p>

              {/* Кнопка */}
              <div className="mt-auto">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3 px-6 rounded-full text-center transform group-hover:scale-105 group-hover:shadow-lg transition-all duration-300 hover:from-orange-600 hover:to-orange-700">
                  {promo.badge}
                </div>
              </div>

              {/* Подсветка при hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Счетчик акции */}
        <div className="mt-12 text-center bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-orange-400 font-semibold text-lg">
              🕐 Акция действительна:
            </div>
            <div className="flex gap-4">
              <div className="bg-orange-500 text-white px-4 py-2 rounded-lg font-mono text-xl shadow-lg">
                15
              </div>
              <div className="text-gray-300 self-center">дней</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            *Акции действуют до конца месяца. Подробности уточняйте у менеджеров.
          </p>
        </div>

        {/* Основная кнопка действия */}
        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/30">
            🎯 Получить скидку сейчас!
          </button>
        </div>
      </div>

      {/* Добавляем CSS анимации */}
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