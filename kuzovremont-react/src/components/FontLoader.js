// src/components/FontLoader.js
import { useEffect } from 'react';

const FontLoader = () => {
  useEffect(() => {
    // Создаем стили для шрифтов динамически
    const fontStyles = `
      @font-face {
        font-family: 'GT Eesti Pro Display';
        src: url('/fonts/gteestiprodisplay_regular.otf') format('opentype');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
      }
      
      @font-face {
        font-family: 'GT Eesti Pro Display';
        src: url('/fonts/gteestiprodisplay_medium.otf') format('opentype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
      }
      
      @font-face {
        font-family: 'GT Eesti Pro Display';
        src: url('/fonts/gteestiprodisplay_bold.otf') format('opentype');
        font-weight: 700;
        font-style: normal;
        font-display: swap;
      }
      
      body {
        font-family: 'GT Eesti Pro Display', sans-serif;
      }
    `;

    const styleElement = document.createElement('style');
    styleElement.textContent = fontStyles;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return null;
};

export default FontLoader;