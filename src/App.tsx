import Hero from './components/Hero';
import About from './components/About';
import Program from './components/Program';
import Actions from './components/Actions';
import Values from './components/Values';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Values />
      <Program />
      <Actions />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
