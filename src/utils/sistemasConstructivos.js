/**
 * @typedef {Object} SistemaConstructivo
 * @property {string} id
 * @property {string} titulo
 * @property {string[]} items
 */

/** @type {SistemaConstructivo[]} */
export const sistemasConstructivos = [
  {
    id: "in-situ",
    titulo: "Sistema In Situ (Construcción en Obra)",
    items: [
      "Se ensamblan los perfiles de acero galvanizado directamente en el lugar de la obra.",
      "Se cortan y fijan los montantes y soleras en el sitio según el diseño estructural.",
      "Se colocan los paneles estructurales, aislamientos y revestimientos sobre la estructura ya montada.",
      "Ideal para obras que requieren flexibilidad en el montaje o ajustes en el terreno.",
    ],
  },
  {
    id: "prefabricado",
    titulo: "Sistema Prefabricado (Panelizado en taller)",
    items: [
      "Los paneles estructurales se fabrican en taller o fábrica según los planos del proyecto.",
      "Se trasladan al sitio de la obra ya ensamblados para su instalación rápida.",
      "Reduce tiempos de ejecución y mejora la precisión en la construcción.",
      "Muy utilizado en construcciones modulares y proyectos con plazos ajustados.",
    ],
  },
  {
    id: "hibrido",
    titulo: "Steel Framing Híbrido",
    items: [
      "Combinación de steel framing con otros sistemas constructivos como estructura de hormigón o madera.",
      "Se usa cuando se requiere mayor resistencia estructural en ciertos sectores de la obra.",
      "Frecuente en edificios de varias plantas o construcciones que combinan materiales tradicionales con steel framing.",
    ],
  },
];
