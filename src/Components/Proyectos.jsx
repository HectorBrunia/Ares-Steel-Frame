import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import RevealGroup from "./ui/RevealGroup";
import ProjectCard from "./ProjectCard";
import { obras } from "../utils/obras";

const Proyectos = () => {
  return (
    <Section id="proyectos" tone="surface">
      <Container>
        <Reveal as="h2" className="mb-16 text-center">
          Proyectos
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RevealGroup>
            {obras.map((obra, index) => (
              <Reveal key={obra.slug}>
                <ProjectCard obra={obra} priority={index === 0} />
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
};

export default Proyectos;
