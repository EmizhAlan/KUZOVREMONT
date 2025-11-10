import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToContacts = () => {
    const contactsSection = document.getElementById('contacts');
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToPrice = () => {
    const contactsSection = document.getElementById('services');
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToHero = () => {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToReviews = () => {
    const aboutSection = document.getElementById('reviews');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };


  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Закрытие меню при клике на ссылку
  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/80 border-b border-orange-500/40"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 sm:px-6 sm:py-4">
          <motion.button
            onClick={scrollToHero}
            className="text-xl sm:text-2xl font-bold text-orange-500 tracking-wide cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            KUZOV<span className="text-gray-100">REMONT</span>
          </motion.button>

          {/* Десктопное меню */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-300 font-medium">
            <button 
              onClick={scrollToAbout}
              className="hover:text-orange-400 transition text-sm lg:text-base"
            >
              О компании
            </button>
            <button 
              onClick={scrollToPrice}
              className="hover:text-orange-400 transition text-sm lg:text-base"
            >
              Услуги
            </button>
            <button 
              onClick={scrollToContacts}
              className="hover:text-orange-400 transition text-sm lg:text-base"
            >
              Контакты
            </button>

            <button 
              onClick={scrollToReviews}
              className="hover:text-orange-400 transition text-sm lg:text-base"
            >
              Отзывы
            </button>
            
            <a
              href="tel:+79183391232"
              className="flex items-center gap-3 bg-orange-500 text-black px-3 py-2 lg:px-4 lg:py-2 rounded-full font-regular hover:bg-orange-400 transition"
            >
              <FaPhoneAlt /> <span className="hidden sm:inline">Позвонить</span>
            </a>
          </div>

          {/* Мобильное меню - гамбургер кнопка */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="tel:+79183391232"
              className="flex items-center gap-1 bg-orange-500 text-black px-2 py-1 rounded-full font-semibold hover:bg-orange-400 transition text-xs mr-2"
            >
              <FaPhoneAlt />
            </a>
            <button
              onClick={toggleMenu}
              className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer"
              aria-label="Открыть меню"
            >
              <motion.span
                className="block w-6 h-0.5 bg-orange-500 mb-1"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }}
              />
              <motion.span
                className="block w-6 h-0.5 bg-orange-500 mb-1"
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
              />
              <motion.span
                className="block w-6 h-0.5 bg-orange-500"
                animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Мобильное меню - выдвижная панель */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Затемнение фона */}
            <motion.div
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleNavClick}
            />
            
            {/* Боковое меню */}
            <motion.div
              className="fixed top-0 right-0 h-full w-64 bg-black/95 backdrop-blur-md border-l border-orange-500/40 z-50 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col h-full pt-20 px-6">
                {/* Кнопка закрытия */}
                <button
                  onClick={toggleMenu}
                  className="absolute top-4 right-4 text-orange-500 text-2xl p-2"
                  aria-label="Закрыть меню"
                >
                  <FaTimes />
                </button>

                {/* Навигационные ссылки */}
                <div className="flex flex-col gap-6">
                  <button
                    onClick={scrollToHero}
                    className="text-left text-2xl font-bold text-orange-500 mb-2"
                  >
                    KUZOV<span className="text-gray-100">REMONT</span>
                  </button>

                  <button
                    onClick={scrollToAbout}
                    className="text-xl text-gray-300 hover:text-orange-400 transition text-left py-3 border-b border-gray-700"
                  >
                    О компании
                  </button>

                  <button
                    onClick={scrollToPrice}
                    className="text-xl text-gray-300 hover:text-orange-400 transition text-left py-3 border-b border-gray-700"
                  >
                    Услуги
                  </button>

                  <button
                    onClick={scrollToContacts}
                    className="text-xl text-gray-300 hover:text-orange-400 transition text-left py-3 border-b border-gray-700"
                  >
                    Контакты
                  </button>

                  <button
                    onClick={scrollToReviews}
                    className="text-xl text-gray-300 hover:text-orange-400 transition text-left py-3 border-b border-gray-700"
                  >
                    Отзывы
                  </button>

                  {/* Телефон в мобильном меню */}
                  <div className="mt-4">
                    <a
                      href="tel:+79183391232"
                      className="flex items-center justify-center gap-3 bg-orange-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-orange-400 transition text-lg"
                    >
                      <FaPhoneAlt /> Позвонить
                    </a>
                    <p className="text-center text-gray-400 mt-3 text-sm">
                      +7 (918) 339-12-32
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}