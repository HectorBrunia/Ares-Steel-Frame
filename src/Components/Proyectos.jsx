import { Link } from "react-router";
import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import { media, thumb } from "../utils/ImagenesGaleria";

// Fotos destacadas para la home. La galería completa está en /proyectos.
const DESTACADAS = media.filter((item) => item.type === "image").slice(0, 8);

/**
 * Trabajos en la home: una selección de fotos sin datos por obra (el cliente
 * todavía no entregó nombres, ubicaciones ni m² de cada una). El botón lleva a
 * la galería completa.
 */
const Proyectos = () => {
  return (
    <Section id="proyectos" tone="surface">
      <Container>
        <SectionTitle>Proyectos</SectionTitle>

        <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4">
          <RevealGroup>
            {DESTACADAS.map((item, index) => (
              <Reveal
                key={item.id + index}
                className={`group overflow-hidden rounded-sm bg-surface-alt ${item.span || ""}`}
              >
                <img
                  src={thumb(item.src, 800)}
                  alt={`Trabajo de Ares Steel Frame ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </Reveal>
            ))}
          </RevealGroup>
        </div>

        <div className="mt-12 flex justify-center">
          <Button as={Link} to="/proyectos" variant="outline">
            Ver todos los proyectos
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default Proyectos;
