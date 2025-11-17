import React from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}