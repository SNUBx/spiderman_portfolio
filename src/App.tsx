/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Footer from './components/Footer';
import WebBackground from './components/WebBackground';
import WebShooter from './components/WebShooter';

export default function App() {
  const [theme, setTheme] = useState<'classic' | 'symbiote'>('classic');

  const toggleTheme = () => {
    setTheme(prev => prev === 'classic' ? 'symbiote' : 'classic');
  };

  return (
    <div 
      className="min-h-screen transition-colors duration-700 overflow-x-hidden selection:bg-spidey-red selection:text-white"
      data-theme={theme}
    >
      <WebBackground />
      <WebShooter />
      <Navbar onThemeToggle={toggleTheme} currentTheme={theme} />
      <main className="relative z-10 transition-colors duration-700">
        <Hero />
        <About />
        <Portfolio />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
