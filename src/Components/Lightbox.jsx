/* eslint-disable react/prop-types */
import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

/**
 * Lightbox de imágenes reutilizable: navegación prev/next, cierre por click
 * o Escape. Extraído del componente que antes vivía inline en Proyectos.jsx.
 *
 * @param {{
 *   items: string[],
 *   activeIndex: number|null,
 *   onClose: () => void,
 *   onChangeIndex: (index: number) => void,
 *   altPrefix?: string,
 * }} props
 */
const Lightbox = ({ items, activeIndex, onClose, onChangeIndex, altPrefix = "Imagen" }) => {
  const next = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const prev = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, next, prev, onClose]);

  return (
    <AnimatePresence>
      {activeIndex !== null && items[activeIndex] && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <button
            type="button"
            aria-label="Cerrar galería"
            className="absolute top-5 right-5 z-20 text-3xl text-white"
            onClick={onClose}
          >
            <FaTimes />
          </button>
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Imagen anterior"
              className="absolute left-5 z-20 text-3xl text-white lg:left-16"
              onClick={prev}
            >
              <FaArrowLeft />
            </button>
          )}
          <img
            src={items[activeIndex]}
            alt={`${altPrefix} ${activeIndex + 1}`}
            className="max-h-[80vh] max-w-3xl rounded-sm"
          />
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Imagen siguiente"
              className="absolute right-5 z-20 text-3xl text-white lg:right-16"
              onClick={next}
            >
              <FaArrowRight />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
