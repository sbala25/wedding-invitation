import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import Parents from './components/Parents';
import EventDetails from './components/EventDetails';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <OurStory />
      <Parents />
      <EventDetails />
      <Footer />
    </div>
  );
}

export default App;
