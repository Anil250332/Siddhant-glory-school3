import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Institutions from './components/Institutions';
import Courses from './components/Courses';
import Teachers from './components/Teachers';
import About from './components/About';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import GalleryLoop from './components/GalleryLoop';
import Footer from './components/Footer';


function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-yellow-200 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Courses />
        <Institutions />
        <Teachers />
        <About />
        <Stats />
        <FAQ />
        <GalleryLoop />
      </main>
      <Footer />
    </div>
  );
}

export default App;
