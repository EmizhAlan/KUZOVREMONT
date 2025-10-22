import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  // Состояние для чекбоксов соцсетей
  const [socials, setSocials] = useState({
    vk: false,
    telegram: true,
    ok: false,
    youtube: true,
    mir: false,
    visa: true
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      // Здесь можно добавить логику отправки на сервер
    }
  };

  const toggleSocial = (social) => {
    setSocials(prev => ({
      ...prev,
      [social]: !prev[social]
    }));
  };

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
        duration: 0.5
      }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-gray-300 px-6 py-12 border-t border-orange-500/20">
      <div className="max-w-7xl mx-auto">
        {/* Секция подписки на новости */}
        <motion.div 
          className="bg-gray-800/50 rounded-2xl p-8 mb-12 border border-orange-500/30"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Текстовая часть */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              <motion.h2 
                className="text-3xl font-bold text-white mb-4"
                variants={itemVariants}
              >
                Будьте в курсе новостей
              </motion.h2>
              <motion.p 
                className="text-gray-400 text-lg"
                variants={itemVariants}
              >
                Подпишитесь на рассылку и узнавайте первыми о новых услугах и акциях
              </motion.p>
            </motion.div>

            {/* Форма подписки */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Адрес почты"
                    className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                    required
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/25"
                  >
                    {subscribed ? '✓ Подписан' : 'Подписаться'}
                  </motion.button>
                </div>
                
                {subscribed && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-400 text-sm text-center"
                  >
                    Спасибо за подписку!
                  </motion.p>
                )}
              </form>

              {/* Соглашение */}
              <motion.p 
                className="text-gray-500 text-xs mt-4 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                Подписываясь на рассылку, я даю согласие на обработку персональных данных и на получение рекламных сообщений и новостей о товарах и услугах.
              </motion.p>
            </motion.div>
          </div>
        </motion.div>

        {/* Социальные сети и способы оплаты */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Социальные сети */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6 text-center">🌐 Мы в соцсетях</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { key: 'vk', label: 'Вконтакте', emoji: '👥' },
                { key: 'telegram', label: 'Telegram', emoji: '📱' },
                { key: 'ok', label: 'Одноклассники', emoji: '👨‍👩‍👧‍👦' },
                { key: 'youtube', label: 'YouTube', emoji: '🎥' },
                { key: 'mir', label: 'МИР', emoji: '💳' },
                { key: 'visa', label: 'VISA', emoji: '💳' }
              ].map((social, index) => (
                <motion.div
                  key={social.key}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all ${
                    socials[social.key] 
                      ? 'bg-orange-500/20 border-orange-500 text-white' 
                      : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-orange-400'
                  }`}
                  onClick={() => toggleSocial(social.key)}
                >
                  <div className="text-lg">{social.emoji}</div>
                  <span className="text-sm font-medium">{social.label}</span>
                  <div className={`w-4 h-4 border-2 rounded ml-auto ${
                    socials[social.key] 
                      ? 'bg-orange-500 border-orange-500' 
                      : 'border-gray-500'
                  }`}>
                    {socials[social.key] && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-full h-full bg-orange-500 rounded-sm"
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Способы оплаты */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700"
          >
            <h3 className="text-xl font-bold text-orange-500 mb-6 text-center">💳 Способы оплаты</h3>
            <div className="flex justify-center flex-wrap gap-4">
              {['Наличные', 'Банковская карта', 'Онлайн перевод', 'Рассрочка'].map((method, index) => (
                <motion.span
                  key={method}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    backgroundColor: "rgba(249, 115, 22, 0.1)",
                    borderColor: "rgb(249, 115, 22)"
                  }}
                  className="bg-gray-700 px-4 py-3 rounded-xl border-2 border-gray-600 transition-all cursor-pointer font-medium"
                >
                  {method}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Основной контент */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Контакты */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold text-orange-500 mb-6">📞 Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">📍</span>
                <p className="leading-relaxed">350053 г. Краснодар,<br />ул. Средняя, д. 32/8</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-orange-400">📱</span>
                <a href="tel:+79181502346" className="hover:text-orange-400 transition-colors font-semibold">
                  +7 (918) 150-23-46
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">⏰</span>
                <div>
                  <p className="font-semibold">Пн-Сб: с 8:00 до 20:00</p>
                  <p className="text-gray-400 text-sm">Вс: выходной</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Услуги */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold text-orange-500 mb-6">🔧 Услуги</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Кузовной ремонт', 'Покраска авто', 'Ремонт бамперов', 'Удаление вмятин'].map((service, index) => (
                <motion.div
                  key={service}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 hover:text-orange-400 transition-colors cursor-pointer"
                >
                  <motion.div 
                    className="w-2 h-2 bg-orange-400 rounded-full"
                    whileHover={{ scale: 1.5 }}
                  ></motion.div>
                  <span>{service}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Информация */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold text-orange-500 mb-6">ℹ️ Информация</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { icon: '📄', text: 'Гарантия' },
                { icon: '❓', text: 'Вопрос-ответ' },
                { icon: '🔒', text: 'Политика конфиденциальности' },
                { icon: '📝', text: 'Правила продажи' },
                { icon: '⚙️', text: 'Правила применения рекомендательных технологий' }
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 hover:text-orange-400 transition-colors cursor-pointer"
                >
                  <span className="text-orange-400">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Нижняя часть */}
        <motion.div 
          className="border-t border-gray-700 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center space-y-3">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-sm">
              <p className="text-gray-400">
                Copyright © 2025 KUZOVREMONT. Все права защищены
              </p>
              <span className="hidden md:block text-gray-600">•</span>
              <p className="text-gray-500">
                Цены носят информационный характер
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-6 text-xs text-gray-500">
              <motion.span whileHover={{ color: "#f97316" }} className="cursor-pointer">
                Политика обработки персональных данных
              </motion.span>
              <span className="hidden md:block">•</span>
              <motion.span whileHover={{ color: "#f97316" }} className="cursor-pointer">
                Правила продажи
              </motion.span>
              <span className="hidden md:block">•</span>
              <motion.span whileHover={{ color: "#f97316" }} className="cursor-pointer">
                Правила применения рекомендательных технологий
              </motion.span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}