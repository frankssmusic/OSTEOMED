// src/components/sections/Hero.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Clock, MapPin, Phone, Pause, Play } from 'lucide-react';

const VIDEO_1 = 'https://res.cloudinary.com/dhl87xrhg/video/upload/v1777942988/14218570_2160_3840_30fps_fwzgld.mp4';
const VIDEO_2 = 'https://res.cloudinary.com/dhl87xrhg/video/upload/v1777944424/trauma_tobillo_f9hub2.mp4';
const LOGO = 'https://res.cloudinary.com/dhl87xrhg/image/upload/v1777942986/logo_osteomed_tivogg.png';

// Cloudinary entrega el primer cuadro del video como imagen fija
const posterDe = (url) => url.replace('/video/upload/', '/video/upload/so_0/').replace(/\.mp4$/, '.jpg');

// Duración exacta de cada video en segundos
const DURACIONES = { 1: 5, 2: 8 };

const tarjeta = {
  background: 'rgba(255,255,255,0.09)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '12px',
  padding: '16px',
  textAlign: 'left',
};
const tituloTarjeta = { fontSize: '15px', fontWeight: 600, marginBottom: '4px', fontFamily: 'Sora, sans-serif' };
const textoTarjeta = { fontSize: '14px', color: 'rgba(255,255,255,0.8)', fontFamily: 'Inter, sans-serif' };

