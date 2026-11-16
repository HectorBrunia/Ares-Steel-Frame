import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

/**
 * Lleva la página al inicio cada vez que cambia la ruta, para que al entrar
 * a otra vista no quede el scroll de la anterior. Usa "instant" porque el
 * sitio tiene `scroll-behavior: smooth` y el salto tiene que ser inmediato.
 * Si la URL trae un ancla (#seccion), no se toca: el navegador la resuelve.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
