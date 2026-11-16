/**
 * @typedef {Object} ComparisonRow
 * @property {string} criterio
 * @property {string} steelFrame
 * @property {string} tradicional
 */

// Incorpora los 6 beneficios que antes vivían en la sección "Nosotros"
// (viento/sismo, plagas, moho, costos, incendio, corrosión) como filas de
// esta comparativa, sumados a los criterios pedidos explícitamente
// (plazos, aislación, mantenimiento).

/** @type {ComparisonRow[]} */
export const comparativa = [
  {
    criterio: "Plazos de obra",
    steelFrame: "Más rápido: en promedio entre 4 y 6 meses",
    tradicional: "Más lento: en promedio entre 8 y 12 meses",
  },
  {
    criterio: "Aislación térmica",
    steelFrame: "Alta, gracias a paneles y aislantes integrados en el muro",
    tradicional: "Depende del espesor de la mampostería, generalmente menor",
  },
  {
    criterio: "Aislación acústica",
    steelFrame: "Buena, mejorable con doble placa y lana de vidrio",
    tradicional: "Buena en muros gruesos, variable según la terminación",
  },
  {
    criterio: "Costos",
    steelFrame: "Más previsibles, con menos desperdicio de material en obra",
    tradicional: "Más variables, sujetos a los tiempos de mano de obra húmeda",
  },
  {
    criterio: "Mantenimiento",
    steelFrame: "Bajo: el acero no se pudre, no se astilla ni se deforma",
    tradicional: "Medio a alto: fisuras, humedad y patologías de mampostería",
  },
  {
    criterio: "Sismorresistencia",
    steelFrame: "Alta: estructura liviana y flexible ante movimientos sísmicos",
    tradicional: "Depende del cálculo estructural y la calidad de la mano de obra",
  },
  {
    criterio: "Resistencia a plagas y termitas",
    steelFrame: "Total: el acero no es atacado por termitas ni insectos",
    tradicional: "Vulnerable cuando hay estructuras o revestimientos de madera",
  },
  {
    criterio: "Resistencia a hongos y humedad",
    steelFrame: "Alta: no absorbe humedad ni desarrolla moho. En un muro bien ejecutado y aislado la humedad es casi nula",
    tradicional: "Vulnerable a humedad ascendente y aparición de moho",
  },
  {
    criterio: "Resistencia al fuego",
    steelFrame: "El acero no es un material combustible, el resto de los materiales utilizados en los muros tienen una resistencia al fuego acorde a lo requerido",
    tradicional: "Mampostería no tradicional: la madera sí es combustible",
  },
  {
    criterio: "Resistencia a la corrosión",
    steelFrame: "Acero galvanizado, tratado específicamente contra la corrosión",
    tradicional: "Las armaduras de hierro pueden oxidarse con el tiempo",
  },
];
