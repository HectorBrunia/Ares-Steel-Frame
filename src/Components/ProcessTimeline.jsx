import { useEffect, useRef, useState } from "react";
import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import { procesoObra } from "../utils/procesoObra";

const ProcessTimeline = () => {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = rect.height + viewportHeight;
      const scrolled = viewportHeight - rect.top;

      setProgress(Math.min(Math.max(scrolled / total, 0), 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <Section id="proceso-de-obra" tone="surface">
      <Container>
        <Reveal as="h2" className="mb-16 text-center">
          Proceso de obra
        </Reveal>

        {/* Desktop: timeline horizontal con línea de progreso ligada al scroll */}
        <div ref={trackRef} className="hidden md:block">
          <div className="relative">
            <div className="absolute top-5 right-0 left-0 h-[2px] bg-border" />
            <div
              className="absolute top-5 left-0 h-[2px] bg-accent"
              style={{ width: `${progress * 100}%` }}
            />
            <div className="relative grid grid-cols-5 gap-6">
              {procesoObra.map((paso) => (
                <div key={paso.id} className="flex flex-col items-center text-center">
                  <span className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface font-heading text-sm font-semibold">
                    {paso.numero}
                  </span>
                  <h3 className="mt-4 text-base">{paso.titulo}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{paso.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: timeline vertical */}
        <div className="flex flex-col gap-10 md:hidden">
          <RevealGroup>
            {procesoObra.map((paso) => (
              <Reveal key={paso.id} as="div" className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border font-heading text-sm font-semibold">
                  {paso.numero}
                </span>
                <div>
                  <h3 className="text-base">{paso.titulo}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{paso.descripcion}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
};

export default ProcessTimeline;
