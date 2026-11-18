/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";

/**
 * Única animación de entrada del sitio: opacity + translateY(12px), 800ms,
 * easing cubic-bezier(0.22,1,0.36,1), disparada por scroll (IntersectionObserver
 * vía whileInView) al 25% de visibilidad, una sola vez. Ningún componente de
 * sección debería escribir un `motion.div` propio para animación de entrada —
 * todos pasan por acá para no divergir del spec.
 *
 * Respeta `prefers-reduced-motion: reduce` desactivando el movimiento por
 * completo (sin renderizar `motion.*`, para no pagar el costo ni el flash
 * de framer-motion cuando el usuario lo pidió apagado).
 *
 * @param {React.ElementType} [as] Tag nativa a animar (div, li, article...).
 * @param {number} [delay] Delay en segundos, usado para el stagger manual
 *   (ver `RevealGroup`, que lo inyecta automáticamente a sus hijos).
 */
const Reveal = ({ as = "div", delay = 0, duration = 0.8, className = "", children, ...props }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} {...props}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
