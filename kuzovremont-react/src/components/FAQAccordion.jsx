import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer, index, isOpen, onClick }) => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.maxHeight = isOpen
        ? `${contentRef.current.scrollHeight}px`
        : '0px';
    }
  }, [isOpen]);

  return (
    <motion.div
      className="faq-item"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        borderColor: "var(--accent-color, #f97316)",
        boxShadow: "0 10px 30px rgba(249, 115, 22, 0.1)"
      }}
    >
      <motion.button
        className="faq-question"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        whileHover={{ backgroundColor: "rgba(249, 115, 22, 0.05)" }}
        transition={{ duration: 0.2 }}
      >
        <div className="faq-question-content">
          <motion.div
            className="faq-index"
            whileHover={{ scale: 1.1 }}
          >
            {index + 1}
          </motion.div>
          <span className="faq-question-text">{question}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="faq-icon"
        >
          <div className="faq-icon-inner">
            <div className="faq-icon-line-horizontal" />
            <div className={`faq-icon-line-vertical ${isOpen ? 'faq-icon-line-vertical--hidden' : ''}`} />
          </div>
        </motion.div>
      </motion.button>
      
      <motion.div
        ref={contentRef}
        className="faq-answer-container"
        style={{ maxHeight: '0px' }}
        initial={false}
      >
        <div className="faq-answer-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.3, delay: isOpen ? 0.2 : 0 }}
            className="faq-answer-text"
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
          >
            <p>{answer}</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function FAQAccordion({ 
  title = "Частые вопросы",
  subtitle = "Ответы на самые популярные вопросы о наших услугах и процессе ремонта",
  faqData = defaultFaqData,
  accentColor = "#f97316",
  showCTA = true,
  ctaText = {
    title: "У вас что-то сломалось?",
    description: "Наши специалисты с радостью проконсультируют вас по всем вопросам",
    buttonText: "Написать в Telegram",
    buttonLink: "https://web.telegram.org/a/#987073868"
  }
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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

  return (
    <section className="faq-section">
      <style jsx>{`
        .faq-section {
          --accent-color: ${accentColor};
        }
      `}</style>
      
      <div className="faq-container">
        <motion.div
          className="faq-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="faq-title">
            {title}
          </h2>
          <div className="faq-underline" />
          <p className="faq-subtitle">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          className="faq-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              index={index}
              isOpen={openIndex === index}
              onClick={() => handleItemClick(index)}
            />
          ))}
        </motion.div>

        {showCTA && (
  <motion.div
    className="faq-cta"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.5 }}
    viewport={{ once: true }}
  >
    <div className="cta-content">
      {/* Иконка */}
      <div className="cta-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      
      <h3 className="faq-cta-title">
        {ctaText.title}
      </h3>
      <p className="faq-cta-description">
        {ctaText.description}
      </p>
      
      {/* Две кнопки */}
      <div className="cta-buttons">
        <motion.a
          href={ctaText.buttonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button cta-button-primary"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 15px 30px rgba(249, 115, 22, 0.4)"
          }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="button-text">Отправить фото</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 7L19 13L13 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.a>
        
        <motion.a
          href="tel:+79999999999" // Замените на ваш номер телефона
          className="cta-button cta-button-secondary"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 15px 30px rgba(255, 255, 255, 0.1)"
          }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="button-text">Узнать цену</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 16.92V19.92C22 20.52 21.49 21.03 20.92 21.05C20.28 21.08 19.63 21.11 18.99 21.11C15.14 21.11 11.48 19.76 8.64 17.36C5.8 14.96 3.92 11.69 3.24 8.08C3.09 7.29 3 6.5 3 5.71C3 5.11 3.51 4.6 4.1 4.6H7.1C7.67 4.6 8.14 5.07 8.22 5.64C8.38 6.85 8.68 8.03 9.12 9.16C9.23 9.47 9.14 9.82 8.88 10.04L7.21 11.47C8.46 14.17 10.54 16.25 13.24 17.5L14.67 15.83C14.89 15.56 15.24 15.47 15.55 15.59C16.68 16.03 17.86 16.33 19.07 16.49C19.65 16.57 20.12 17.05 20.12 17.62L20.12 17.63Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.a>
      </div>
    </div>
    
    {/* Декоративные элементы */}
    <div className="cta-decoration cta-decoration-1"></div>
    <div className="cta-decoration cta-decoration-2"></div>
  </motion.div>
)}
      </div>

      <style jsx>{`
        .faq-section {
          padding: 5rem 1.5rem;
          background: linear-gradient(to bottom, #000, #111827);
        }
        
        .faq-container {
          max-width: 64rem;
          margin: 0 auto;
        }
        
        .faq-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        
        .faq-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: var(--accent-color);
          margin-bottom: 1rem;
        }
        
        @media (min-width: 768px) {
          .faq-title {
            font-size: 3rem;
          }
        }
        
        .faq-underline {
          width: 5rem;
          height: 0.125rem;
          background-color: var(--accent-color);
          margin: 0 auto 1rem;
        }
        
        .faq-subtitle {
          color: #d1d5db;
          font-size: 1.125rem;
          max-width: 42rem;
          margin: 0 auto;
        }
        
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .faq-item {
          background: rgba(31, 41, 55, 0.3);
          border-radius: 1rem;
          border: 1px solid rgba(55, 65, 81, 0.5);
          overflow: hidden;
        }
        
        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          padding: 1.5rem;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
          color: inherit;
        }
        
        .faq-question-content {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .faq-index {
          width: 2rem;
          height: 2rem;
          background-color: var(--accent-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 0.875rem;
          flex-shrink: 0;
        }
        
        .faq-question-text {
          font-size: 1.125rem;
          font-weight: 600;
          color: white;
          padding-right: 1rem;
        }
        
        .faq-icon {
          flex-shrink: 0;
        }
        
        .faq-icon-inner {
          width: 1.5rem;
          height: 1.5rem;
          position: relative;
        }
        
        .faq-icon-line-horizontal {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          width: 100%;
          height: 0.125rem;
          background-color: var(--accent-color);
          border-radius: 0.125rem;
        }
        
        .faq-icon-line-vertical {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0.125rem;
          height: 100%;
          background-color: var(--accent-color);
          border-radius: 0.125rem;
          transition: opacity 0.3s;
        }
        
        .faq-icon-line-vertical--hidden {
          opacity: 0;
        }
        
        .faq-answer-container {
          overflow: hidden;
          transition: max-height 0.5s ease-in-out;
        }
        
        .faq-answer-content {
          padding: 0 1.5rem 1.5rem;
        }
        
        .faq-answer-text {
          color: #d1d5db;
          line-height: 1.625;
          border-left: 2px solid rgba(249, 115, 22, 0.5);
          padding-left: 1rem;
        }
        
        .faq-cta {
          text-align: center;
          margin-top: 3rem;
          background: rgba(249, 115, 22, 0.1);
          border-radius: 1rem;
          padding: 2rem;
          border: 1px solid rgba(249, 115, 22, 0.3);
        }
        
        .faq-cta-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: white;
          margin-bottom: 1rem;
        }
        
        .faq-cta-description {
          color: #d1d5db;
          margin-bottom: 1.5rem;
        }
        
        .faq-cta-button {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background-color: var(--accent-color);
          color: black;
          padding: 1rem 2rem;
          border-radius: 9999px;
          font-weight: bold;
          font-size: 1.125rem;
          text-decoration: none;
          transition: background-color 0.2s;
        }
        
        .faq-cta-button:hover {
          background-color: rgba(249, 115, 22, 0.8);
        }

        .faq-cta {
  text-align: center;
  margin-top: 4rem;
  background: linear-gradient(135deg, rgba(31, 41, 55, 0.9) 0%, rgba(17, 24, 39, 0.9) 100%);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 3rem 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.cta-content {
  position: relative;
  z-index: 2;
}

.cta-icon {
  color: var(--accent-color);
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
}

.cta-icon svg {
  filter: drop-shadow(0 4px 8px rgba(249, 115, 22, 0.3));
}

.faq-cta-title {
  font-size: 2rem;
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.faq-cta-description {
  color: #cbd5e1;
  font-size: 1.125rem;
  margin-bottom: 2.5rem;
  line-height: 1.6;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  font-weight: 300;
}

/* Контейнер для двух кнопок */
.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

/* Общие стили для кнопок */
.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 2rem;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1.125rem;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  min-width: 200px;
  justify-content: center;
}

.cta-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.cta-button:hover::before {
  left: 100%;
}

/* Основная кнопка (Telegram) */
.cta-button-primary {
  background: linear-gradient(135deg, var(--accent-color), #ea580c);
  color: white;
  box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
  border: 2px solid transparent;
}

.cta-button-primary:hover {
  background: linear-gradient(135deg, #ea580c, var(--accent-color));
  transform: translateY(-2px);
  box-shadow: 0 15px 30px rgba(249, 115, 22, 0.4);
}

/* Вторичная кнопка (Звонок) */
.cta-button-secondary {
  background: transparent;
  color: #f8fafc;
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.cta-button-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 15px 30px rgba(255, 255, 255, 0.1);
}

.button-text {
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* Декоративные элементы */
.cta-decoration {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent-color) 0%, transparent 70%);
  opacity: 0.1;
  z-index: 1;
}

.cta-decoration-1 {
  width: 120px;
  height: 120px;
  top: -30px;
  right: -30px;
  animation: float 6s ease-in-out infinite;
}

.cta-decoration-2 {
  width: 80px;
  height: 80px;
  bottom: -20px;
  left: -20px;
  animation: float 8s ease-in-out infinite reverse;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .faq-cta {
    padding: 2.5rem 1.5rem;
    margin-top: 3rem;
  }
  
  .faq-cta-title {
    font-size: 1.75rem;
  }
  
  .faq-cta-description {
    font-size: 1rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    gap: 1rem;
  }
  
  .cta-button {
    width: 100%;
    max-width: 280px;
    padding: 1rem 1.5rem;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .cta-buttons {
    gap: 0.75rem;
  }
  
  .cta-button {
    min-width: auto;
    padding: 0.875rem 1.25rem;
    font-size: 0.9rem;
  }
}
          
      `}</style>
    </section>
  );
}

