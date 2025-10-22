import { motion } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";

export default function Navbar() {
  const scrollToContacts = () => {
    const contactsSection = document.getElementById('contacts');
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPrice = () => {
    const contactsSection = document.getElementById('services');
    if (contactsSection) {
      contactsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToHero = () => {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/80 border-b border-orange-500/40"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <motion.button
          onClick={scrollToHero}
          className="text-2xl font-bold text-orange-500 tracking-wide cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          KUZOV<span className="text-gray-100">REMONT</span>
        </motion.button>

        <div className="flex items-center gap-8 text-gray-300 font-medium">
          
          <button 
            onClick={scrollToPrice}
            className="hover:text-orange-400 transition"
          >
            Услуги
          </button>
          <button 
            onClick={scrollToContacts}
            className="hover:text-orange-400 transition"
          >
            Контакты
          </button>
          <a
            href="tel:+79183391232"
            className="flex items-center gap-2 bg-orange-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-orange-400 transition"
          >
            <FaPhoneAlt /> Позвонить
          </a>
        </div>
      </div>
    </motion.nav>
  );
}