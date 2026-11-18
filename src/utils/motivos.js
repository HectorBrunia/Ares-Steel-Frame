/**
 * @typedef {Object} Motivo
 * @property {string} title
 * @property {string} description
 * @property {string} video   Video vertical (9:16), alojado en Cloudinary.
 */

/** @type {Motivo[]} */
export const motivos = [
  {
    title: "Eficiencia",
    description: "Optimizamos tiempos de construcción con materiales innovadores.",
    video:
      "https://res.cloudinary.com/dquci1gzf/video/upload/ac_none/v1740990681/mlsfl3rxi5ljrivi9elv.mp4",
  },
  {
    title: "Calidad garantizada",
    description: "Cumplimos con los más altos estándares constructivos.",
    video:
      "https://res.cloudinary.com/dquci1gzf/video/upload/ac_none/v1740990657/swoguez0rcfrz1pecnb7.mp4",
  },
  {
    title: "Experiencia",
    description: "Contamos con un equipo técnico especializado y amplia trayectoria.",
    video:
      "https://res.cloudinary.com/dquci1gzf/video/upload/ac_none/v1740990663/hfy8wmmqpljzvhkrpkqr.mp4",
  },
  {
    title: "Sostenibilidad",
    description: "Construcciones más livianas y energéticamente eficientes.",
    video:
      "https://res.cloudinary.com/dquci1gzf/video/upload/ac_none/v1740990696/i3fj6viva2g5qkxzlpoq.mp4",
  },
  {
    title: "Cobertura nacional",
    description: "Trabajamos en Tandil y en cualquier ciudad de Argentina.",
    video:
      "https://res.cloudinary.com/dquci1gzf/video/upload/ac_none/v1740990699/vbaqwpqv33ifpkfybtap.mp4",
  },
];

/** Tiempo que cada video queda activo antes de pasar al siguiente. */
export const SLIDE_SECONDS = 10;