// Данные по умолчанию
const defaultFaqData = [
  {
    question: 'Можно ли присутствовать при ремонте автомобиля?',
    answer: 'Да, можно. Но важно соблюдать технику безопасности — поэтому будьте рядом с мастером. А ещё у нас есть уютная зона ожидания прямо на станции — там комфортнее.',
  },
  {
    question: 'Можно ли приехать со своими запчастями?',
    answer: 'Конечно. Мы работаем и с вашими запчастями — просто заранее предупредите мастера, чтобы он всё проверил и согласовал установку.',
  },
  {
    question: 'Вы проводите регламентное ТО?',
    answer: 'Да, закон разрешает нам проводить техническое обслуживание по регламенту. Но если ваш автомобиль на гарантии у дилера, в будущем они могут отказать в гарантийном ремонте — имейте это в виду.',
  },
  {
    question: 'Поможете с доставкой машины в сервис, если она сломалась далеко от дома?',
    answer: 'Пока такой услуги нет. Когда появится — мы обязательно расскажем.',
  },
  {
    question: 'Нужно ли мыть машину перед визитом в сервис?',
    answer: 'Необязательно. Если нужна техническая мойка для осмотра — мы сделаем её на месте.',
  },
  {
    question: 'Вы даёте гарантию на ремонт?',
    answer: 'Да, у нас есть гарантия и на ремонтные работы, и на установленные запчасти. Сроки зависят от вида ремонта — мастер всё объяснит до начала работ.',
  },
];