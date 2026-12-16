// src/components/sections/Agenda.jsx
import React, { useState } from 'react';
import { Calendar, Clock, MessageSquare, Send } from 'lucide-react';
import { especialidades, horarios, contacto } from '../../constants/data';
import { enviarSolicitud } from '../../services/agendaService';

const VACIO = {
  nombre: '',
  telefono: '',
  especialidad: '',
  fecha: '',
  horario: '',
  mensaje: '',
};

// Fecha local de hoy en formato AAAA-MM-DD (para el mínimo del calendario)
const hoyLocal = () => {
  const d = new Date();
  const dos = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

const soloDigitos = (numero) => numero.replace(/[^\d]/g, '');

const campo =
  'w-full px-3 py-3 border border-gray-400 rounded-md bg-white text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark';
const etiqueta = 'block text-sm font-medium text-gray-700 mb-2';

const Agenda = () => {
  const [formData, setFormData] = useState(VACIO);
  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState({ tipo: '', texto: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setEstado({ tipo: '', texto: '' });
    try {
      const resultado = await enviarSolicitud(formData);
      setEstado({
        tipo: 'ok',
        texto: resultado?.message || 'Solicitud lista para enviar.',
      });
      setFormData(VACIO);
    } catch (error) {
      setEstado({
        tipo: 'error',
        texto: `No pudimos preparar tu solicitud. Inténtalo de nuevo o llámanos al ${contacto.celular}.`,
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="agenda" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-semibold text-gray-700 mb-4">
            Agenda tu Hora
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Solicita tu cita médica o dental de forma rápida y sencilla
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulario */}
          <div className="bg-primary-pale rounded-lg p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="agenda-nombre" className={etiqueta}>
                    Nombre completo
                  </label>
                  <input
                    id="agenda-nombre"
                    type="text"
                    name="nombre"
                    autoComplete="name"
                    placeholder="Ej.: María González…"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className={campo}
                  />
                </div>
                <div>
                  <label htmlFor="agenda-telefono" className={etiqueta}>
                    Teléfono
                  </label>
                  <input
                    id="agenda-telefono"
                    type="tel"
                    name="telefono"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Ej.: +56 9 1234 5678…"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className={campo}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="agenda-especialidad" className={etiqueta}>
                  Especialidad
                </label>
                <select
                  id="agenda-especialidad"
                  name="especialidad"
                  value={formData.especialidad}
                  onChange={handleChange}
                  required
                  className={campo}
                >
                  <option value="">Seleccionar especialidad</option>
                  {especialidades.map((esp) => (
                    <option key={esp.id} value={esp.nombre}>
                      {esp.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="agenda-fecha" className={etiqueta}>
                    Fecha preferida
                  </label>
                  <input
                    id="agenda-fecha"
                    type="date"
                    name="fecha"
                    min={hoyLocal()}
                    value={formData.fecha}
                    onChange={handleChange}
                    required
                    className={campo}
                  />
                </div>
                <div>
                  <label htmlFor="agenda-horario" className={etiqueta}>
                    Horario preferido
                  </label>
                  <input
                    id="agenda-horario"
                    type="time"
                    name="horario"
                    min="09:30"
                    max="21:00"
                    aria-describedby="agenda-horario-ayuda"
                    value={formData.horario}
                    onChange={handleChange}
                    required
                    className={campo}
                  />
                  <p id="agenda-horario-ayuda" className="mt-1 text-xs text-gray-600">
                    Atendemos de 9:30 a 21:00 (sábados de 15:30 a 18:30).
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="agenda-mensaje" className={etiqueta}>
                  Mensaje adicional (opcional)
                </label>
                <textarea
                  id="agenda-mensaje"
                  name="mensaje"
                  autoComplete="off"
                  value={formData.mensaje}
                  onChange={handleChange}
                  rows={3}
                  className={campo}
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={enviando}
                  className="bg-gray-700 hover:bg-gray-800 disabled:opacity-70 text-white px-6 py-3 rounded-md font-semibold transition-colors flex items-center justify-center"
                >
                  <Send aria-hidden="true" className="w-5 h-5 mr-2" />
                  {enviando ? 'Enviando…' : 'Solicitar Hora'}
                </button>
                <a
                  href={`https://wa.me/${soloDigitos(contacto.whatsapp)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-white px-6 py-3 rounded-md font-semibold transition-colors flex items-center justify-center"
                >
                  <MessageSquare aria-hidden="true" className="w-5 h-5 mr-2" />
                  Escribir por WhatsApp
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={
                  estado.tipo === 'error'
                    ? 'text-sm font-medium text-red-800'
                    : 'text-sm font-medium text-gray-700'
                }
              >
                {estado.texto}
              </p>
            </form>
          </div>

          {/* Información lateral */}
          <div className="space-y-6">
            {/* Card Horarios */}
            <div id="horarios" className="bg-gray-700 text-white rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Clock aria-hidden="true" className="w-6 h-6 mr-2" />
                Nuestros Horarios
              </h3>
              <div className="space-y-2 text-sm">
                <p>{horarios.general}</p>
                <p>{horarios.sabados}</p>
                <p className="text-red-300 font-medium">{horarios.urgencias}</p>
              </div>
            </div>

            {/* Card Contacto */}
            <div id="ubicacion" className="bg-primary-pale rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                <Calendar aria-hidden="true" className="w-6 h-6 mr-2" />
                Información de Contacto
              </h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p><strong>Dirección:</strong> {contacto.direccion}</p>
                {/* PENDIENTE: confirmar el número fijo con el cliente antes de enlazarlo */}
                <p><strong>Teléfono:</strong> {contacto.telefono}</p>
                <p>
                  <strong>Celular:</strong>{' '}
                  <a href={`tel:+${soloDigitos(contacto.celular)}`} className="underline underline-offset-2 hover:text-primary-dark">
                    {contacto.celular}
                  </a>
                </p>
                <p className="break-words">
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${contacto.email}`} className="underline underline-offset-2 hover:text-primary-dark">
                    {contacto.email}
                  </a>
                </p>
                <p>
                  <strong>WhatsApp:</strong>{' '}
                  <a
                    href={`https://wa.me/${soloDigitos(contacto.whatsapp)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-primary-dark"
                  >
                    {contacto.whatsapp}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Agenda;
