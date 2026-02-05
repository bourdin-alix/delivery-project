import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Avantages from './components/sections/Avantages';
import Partenaires from './components/sections/Partenaires';
import Temoignages from './components/sections/Temoignages';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Avantages />
        <Partenaires />
        <Temoignages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
