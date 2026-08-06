import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import { sistemasConstructivos } from "../utils/sistemasConstructivos";

const SistemasConstructivos = () => {
  return (
    <Section id="sistemas-constructivos" tone="surface">
      <Container>
        <Reveal as="h2" className="mb-16 text-center">
          Sistemas Constructivos
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <RevealGroup>
            {sistemasConstructivos.map((sistema) => (
              <Reveal key={sistema.id} as="article" className="rounded-sm border border-border p-8">
                <h3>{sistema.titulo}</h3>
                <ul className="mt-4 space-y-2 text-ink-muted">
                  {sistema.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        •
                      </span>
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
