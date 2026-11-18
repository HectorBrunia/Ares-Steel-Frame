import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Container from "./ui/Container";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import { motivos, SLIDE_SECONDS } from "../utils/motivos";

/**
 * Carrusel "Por qué elegirnos": un video vertical a la izquierda y la lista de
 * motivos a la derecha. Cada motivo tiene una barra de progreso que se llena
 * mientras su video está activo; al terminar, avanza al siguiente.
 *
 * Con `prefers-reduced-motion` no avanza solo ni reproduce automáticamente:
 * el video queda en pausa con controles nativos y la navegación es manual.
 */
const PorQueElegirnos = () => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const total = motivos.length;
  const activo = motivos[index];

  const irA = (i) => setIndex(((i % total) + total) % total);

  return (
    <Section id="por-que-elegirnos" tone="surface" className="overflow-hidden">
      <Container>
        <SectionTitle>Por qué elegirnos</SectionTitle>

        <div className="grid items-center gap-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 lg:gap-24">
          <div className="motivos-stage relative mx-auto w-[300px] sm:w-[360px] md:mx-0 md:w-[400px] lg:w-[440px]">
            <video
              key={index}
              src={activo.video}
              className="aspect-[9/16] w-full rounded-sm object-cover shadow-2xl"
              muted
              loop={!reduceMotion}
              playsInline
              preload="metadata"
              autoPlay={!reduceMotion}
              controls={reduceMotion}
              aria-label={`Video: ${activo.title}`}
            />
          </div>

          <div>
            <ol className="border-b border-border">
              {motivos.map((motivo, i) => {
                const isActive = i === index;
                const progreso = i < index || (reduceMotion && isActive) ? "100%" : "0%";

                return (
                  <li
                    key={motivo.title}
                    className={`border-t border-border ${isActive ? "" : "hidden md:block"}`}
                  >
                    <button
                      type="button"
                      onClick={() => irA(i)}
                      aria-current={isActive ? "step" : undefined}
                      className="group block w-full py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
                    >
                      <span
                        className={`font-heading text-2xl transition-colors duration-300 md:text-4xl ${
                          isActive ? "text-ink" : "text-ink-muted group-hover:text-ink"
                        }`}
                      >
                        {motivo.title}
                      </span>

                      <span className="mt-3 block max-w-xl text-lg text-ink-muted md:text-xl">
                        {motivo.description}
                      </span>

                      <span className="mt-5 block h-[2px] overflow-hidden bg-border">
                        {isActive && !reduceMotion ? (
                          <span
                            key={index}
                            className="motivo-progress block h-full bg-accent"
                            style={{ "--duracion": `${SLIDE_SECONDS}s` }}
                            onAnimationEnd={() => irA(index + 1)}
                          />
                        ) : (
                          <span
                            className="block h-full origin-left bg-accent transition-transform duration-500"
                            style={{ width: progreso }}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex items-center gap-6">
              <button
                type="button"
                onClick={() => irA(index - 1)}
                aria-label="Motivo anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => irA(index + 1)}
                aria-label="Motivo siguiente"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <p className="text-sm tabular-nums text-ink-muted">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default PorQueElegirnos;
