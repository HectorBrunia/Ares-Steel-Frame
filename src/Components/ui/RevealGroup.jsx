import { Children, cloneElement, isValidElement } from "react";

/**
 * Inyecta `delay={index * step}` a cada hijo directo (normalmente `Reveal`)
 * para el stagger de 100ms entre elementos hermanos, sin que cada sección
 * tenga que calcular los delays a mano.
 *
 * Uso: envolver una lista estática de `<Reveal>` — no reemplaza al `.map()`
 * de datos, solo evita repetir `delay={i * 0.1}` en cada uno.
 *
 * @param {number} [step] Paso de stagger en segundos (0.1 = 100ms, spec del sitio).
 */
const RevealGroup = ({ step = 0.1, children }) => {
  let index = 0;

  return Children.map(children, (child) => {
    if (!isValidElement(child)) return child;

    const delay = index * step;
    index += 1;

    return cloneElement(child, { key: child.key ?? index, delay });
  });
};

export default RevealGroup;