const Hero = () => {
  const reducirMovimiento = useReducedMotion();
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const activeVideoRef = useRef(1);
  const switchingRef = useRef(false);
  const [activeVideo, setActiveVideo] = useState(1);
  const [pausado, setPausado] = useState(false);
  const pausadoRef = useRef(false);

  useEffect(() => {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (!v1 || !v2) return;
    if (reducirMovimiento) {
      // Con movimiento reducido se queda la imagen fija del primer video
      pausadoRef.current = true;
      setPausado(true);
      return;
    }
    v1.load();
    v2.load();
    v1.play().catch(() => {});
  }, [reducirMovimiento]);

  const videoActivo = () => (activeVideoRef.current === 1 ? video1Ref.current : video2Ref.current);

  const alternarPausa = () => {
    const vid = videoActivo();
    if (!vid) return;
    const nuevo = !pausadoRef.current;
    pausadoRef.current = nuevo;
    setPausado(nuevo);
    if (nuevo) vid.pause();
    else vid.play().catch(() => {});
  };

  const switchVideo = () => {
    if (switchingRef.current || pausadoRef.current) return;

    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (!v1 || !v2) return;
    switchingRef.current = true;

    const current = activeVideoRef.current;
    const nextNum = current === 1 ? 2 : 1;
    const currentVid = current === 1 ? v1 : v2;
    const nextVid = current === 1 ? v2 : v1;

    const doSwitch = () => {
      currentVid.pause();
      currentVid.currentTime = 0;
      nextVid.currentTime = 0;
      if (!pausadoRef.current) nextVid.play().catch(() => {});
      activeVideoRef.current = nextNum;
      setActiveVideo(nextNum);
      setTimeout(() => {
        switchingRef.current = false;
      }, 900);
    };

    if (nextVid.readyState >= 3) {
      doSwitch();
    } else {
      nextVid.addEventListener('canplay', doSwitch, { once: true });
    }
  };

  const handleTimeUpdate1 = () => {
    const v1 = video1Ref.current;
    if (activeVideoRef.current === 1 && v1 && v1.currentTime >= DURACIONES[1]) {
      switchVideo();
    }
  };

  const handleTimeUpdate2 = () => {
    const v2 = video2Ref.current;
    if (activeVideoRef.current === 2 && v2 && v2.currentTime >= DURACIONES[2]) {
      switchVideo();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
        {/* Videos decorativos superpuestos */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <video
            ref={video1Ref}
            className={`video-layer ${activeVideo === 1 ? 'video-active' : 'video-inactive'}`}
            muted
            playsInline
            preload={reducirMovimiento ? 'none' : 'auto'}
            poster={posterDe(VIDEO_1)}
            tabIndex={-1}
            onTimeUpdate={handleTimeUpdate1}
          >
            <source src={VIDEO_1} type="video/mp4" />
          </video>
          <video
            ref={video2Ref}
            className={`video-layer ${activeVideo === 2 ? 'video-active' : 'video-inactive'}`}
            muted
            playsInline
            preload={reducirMovimiento ? 'none' : 'auto'}
            poster={posterDe(VIDEO_2)}
            tabIndex={-1}
            onTimeUpdate={handleTimeUpdate2}
          >
            <source src={VIDEO_2} type="video/mp4" />
          </video>
        </div>

        {/* Overlay — siempre encima de los videos */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            zIndex: 10,
            background: 'linear-gradient(110deg, rgba(42,53,69,0.93) 0%, rgba(42,53,69,0.82) 50%, rgba(42,53,69,0.45) 100%)'
          }}
        />

        {/* Contenido */}
        <div className="relative text-center text-white max-w-5xl mx-auto px-4" style={{ zIndex: 20 }}>

          {/* Logo */}
          <motion.div
            className="mb-8 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={LOGO}
              alt="OSTEOMED"
              width="199"
              height="140"
              fetchpriority="high"
              className="h-24 sm:h-[140px] w-auto"
              style={{ objectFit: 'contain', filter: 'brightness(1.1)' }}
            />
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6"
            style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Especialistas en tu salud
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl mb-10"
            style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Centro Médico y Dental en Punta Arenas, Región de Magallanes
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <a
              href="#agenda"
              className="px-8 py-3 rounded-md font-semibold transition-colors bg-white text-primary-dark hover:bg-primary-pale"
              style={{ fontFamily: 'Sora, sans-serif', fontSize: '15px' }}
            >
              Agendar Hora
            </a>
            <a
              href="#especialidades"
              className="px-8 py-3 rounded-md font-semibold transition-colors text-white border-2 border-white/60 hover:bg-white/10 hover:border-white"
              style={{ fontFamily: 'Sora, sans-serif', fontSize: '15px' }}
            >
              Ver Especialidades
            </a>
          </motion.div>

          {/* Cards flotantes */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div style={tarjeta}>
              <Clock aria-hidden="true" className="w-5 h-5 mb-2" style={{ color: '#b8c4d4' }} />
              <h2 style={tituloTarjeta}>Horario General</h2>
              <p style={textoTarjeta}>Lun–Vie: 9:30–12:00 / 15:00–21:00</p>
              <p style={textoTarjeta}>Sábados: 15:30–18:30</p>
            </div>
            <a
              href="tel:+56994769217"
              className="block transition-colors hover:brightness-110"
              style={{ ...tarjeta, background: 'rgba(192,57,43,0.85)', border: '1px solid rgba(192,57,43,0.5)' }}
            >
              <Phone aria-hidden="true" className="w-5 h-5 mb-2" />
              <h2 style={tituloTarjeta}>Urgencias Dentales</h2>
              <p style={{ ...textoTarjeta, color: '#fff' }}>Vie y Sáb: 23:00 – 05:00</p>
              <p style={{ ...textoTarjeta, color: '#fff', textDecoration: 'underline' }}>Llamar: +56&nbsp;9&nbsp;9476&nbsp;9217</p>
            </a>
            <div style={tarjeta}>
              <MapPin aria-hidden="true" className="w-5 h-5 mb-2" style={{ color: '#b8c4d4' }} />
              <h2 style={tituloTarjeta}>Dirección</h2>
              <p style={textoTarjeta}>Vittorio Cuccuini 620</p>
              <p style={textoTarjeta}>Punta Arenas, Magallanes</p>
            </div>
          </motion.div>
        </div>

        {/* Pausa del video de fondo */}
        <button
          type="button"
          onClick={alternarPausa}
          aria-label={pausado ? 'Reproducir video de fondo' : 'Pausar video de fondo'}
          className="absolute bottom-6 right-6 rounded-full p-3 text-white bg-black/40 hover:bg-black/60 transition-colors"
          style={{ zIndex: 30 }}
        >
          {pausado ? <Play aria-hidden="true" className="w-5 h-5" /> : <Pause aria-hidden="true" className="w-5 h-5" />}
        </button>

        {/* Tag inferior */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block" style={{ zIndex: 20 }}>
          <span style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', padding: '6px 18px', borderRadius: '20px', fontSize: '12px', fontWeight: 500, fontFamily: 'Inter, sans-serif', letterSpacing: '0.1em' }}>
            Punta Arenas · Magallanes · Chile
          </span>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Hero;
