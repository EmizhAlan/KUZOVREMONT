// src/styles/globalStyles.js
import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  /* Подключение шрифтов */
  @font-face {
    font-family: 'GTEstiproDisplay';
    src: url('/fonts/gteestiprodisplay_regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
  }
  
  /* Добавьте остальные @font-face правила... */
  
  /* Применение ко всему тексту */
  body {
    font-family: 'GTEstiproDisplay', sans-serif;
    font-weight: 400;
  }
  
  * {
    font-family: inherit;
  }
`;