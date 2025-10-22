import { motion } from "framer-motion";
import { FaPhone, FaMapMarkerAlt, FaClock, FaCreditCard } from "react-icons/fa";

export default function Contacts() {
  return (
    <section id="contacts" className="pt-24 pb-16 bg-gradient-to-br from-gray-900 to-black text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Заголовок */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            Контакты
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Свяжитесь с нами для бесплатной консультации и расчета стоимости ремонта
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Левая колонка - Контактная информация */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Телефон */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <FaPhone className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Телефон</h3>
                  <a 
                    href="tel:+79181502346" 
                    className="text-2xl font-bold hover:text-orange-400 transition-colors"
                  >
                    +7 (918) 150-23-46
                  </a>
                  <p className="text-gray-300 mt-2">Звоните в любое рабочее время</p>
                </div>
              </div>
            </div>

            {/* Адрес */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <FaMapMarkerAlt className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Адрес</h3>
                  <p className="text-xl font-semibold">350053 г. Краснодар, ул. Средняя, д. 32/8</p>
                  <p className="text-gray-300 mt-2">Рядом с удобной парковкой</p>
                </div>
              </div>
            </div>

            {/* Режим работы */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <FaClock className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Режим работы</h3>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">Пн-Сб: с 8:00 до 20:00</p>
                    <p className="text-lg font-semibold text-gray-400">Вс: выходной</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Способы оплаты */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 p-3 rounded-full">
                  <FaCreditCard className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-orange-400">Способы оплаты</h3>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="bg-gray-700 px-4 py-2 rounded-lg">Наличные</span>
                    <span className="bg-gray-700 px-4 py-2 rounded-lg">Банковская карта</span>
                    <span className="bg-gray-700 px-4 py-2 rounded-lg">Безналичный расчет</span>
                    <span className="bg-gray-700 px-4 py-2 rounded-lg">Онлайн перевод</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Правая колонка - Карта */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-gray-700"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <iframe
              src="https://yandex.ru/map-widget/v1/?um=constructor%3A1a2b3c4d5e6f7g8h9i0j&amp;source=constructor"
              width="100%"
              height="500"
              frameBorder="0"
              title="Яндекс Карта - Наш автосервис в Краснодаре"
              className="rounded-2xl"
            ></iframe>
          </motion.div>
        </div>

        
       
      </div>
    </section>
  );
}