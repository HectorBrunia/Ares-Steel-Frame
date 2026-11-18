import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";

const NAV_LINKS = [
  { to: "/", label: "Inicio", end: true },
  { to: "/viviendas", label: "Viviendas" },
  { to: "/trabajaconnos", label: "Trabaja con nosotros" },
];

// Logo de marca (fondo negro): se muestra tal cual, en un recuadro redondeado.
const LOGO_SRC = "/logo-ares.jpg";

const SCROLL_THRESHOLD = 80;

const NavBar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [scrolledPastThreshold, setScrolledPastThreshold] = useState(false);
  const [pageProgress, setPageProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // En el home, el navbar es transparente sobre el hero y pasa a sólido
  // después de 80px de scroll. En el resto de las rutas (sin hero
  // full-bleed detrás) siempre se muestra en su estado "scrolled".
  const scrolled = isHome ? scrolledPastThreshold : true;

  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      const { scrollY } = window;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrolledPastThreshold(scrollY > SCROLL_THRESHOLD);
      setPageProgress(maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const textColorClass = scrolled ? "text-ink" : "text-white";

  const menuVariants = {
    hidden: { opacity: 0 },
    visible: reduceMotion
      ? { opacity: 1, transition: { duration: 0 } }
      : { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    visible: reduceMotion
      ? { opacity: 1, transition: { duration: 0 } }
      : { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-[250ms] ${
        scrolled
          ? "h-16 border-b border-border bg-surface"
          : "h-[72px] bg-transparent backdrop-blur-md"
      }`}
    >
      <Container className={`flex h-full items-center justify-between ${textColorClass}`}>
        <NavLink to="/" className="shrink-0" aria-label="Ares Steel Frame — Inicio">
          <img src={LOGO_SRC} alt="" className="h-10 w-auto" />
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={`group relative rounded-sm py-2 text-[15px] font-medium tracking-[0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text ${textColorClass}`}
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 -bottom-0.5 h-[2px] w-6 -translate-x-1/2 bg-accent transition-transform duration-200 ${
                      isActive
                        ? "origin-center scale-x-100"
                        : "origin-left scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Button as={NavLink} to="/contactanos" variant="solid">
            Contactanos
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={`lg:hidden ${textColorClass}`}
          aria-label="Abrir menú"
          aria-expanded={isOpen}
        >
          <Menu size={26} />
        </button>
      </Container>

      {isHome && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
        >
          <div
            className="h-full origin-left bg-accent transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${pageProgress})` }}
          />
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink px-6 py-6 text-white lg:hidden"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
          >
            <div className="flex items-center justify-between">
              <img src={LOGO_SRC} alt="" className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-white"
                aria-label="Cerrar menú"
              >
                <X size={28} />
              </button>
            </div>

            <ul className="mt-16 flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map(({ to, label, end }) => (
                <motion.li key={to} variants={itemVariants}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `font-heading text-2xl font-medium ${isActive ? "text-accent" : "text-white"}`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.li>
              ))}
              <motion.li variants={itemVariants}>
                <Button
                  as={NavLink}
                  to="/contactanos"
                  variant="solid"
                  onClick={() => setIsOpen(false)}
                >
                  Contactanos
                </Button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
