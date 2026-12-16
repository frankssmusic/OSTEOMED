// src/components/sections/Galeria.jsx
import React from 'react';
import { galeria } from '../../constants/data';

// Etiqueta siempre visible (también en celular y con teclado)
const Etiqueta = ({ texto, grande }) => (
  <div
    className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-primary-deeper/90 to-transparent"
  >
    <span className={`text-white font-semibold ${grande ? 'text-xl' : 'text-sm'}`}>{texto}</span>
  </div>
);

const Galeria = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-semibold text-gray-700 mb-4">
            Nuestras Instalaciones
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Foto grande izquierda */}
          <figure className="md:col-span-2 relative group overflow-hidden rounded-lg">
            <img
              src={galeria[0].imagen}
              alt={galeria[0].label}
              width="800"
              height="533"
              loading="lazy"
              className="w-full h-96 object-cover motion-safe:group-hover:scale-105 transition-transform duration-300"
            />
            <Etiqueta texto={galeria[0].label} grande />
          </figure>

          {/* Grid de 4 fotos pequeñas derecha */}
          <div className="grid grid-cols-2 gap-4">
            {galeria.slice(1).map((item) => (
              <figure key={item.label} className="relative group overflow-hidden rounded-lg">
                <img
                  src={item.imagen}
                  alt={item.label}
                  width="800"
                  height="533"
                  loading="lazy"
                  className="w-full h-44 object-cover motion-safe:group-hover:scale-105 transition-transform duration-300"
                />
                <Etiqueta texto={item.label} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Galeria;
