import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Benefits from './sections/Benefits';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import './index.css';

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <Benefits />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
