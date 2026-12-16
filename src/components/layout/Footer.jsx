// src/components/layout/Footer.jsx
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contacto, horarios, especialidades } from '../../constants/data';

const LOGO = 'https://res.cloudinary.com/dhl87xrhg/image/upload/v1777942986/logo_osteomed_tivogg.png';
const telHref = (numero) => `tel:${numero.replace(/[^\d+]/g, '')}`;

const Footer = () => {
  return (
    <footer id="contacto" className="bg-gray-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <img src={LOGO} alt="OSTEOMED" width="68" height="48" loading="lazy" className="h-12 w-auto object-contain mb-4" />
            <p className="text-gray-300 mb-4">
              Centro Médico y Dental en Punta Arenas, Región de Magallanes.
              Tu salud en manos expertas, con especialidades en traumatología, odontología y más.
            </p>
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} OSTEOMED. Todos los derechos reservados.
            </p>
          </div>

          {/* Especialidades */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Especialidades</h2>
            <ul className="space-y-2">
              {especialidades.map((esp) => (
                <li key={esp.id} className="text-gray-300 text-sm">
                  {esp.nombre}
                </li>
              ))}
            </ul>
          </div>

          {/* Centro y Contacto */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Centro</h2>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start">
                <MapPin aria-hidden="true" className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                <span>{contacto.direccion}</span>
              </div>
              <div className="flex items-center">
                <Phone aria-hidden="true" className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>
                  {/* PENDIENTE: confirmar el número fijo con el cliente antes de enlazarlo */}
                  {contacto.telefono}
                  <span aria-hidden="true"> · </span>
                  <a href={telHref(contacto.celular)} className="underline-offset-2 hover:text-white hover:underline">
                    {contacto.celular}
                  </a>
                </span>
              </div>
              <div className="flex items-center min-w-0">
                <Mail aria-hidden="true" className="w-4 h-4 mr-2 flex-shrink-0" />
                <a href={`mailto:${contacto.email}`} className="break-all underline-offset-2 hover:text-white hover:underline">
                  {contacto.email}
                </a>
              </div>
              <div className="flex items-start">
                <Clock aria-hidden="true" className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p>{horarios.general}</p>
                  <p>{horarios.sabados}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
