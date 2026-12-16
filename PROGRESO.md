# PROGRESO — OSTEOMED

## Estado actual
- **Publicado:** landing "Próximamente" (`src/App.jsx`).
- **Hecho, sin publicar:** sitio completo en `src/pages/Home.jsx` + `src/components/` (se activa reemplazando `App.jsx` por `App.original..jsx`).
- **2026-12-16:** auditoría con `web-design-guidelines` y corrección de casi todos los hallazgos en la landing y en el sitio completo: contraste, etiquetas del formulario, botones convertidos en enlaces, anclas del menú, menú móvil accesible, pausa y movimiento reducido en los videos, dimensiones y carga diferida de imágenes, enlaces `tel:`/`mailto:`, mensajes de estado accesibles, fuentes cargadas una sola vez y favicon. Verificado en el navegador (escritorio y celular). Commit `68beb75` subido a `master` en GitHub el 2026-12-16.
- **2026-12-16:** crítica con `critica-diseno` del sitio completo (leída del código, sin verlo renderizado): 21/40, nivel Aceptable. Prioridades: el formulario no impide pedir hora en domingo, sábado en la mañana ni de 12:00 a 15:00; "Solicitar Hora" no avisa que se envía por WhatsApp y borra el formulario; la galería de "Nuestras Instalaciones" es de stock; no hay mapa y la dirección no tiene enlace; `Convenios.jsx` existe pero no se usa. Sin corregir: espera la decisión del cliente.
- **Pendiente:** lo listado en Próximo paso.

## Decisiones
- Stack: React 18 + Vite 4 + Tailwind 3 + Framer Motion + Lucide + React Router. Deploy en Vercel, imágenes y video en Cloudinary.
- Colores "Jet Set" en `tailwind.config.js` y `src/index.css` (primary `#8397B1`, primary-dark `#3D4A5C`, primary-deeper `#2a3545`, emergency `#c0392b`). Todo el texto sobre fondo debe cumplir 4,5:1.
- Botón de WhatsApp de la landing: `#1f7a45` (el verde de marca `#25D366` no da contraste con texto blanco).
- Fuentes: Sora (títulos) e Inter (texto) en el sitio. La landing usa Cormorant Garamond y DM Sans; todas se cargan una sola vez en `index.html`.
- Movimiento reducido: regla global en `index.css`, `MotionConfig reducedMotion="user"` en el Hero, y los videos no se reproducen (se muestra el primer cuadro como imagen fija).
- Agenda vía WhatsApp (`src/services/agendaService.js`, `VITE_AGENDA_MODE`). Botón aparte "Escribir por WhatsApp" para chatear sin llenar el formulario.
- Público: incluye adultos mayores, así que el contraste y el tamaño de los objetivos táctiles son prioridad.

## Próximo paso
1. Confirmar con el cliente el teléfono fijo: la landing muestra `28550527` y llama a `+56612855027`; `data.js` dice `(61) 2 855 0527`. Unificarlo en `src/constants/data.js` y enlazarlo (hay comentarios `PENDIENTE` en `App.jsx`, `Footer.jsx` y `Agenda.jsx`).
2. Galería (`src/constants/data.js`): las 5 fotos son de Unsplash (licencia libre, autor anotado en un comentario) y muestran lo que dice su etiqueta ("Equipos" = equipos dentales). Siguen siendo provisorias: reemplazarlas por fotos reales del centro cuando el cliente las entregue.
3. Agenda: cambiar el campo de hora libre por bloques que respeten el horario de cada día.
4. Agregar configuración de ESLint (`npm run lint` falla porque no existe).

## Pendientes legales
- Política de privacidad y términos enlazados desde el footer (faltan). El formulario pide nombre, teléfono y especialidad médica: son datos de salud.
- Checkbox de consentimiento (no premarcado) en el formulario de agenda antes de enviar datos.
- Aviso de que la solicitud se envía por WhatsApp (Meta procesa los datos) y lista de subencargados (WhatsApp, Cloudinary, Vercel, Google Fonts).
- Licencias de las imágenes y videos de stock (Unsplash/Pexels/Cloudinary): verificar uso comercial.
- Revisar la Ley 19.628 y la nueva ley de datos personales de Chile (Ley 21.719) con un profesional, por tratarse de datos de salud.
- Si se agrega analítica: banner de cookies con opción real de rechazar.

## Pendientes de seguridad
- `node_modules/` y `dist/` están versionados en git: sacarlos y agregarlos a `.gitignore` (el servidor de desarrollo modifica `node_modules/.vite` y ensucia los diffs).
- Cabeceras de seguridad en Vercel (CSP, frame-ancestors, Referrer-Policy).
- `npm audit`: Vite 4 está desactualizado.
- Cuando llegue Supabase (fase 2): RLS en todas las tablas, límite de solicitudes en la API de agenda, validación en el servidor, plazo de retención de los datos y respaldos.
