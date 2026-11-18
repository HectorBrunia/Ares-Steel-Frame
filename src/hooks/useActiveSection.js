import { useEffect, useState } from "react";

/**
 * Observa un array de elementos con un único IntersectionObserver y
 * devuelve el índice del que está más visible por encima del umbral dado.
 *
 * Pensado para el patrón sticky-scroll de Servicios: si dos bloques cruzan
 * el umbral a la vez (pantallas grandes, bloques cortos), se queda con el
 * de mayor `intersectionRatio` para evitar parpadeo del índice activo.
 *
 * @param {React.MutableRefObject<(HTMLElement|null)[]>} itemRefs
 * @param {{ threshold?: number }} [options]
 * @returns {number} activeIndex
 */
export function useActiveSection(itemRefs, { threshold = 0.4 } = {}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        const mostVisible = visible.reduce((best, entry) =>
          entry.intersectionRatio > best.intersectionRatio ? entry : best
        );

        const index = itemRefs.current.indexOf(mostVisible.target);
        if (index !== -1) setActiveIndex(index);
      },
      { threshold: [threshold] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [itemRefs, threshold]);

  return activeIndex;
}
