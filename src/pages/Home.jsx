// src/pages/Home.jsx
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Galeria from '../components/sections/Galeria';
import Especialidades from '../components/sections/Especialidades';
import Urgencias from '../components/sections/Urgencias';
import Agenda from '../components/sections/Agenda';
import PatagoniaBand from '../components/sections/PatagoniaBand';

const Home = () => {
  return (
    <div className="min-h-screen">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-primary-dark focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Galeria />
        <Especialidades />
        <Urgencias />
        <Agenda />
        <PatagoniaBand />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
