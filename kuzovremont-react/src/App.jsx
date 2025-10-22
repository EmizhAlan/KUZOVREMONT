import Navbar from "./components/Navbar";
import About from "./components/About"; // <- добавляем импорт
import Hero from "./components/Hero";
import Promotions from './components/Promotions';
import Services from "./components/Services";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <Services />
      <Promotions />
      <About />
      <Contacts />
      <Footer />
    </>
  );
}

export default App;
