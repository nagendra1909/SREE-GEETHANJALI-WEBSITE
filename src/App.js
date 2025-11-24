import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import AcademicPrograms from './components/AcademicPrograms';
import CampusLife from './components/CampusLife';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Hero />
      <About />
      <Features />
      <AcademicPrograms />
      <CampusLife />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
