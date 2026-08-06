/**
 * @typedef {Object} Obra
 * @property {string} slug
 * @property {string} nombre
 * @property {string} localidad
 * @property {number} metros
 * @property {number} plazoMeses
 * @property {string} portada
 * @property {string} portadaAlt
 * @property {string[]} imagenes         Galería principal (obra terminada)
 * @property {string[]} [imagenesProceso] Tira secundaria (obra en construcción)
 * @property {string} [descripcion]
 */

const CLOUD_NAME = "dquci1gzf";

/**
 * @param {string} publicId
 * @param {{ width?: number, height?: number }} [opts]
 */
const cloudinaryUrl = (publicId, { width = 1200, height } = {}) => {
  const dims = height ? `w_${width},h_${height},c_fill` : `w_${width}`;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,${dims}/${publicId}.jpg`;
};

// TODO: esto es contenido de relleno — reemplazar nombre, localidad, m²,
// plazo y fotos con los datos reales de cada obra. Las imágenes hoy
// reutilizan assets ya subidos a Cloudinary (banco de fotos existente en
// ImagenesGaleria.js) solo para no dejar la grilla vacía; conviene
// reclasificarlas manualmente entre las 6 obras o subir fotos nuevas.

/** @type {Obra[]} */
export const obras = [
  {
    slug: "obra-01",
    nombre: "Obra 01",
    localidad: "Tandil, Buenos Aires",
    metros: 120,
    plazoMeses: 5,
    portada: cloudinaryUrl("xu3wluum1t7hug7md7hu", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 01",
    imagenes: [
      cloudinaryUrl("otj7gghxr3gtrovjll03", { width: 1600 }),
      cloudinaryUrl("n4rp8qfbp5zrouhz7daw", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("rveiurux8uzaaacyguud", { width: 900, height: 675 })],
  },
  {
    slug: "obra-02",
    nombre: "Obra 02",
    localidad: "Tandil, Buenos Aires",
    metros: 95,
    plazoMeses: 4,
    portada: cloudinaryUrl("i5gkb9vsjfsrfoob5tfu", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 02",
    imagenes: [
      cloudinaryUrl("uupneyu1uuduqnqvkiut", { width: 1600 }),
      cloudinaryUrl("oc5z11bgbsup7m8ojfvf", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("lnuguamzitgczvj4s2v8", { width: 900, height: 675 })],
  },
  {
    slug: "obra-03",
    nombre: "Obra 03",
    localidad: "Tandil, Buenos Aires",
    metros: 140,
    plazoMeses: 6,
    portada: cloudinaryUrl("s9vbq6wthipy1u52pwbm", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 03",
    imagenes: [
      cloudinaryUrl("h3hk3ccgn9er8rj12s3j", { width: 1600 }),
      cloudinaryUrl("zq9xpciug9kd2u1kseln", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("h7kuyikbxedupmc1ixvu", { width: 900, height: 675 })],
  },
  {
    slug: "obra-04",
    nombre: "Obra 04",
    localidad: "Tandil, Buenos Aires",
    metros: 80,
    plazoMeses: 4,
    portada: cloudinaryUrl("sq7lyyfwjdq2teiawtq9", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 04",
    imagenes: [
      cloudinaryUrl("gxycx7b7jie74pwataoj", { width: 1600 }),
      cloudinaryUrl("xgcz6bm1xwihwdgg8exl", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("zgigga8bnfayibfhtlfd", { width: 900, height: 675 })],
  },
  {
    slug: "obra-05",
    nombre: "Obra 05",
    localidad: "Tandil, Buenos Aires",
    metros: 160,
    plazoMeses: 7,
    portada: cloudinaryUrl("xzedifpmyvliolco6r4l", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 05",
    imagenes: [
      cloudinaryUrl("zuasmkvhty1krx2fioof", { width: 1600 }),
      cloudinaryUrl("efu5hr48zgdw0bx48mzg", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("igfda3m1sulyhyvzfhva", { width: 900, height: 675 })],
  },
  {
    slug: "obra-06",
    nombre: "Obra 06",
    localidad: "Tandil, Buenos Aires",
    metros: 110,
    plazoMeses: 5,
    portada: cloudinaryUrl("rcqck0pijwbux3zdjadf", { width: 1200, height: 900 }),
    portadaAlt: "Vivienda en Steel Framing — Obra 06",
    imagenes: [
      cloudinaryUrl("xu3wluum1t7hug7md7hu", { width: 1600 }),
      cloudinaryUrl("otj7gghxr3gtrovjll03", { width: 1600 }),
    ],
    imagenesProceso: [cloudinaryUrl("n4rp8qfbp5zrouhz7daw", { width: 900, height: 675 })],
  },
];
