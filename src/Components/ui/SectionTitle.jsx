/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

/**
 * Encabezado de sección: una línea roja que se dibuja al entrar en vista y
 * después el título. Va alineado a la izquierda, con descripción opcional.
 * El color de la descripción hereda del section (text-current), así sirve
 * tanto en fondos claros como en el tono "steel".
 *
 * @param {string} [description] Texto de apoyo debajo del título.
 */
const SectionTitle = ({ children, description, className = "" }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`mb-16 max-w-3xl ${className}`}>
      <motion.span
        aria-hidden="true"
        className="mb-6 block h-[2px] w-12 origin-left bg-accent"
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <Reveal as="h2" delay={0.1}>
        {children}
      </Reveal>
      {description && (
        <Reveal as="p" delay={0.2} className="mt-5 max-w-2xl text-current/70">
          {description}
        </Reveal>
      )}
    </div>
  );
};

export default SectionTitle;
