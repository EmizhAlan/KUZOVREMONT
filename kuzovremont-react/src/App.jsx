import Navbar from "./components/Navbar";
import About from "./components/About"; // <- добавляем импорт
import Hero from "./components/Hero";
import Promotions from './components/Promotions';
import Services from "./components/Services";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import FAQAccordion from './components/FAQAccordion';
import FontLoader from './components/FontLoader';

function App() {
  return (
    <>
      <FontLoader />
      <Navbar />

      <Hero />
      <Services />
      <Promotions />
      <About />
      <FAQAccordion />
      <Contacts />
      <Footer />
    </>
  );
}

export default App;
