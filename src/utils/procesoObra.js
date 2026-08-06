/**
 * @typedef {Object} PasoProceso
 * @property {string} id
 * @property {string} numero
 * @property {string} titulo
 * @property {string} descripcion
 */

/** @type {PasoProceso[]} */
export const procesoObra = [
  {
    id: "proyecto",
    numero: "01",
    titulo: "Proyecto",
    descripcion: "Relevamiento, diseño y cálculo estructural adaptados a tu terreno y presupuesto.",
  },
  {
    id: "fundacion",
    numero: "02",
    titulo: "Fundación",
    descripcion: "Platea o bases según el estudio de suelo: la base sobre la que se apoya toda la estructura.",
  },
  {
    id: "estructura",
    numero: "03",
    titulo: "Estructura",
    descripcion: "Montaje de los perfiles de acero galvanizado que definen la forma y resistencia de la vivienda.",
  },
  {
    id: "cerramientos",
    numero: "04",
    titulo: "Cerramientos",
    descripcion: "Paneles, aislación térmica/acústica y revestimientos exteriores que cierran la envolvente.",
  },
  {
    id: "terminaciones",
    numero: "05",
    titulo: "Terminaciones",
    descripcion: "Instalaciones, pisos, revestimientos interiores y detalles finales listos para habitar.",
  },
];
