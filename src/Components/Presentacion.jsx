import { FaArrowDown } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router";
import Container from "./ui/Container";
import Button from "./ui/Button";

// TODO: reemplazar por una foto propia en alta resolución (sin recorte/blur
// al escalar) cuando el cliente la provea — hoy reutiliza el mejor asset
// disponible en Cloudinary con una transformación de mayor ancho.
const HERO_IMAGE =
  "https://res.cloudinary.com/dquci1gzf/image/upload/f_auto,q_auto,w_1920/v1740990649/fux5zyq4rjqkpkanlhca.jpg";

// TODO: completar con datos reales del cliente.
const METRICS = [
  { value: "+15", label: "obras entregadas" },
  { value: "6", label: "años de trayectoria" },
];

const Presentacion = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex h-[92vh] min-h-[640px] w-full flex-col justify-end overflow-hidden text-white">
      <img
        src={HERO_IMAGE}
        alt="Vivienda en Steel Framing construida por Ares Steel Frame"
        className="hero-photo absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 to-black/65" />

      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 pt-24 text-center">
        <h1 className="max-w-3xl text-white">
          <span className="block overflow-hidden pb-1">
            <span className="hero-rise block">Ares Steel Frame</span>
          </span>
        </h1>
        <p
          className="hero-fade font-heading text-xl font-medium text-white md:text-2xl"
          style={{ "--delay": "0.35s" }}
        >
          Construcción moderna, eficiente y confiable
        </p>
        <p
          className="hero-fade max-w-2xl text-base text-white/90 md:text-lg"
          style={{ "--delay": "0.5s" }}
        >
          {/* TODO: completar con zona de trabajo, plazo típico y obras entregadas reales */}
          Construimos en Tandil y alrededores, con un plazo típico de obra de 4 a 6 meses y más de
          15 obras entregadas en toda Argentina.
        </p>

        <div
          className="hero-fade mt-4 flex flex-col gap-4 sm:flex-row"
          style={{ "--delay": "0.65s" }}
        >
          <Button as={RouterLink} to="/contactanos" variant="solid">
            Pedir presupuesto
          </Button>
          <Button as={ScrollLink} to="proyectos" smooth duration={500} variant="outline">
            Ver obras
          </Button>
        </div>
      </Container>

      <Container className="hero-fade relative z-10 mt-10" style={{ "--delay": "0.9s" }}>
        <div className="grid grid-cols-2 divide-x divide-white/20 border-t border-white/20 py-6 text-center">
          {METRICS.map(({ value, label }) => (
            <div key={label} className="px-2">
              <p className="font-heading text-2xl font-semibold md:text-3xl">{value}</p>
              <p className="text-xs text-white/80 md:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </Container>

      <motion.div
        className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 md:block"
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <FaArrowDown size={18} />
      </motion.div>
    </section>
  );
};

export default Presentacion;
