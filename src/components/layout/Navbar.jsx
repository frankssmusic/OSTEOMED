// src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const LOGO = 'https://res.cloudinary.com/dhl87xrhg/image/upload/v1777942986/logo_osteomed_tivogg.png';
const TEL_URGENCIAS = 'tel:+56994769217';

const enlaces = [
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const cerrar = () => setIsOpen(false);

  return (
    <nav aria-label="Principal" className="bg-primary-dark text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#inicio" className="flex-shrink-0 rounded-md" onClick={cerrar}>
            <img src={LOGO} alt="OSTEOMED, ir al inicio" width="68" height="48" className="h-12 w-auto object-contain" />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {enlaces.map((e) => (
                <a
                  key={e.href}
                  href={e.href}
                  className="hover:text-primary-light px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {e.label}
                </a>
              ))}
            </div>
          </div>

          {/* Urgencias */}
          <a
            href={TEL_URGENCIAS}
            className="hidden md:flex items-center bg-emergency hover:bg-red-800 text-white px-3 py-1 rounded-full text-xs font-medium motion-safe:animate-pulse transition-colors"
          >
            <Phone aria-hidden="true" className="w-4 h-4 mr-1" />
            Urgencias Dentales
          </a>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#agenda"
              className="inline-block bg-white text-primary-dark px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-pale transition-colors"
            >
              Agendar Hora
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
              aria-controls="menu-movil"
              className="bg-primary-dark inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-primary-deeper transition-colors"
            >
              {isOpen ? <X aria-hidden="true" className="block h-6 w-6" /> : <Menu aria-hidden="true" className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="menu-movil" className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary-deeper">
            {enlaces.map((e) => (
              <a
                key={e.href}
                href={e.href}
                onClick={cerrar}
                className="text-white block px-3 py-3 rounded-md text-base font-medium hover:bg-primary-dark"
              >
                {e.label}
              </a>
            ))}
            <a
              href={TEL_URGENCIAS}
              onClick={cerrar}
              className="bg-emergency hover:bg-red-800 text-white px-3 py-3 rounded-md text-base font-medium flex items-center"
            >
              <Phone aria-hidden="true" className="w-4 h-4 mr-2" />
              Urgencias Dentales: llamar
            </a>
            <a
              href="#agenda"
              onClick={cerrar}
              className="bg-white text-primary-dark block w-full text-center px-3 py-3 rounded-md text-base font-medium hover:bg-primary-pale"
            >
              Agendar Hora
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
