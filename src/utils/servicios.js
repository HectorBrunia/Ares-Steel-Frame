/**
 * @typedef {Object} Servicio
 * @property {string} id
 * @property {string} numero        Número de orden mostrado en la columna sticky ("01", "02"...)
 * @property {string} titulo
 * @property {string} descripcion   2-3 líneas completas, nunca truncadas
 * @property {string} imagen
 * @property {string} imagenAlt
 * @property {string} ctaLabel
 * @property {string} ctaHref
 */

// TODO: revisar y ajustar el copy con el cliente — reemplaza los "..."
// truncados que había en el componente original por descripciones completas.

/** @type {Servicio[]} */
export const servicios = [
  {
    id: "construccion-en-seco",
    numero: "01",
    titulo: "Construcción en seco",
    descripcion:
      "Reemplazamos la albañilería tradicional por un sistema de perfiles de acero galvanizado, paneles y aislación térmica y acústica. Menos tiempos de obra húmeda y mayor precisión dimensional en cada etapa.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990686/h3hk3ccgn9er8rj12s3j.jpg",
    imagenAlt: "Estructura de acero galvanizado montada en obra de construcción en seco",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
  {
    id: "llave-en-mano",
    numero: "02",
    titulo: "Llave en mano",
    descripcion:
      "Nos hacemos cargo de todo el proceso: proyecto, permisos, estructura, cerramientos y terminaciones. Un solo equipo responsable de principio a fin, con plazos y presupuesto definidos desde el inicio.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990707/nfym5mpdkou8tbsqgort.jpg",
    imagenAlt: "Vivienda terminada construida bajo la modalidad llave en mano",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
  {
    id: "ampliaciones",
    numero: "03",
    titulo: "Ampliaciones",
    descripcion:
      "Sumamos metros a viviendas y locales existentes sin las cargas ni los tiempos de una obra tradicional. Ideal para dormitorios, estudios o locales comerciales que necesitan crecer sin frenar la actividad diaria.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990643/tv4y121vvnt0kb8wkbay.jpg",
    imagenAlt: "Ampliación de vivienda en steel framing en proceso de obra",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
  {
    id: "cielorrasos-tabiques-drywall",
    numero: "04",
    titulo: "Cielorrasos y tabiques en Drywall",
    descripcion:
      "Divisiones interiores livianas, rápidas de instalar y con excelente terminación. Permiten modificar la distribución de espacios existentes con mínima obra húmeda y buen desempeño acústico.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990643/zkpehdzmbfq3gestvpxy.jpg",
    imagenAlt: "Tabique de Drywall en construcción dentro de una vivienda",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
  {
    id: "cielorrasos-pvc",
    numero: "05",
    titulo: "Cielorrasos en PVC",
    descripcion:
      "Una alternativa estética y de bajo mantenimiento a los cielorrasos tradicionales: resistentes a la humedad, fáciles de limpiar y con una instalación más rápida que el yeso convencional.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990642/rrnurpq9vw4bucn361yc.jpg",
    imagenAlt: "Cielorraso de PVC instalado en un ambiente interior",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
  {
    id: "decks",
    numero: "06",
    titulo: "Decks",
    descripcion:
      "Espacios exteriores de madera sobre estructura de acero, pensados para resistir la intemperie con mínimo mantenimiento. Suman metros de disfrute a patios, jardines y frentes de casa.",
    imagen:
      "https://res.cloudinary.com/dquci1gzf/image/upload/w_900,h_675,c_fill,f_auto,q_auto/v1740990645/qajipsebefhryzuqybyq.jpg",
    imagenAlt: "Deck de madera exterior construido sobre estructura de acero",
    ctaLabel: "Pedir presupuesto",
    ctaHref: "/contactanos",
  },
];
