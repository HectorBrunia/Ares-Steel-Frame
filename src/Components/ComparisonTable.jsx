import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import SectionTitle from "./ui/SectionTitle";
import { comparativa } from "../utils/comparativa";

const ComparisonTable = () => {
  return (
    <Section id="comparativa" tone="surface-alt">
      <Container>
        <SectionTitle description="Una comparación honesta, criterio por criterio, para que decidas con información real.">
          Steel Frame vs. construcción tradicional
        </SectionTitle>

        {/* Desktop: tabla semántica, mejor accesibilidad para datos tabulares */}
        <Reveal as="div" delay={0.15} className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-4 pr-4 text-sm font-medium text-ink-muted">
                  Criterio
                </th>
                <th scope="col" className="px-4 py-4 text-sm font-semibold text-accent-text">
                  Steel Frame
                </th>
                <th scope="col" className="py-4 pl-4 text-sm font-medium text-ink-muted">
                  Construcción tradicional
                </th>
              </tr>
            </thead>
            <tbody>
              {comparativa.map((row) => (
                <tr key={row.criterio} className="border-b border-border">
                  <th scope="row" className="py-4 pr-4 align-top font-medium">
                    {row.criterio}
                  </th>
                  <td className="px-4 py-4 align-top text-ink-muted">{row.steelFrame}</td>
                  <td className="py-4 pl-4 align-top text-ink-muted">{row.tradicional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile: tarjetas apiladas por criterio */}
        <div className="flex flex-col gap-6 md:hidden">
          <RevealGroup>
            {comparativa.map((row) => (
              <Reveal key={row.criterio} as="div" className="rounded-sm border border-border p-5">
                <p className="font-heading font-semibold">{row.criterio}</p>
                <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-accent-text">Steel Frame</p>
                    <p className="mt-1 text-ink-muted">{row.steelFrame}</p>
                  </div>
                  <div>
                    <p className="font-medium text-ink-muted">Construcción tradicional</p>
                    <p className="mt-1 text-ink-muted">{row.tradicional}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
};

export default ComparisonTable;
