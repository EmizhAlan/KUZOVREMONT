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
    title: "Остались вопросы?",
    description: "Напишите нам в Telegram — ответим в течение 15 минут!",
    buttonText: "💬 Написать в Telegram",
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
            <h3 className="faq-cta-title">
              {ctaText.title}
            </h3>
            <p className="faq-cta-description">
              {ctaText.description}
            </p>
            <motion.a
              href={ctaText.buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="faq-cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {ctaText.buttonText}
            </motion.a>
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