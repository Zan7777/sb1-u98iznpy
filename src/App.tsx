import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Resources from './components/Resources';
import Blog from './components/Blog';
import Portfolio from './components/Portfolio';
import ValueHub from './components/ValueHub';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  return (
    <div className="bg-black text-white relative overflow-x-hidden">
      <AnimatedBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Resources />
        <Blog />
        <Portfolio />
        <ValueHub />
      </main>
      <Footer />
    </div>
  );
}

export default App;