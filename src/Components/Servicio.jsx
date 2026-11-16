/* eslint-disable react/prop-types */
import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import SectionTitle from "./ui/SectionTitle";
import { useActiveSection } from "../hooks/useActiveSection";
import { servicios } from "../utils/servicios";

const ServicioTexto = ({ servicio }) => (
  <>
    <span className="font-heading text-6xl font-semibold text-ink-muted/25">{servicio.numero}</span>
    <h3 className="mt-4">{servicio.titulo}</h3>
    <p className="mt-4 max-w-md text-ink-muted">{servicio.descripcion}</p>
    <a
      href={servicio.ctaHref}
      className="mt-6 inline-block text-sm font-medium text-accent-text underline underline-offset-4 hover:text-accent-text-dark"
    >
      {servicio.ctaLabel} →
    </a>
  </>
);

const Servicios = () => {
  const itemRefs = useRef([]);
  const activeIndex = useActiveSection(itemRefs, { threshold: 0.4 });
  const reduceMotion = useReducedMotion();
  const activeServicio = servicios[activeIndex] ?? servicios[0];
  const progressPercent = ((activeIndex + 1) / servicios.length) * 100;

  return (
    <Section id="servicios" tone="surface-alt">
      <Container>
        <SectionTitle>Nuestros Servicios</SectionTitle>

        {/* Desktop: sticky scroll con indicador de progreso vertical */}
        <div className="hidden lg:grid lg:grid-cols-[2px_1fr_1fr] lg:gap-12">
          <div className="relative bg-border">
            <div
              className="absolute left-0 top-0 w-full bg-accent transition-[height] duration-300 ease-out"
              style={{ height: `${progressPercent}%` }}
            />
          </div>

          <div className="sticky top-[120px] h-fit">
            {reduceMotion ? (
              <ServicioTexto servicio={activeServicio} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeServicio.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ServicioTexto servicio={activeServicio} />
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          <div className="flex flex-col gap-24">
            {servicios.map((servicio, index) => (
              <div
                key={servicio.id}
                ref={(el) => (itemRefs.current[index] = el)}
                className="flex min-h-[70vh] items-center"
              >
                <img
                  src={servicio.imagen}
                  alt={servicio.imagenAlt}
                  loading="lazy"
                  width={900}
                  height={675}
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / tablet: tarjetas apiladas */}
        <div className="flex flex-col gap-12 lg:hidden">
          <RevealGroup>
            {servicios.map((servicio) => (
              <Reveal key={servicio.id} as="article">
                <img
                  src={servicio.imagen}
                  alt={servicio.imagenAlt}
                  loading="lazy"
                  width={900}
                  height={675}
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
                <span className="mt-4 block font-heading text-3xl font-semibold text-ink-muted/25">
                  {servicio.numero}
                </span>
                <h3 className="mt-2">{servicio.titulo}</h3>
                <p className="mt-2 text-ink-muted">{servicio.descripcion}</p>
                <a
                  href={servicio.ctaHref}
                  className="mt-3 inline-block text-sm font-medium text-accent-text underline underline-offset-4 hover:text-accent-text-dark"
                >
                  {servicio.ctaLabel} →
                </a>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
};

export default Servicios;
