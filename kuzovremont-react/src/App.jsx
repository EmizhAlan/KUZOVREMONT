import Navbar from "./components/Navbar";
import About from "./components/About"; // <- добавляем импорт
import Hero from "./components/Hero";
import Promotions from './components/Promotions';
import Services from "./components/Services";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import FAQAccordion from './components/FAQAccordion';
import FontLoader from './components/FontLoader';
import { GlobalStyles } from './styles/globalStyles';
import Reviews from "./components/Reviews";
import TestFonts from './components/TestFonts'

function App() {
  return (
    <>
    <GlobalStyles />
      <FontLoader />
      <Navbar />
    

      <Hero />
      <Services />
      <Promotions />
      <About />
      <FAQAccordion />
      <Contacts />
      <Reviews />
      <Footer />
    </>
  );
}

export default App;
