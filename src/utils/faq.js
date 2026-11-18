/**
 * @typedef {Object} FaqItem
 * @property {string} id
 * @property {string} pregunta
 * @property {string} respuesta
 */

// TODO: revisar las respuestas con el cliente, especialmente costo por m²
// y condiciones de financiación (hoy sin cifras reales).

/** @type {FaqItem[]} */
export const faq = [
  {
    id: "costo-m2",
    pregunta: "¿Cuánto sale el m² en Steel Framing?",
    respuesta:
      "El costo depende del proyecto (terminaciones, ubicación y complejidad), pero en general es más previsible que en la construcción tradicional porque hay menos desperdicio de material y menos imprevistos de obra húmeda. Pedinos un presupuesto sin compromiso para tu proyecto puntual.",
  },
  {
    id: "financiacion",
    pregunta: "¿Ofrecen financiación?",
    respuesta:
      "Sí, evaluamos distintas formas de pago según la etapa y el tamaño del proyecto. Contanos tu situación en el formulario de contacto y te asesoramos sobre las opciones disponibles.",
  },
  {
    id: "plazos",
    pregunta: "¿Cuánto tarda una obra en Steel Framing?",
    respuesta:
      "En promedio, entre 4 y 6 meses para una vivienda unifamiliar, bastante menos que los 8 a 12 meses típicos de la construcción tradicional. El plazo exacto depende de la superficie y las terminaciones elegidas.",
  },
  {
    id: "garantia",
    pregunta: "¿Qué garantía tiene la obra?",
    respuesta:
      "Entregamos garantía escrita sobre la estructura y las terminaciones realizadas por nuestro equipo. La garantía cubre exclusivamente los trabajos ejecutados por ARES Steel Frame y no contempla daños, modificaciones o intervenciones realizadas posteriormente por terceros.\n\nAdemás, contamos con seguro de obra y ART para todo nuestro equipo de trabajo.",
  },
  {
    id: "mantenimiento",
    pregunta: "¿Cuánto mantenimiento necesita una casa en Steel Framing?",
    respuesta:
      "Muy poco: el acero galvanizado no se pudre, no se astilla ni es atacado por termitas u hongos. El mantenimiento se limita, básicamente, al de cualquier terminación exterior convencional.",
  },
  {
    id: "zonas",
    pregunta: "¿En qué zonas trabajan?",
    respuesta:
      "Estamos con base en Tandil, Buenos Aires, y trabajamos en toda la región. Para obras en otras provincias, escribinos y evaluamos el proyecto.",
  },
];
