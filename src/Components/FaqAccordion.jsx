import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import { faq } from "../utils/faq";

const FaqAccordion = () => {
  const [activeId, setActiveId] = useState(null);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  const toggle = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <Section id="faq" tone="surface">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal as="h2" className="mb-16 text-center">
            Preguntas frecuentes
          </Reveal>

          <div className="divide-y divide-border border-t border-b border-border">
            {faq.map((item) => {
              const isOpen = activeId === item.id;
              const triggerId = `${baseId}-trigger-${item.id}`;
              const panelId = `${baseId}-panel-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-heading text-lg font-medium"
                    >
                      {item.pregunta}
                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-ink-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={
                          reduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-ink-muted">{item.respuesta}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default FaqAccordion;
