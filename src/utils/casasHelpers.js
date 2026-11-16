/**
 * Convierte el nombre de catálogo ("MODELO ECO 26 ARES") en un título legible
 * ("Modelo Eco 26 Ares"). Los datos originales se mantienen intactos.
 *
 * @param {string} nombre
 * @returns {string}
 */
export const nombreLegible = (nombre) =>
  nombre.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, sep, letra) => sep + letra.toUpperCase());

/**
 * Superficie de la vivienda según su ficha técnica, si la tiene.
 *
 * @param {{ caracteristicas?: { label: string, valor: string }[] }} casa
 * @returns {string|undefined}
 */
export const areaDe = (casa) =>
  casa.caracteristicas?.find((c) => c.label.toLowerCase().startsWith("area"))?.valor;
