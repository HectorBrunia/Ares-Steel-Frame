import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import SectionTitle from "./ui/SectionTitle";
import { sistemasConstructivos } from "../utils/sistemasConstructivos";

// Lista de sistemas como filas editoriales separadas por filetes, en lugar de
// tarjetas: el contenido ocupa la página con jerarquía tipográfica, no con cajas.
const SistemasConstructivos = () => {
  return (
    <Section id="sistemas-constructivos" tone="surface">
      <Container>
        <SectionTitle>Sistemas Constructivos</SectionTitle>

        <div className="border-t border-border">
          <RevealGroup>
            {sistemasConstructivos.map((sistema) => (
              <Reveal
                key={sistema.id}
                as="article"
                className="grid gap-6 border-b border-border py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16"
              >
                <h3 className="text-2xl md:text-[1.75rem]">{sistema.titulo}</h3>
                <ul className="grid gap-3 text-ink-muted">
                  {sistema.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
};

export default SistemasConstructivos;
