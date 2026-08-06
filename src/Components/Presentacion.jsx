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
  { value: "0", label: "m² construidos" },
  { value: "0", label: "obras entregadas" },
  { value: "0", label: "años de trayectoria" },
];

const Presentacion = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex h-[92vh] min-h-[640px] w-full flex-col justify-end overflow-hidden text-white">
      <img
        src={HERO_IMAGE}
        alt="Vivienda en Steel Framing construida por Ares Steel Frame"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 to-black/65" />

      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 pt-24 text-center">
        <h1 className="max-w-3xl text-white">Ares Steel Frame</h1>
        <p className="font-heading text-xl font-medium text-white md:text-2xl">
          Construcción moderna, eficiente y confiable
        </p>
        <p className="max-w-2xl text-base text-white/90 md:text-lg">
          {/* TODO: completar con zona de trabajo, plazo típico y obras entregadas reales */}
          Construimos en Tandil y alrededores, con un plazo típico de obra de 4 a 6 meses y más de
          50 obras entregadas en toda Argentina.
        </p>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row">
          <Button as={RouterLink} to="/contactanos" variant="solid">
            Pedir presupuesto
          </Button>
          <Button as={ScrollLink} to="proyectos" smooth duration={500} variant="outline">
            Ver obras
          </Button>
        </div>
      </Container>

      <Container className="relative z-10 mt-10">
        <div className="grid grid-cols-3 divide-x divide-white/20 border-t border-white/20 py-6 text-center">
          {METRICS.map(({ value, label }) => (
            <div key={label} className="px-2">
              <p className="font-heading text-2xl font-semibold md:text-3xl">{value}</p>
              <p className="text-xs text-white/80 md:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </Container>

      <motion.div
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-white/70"
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <FaArrowDown size={18} />
      </motion.div>
    </section>
  );
};

export default Presentacion;
