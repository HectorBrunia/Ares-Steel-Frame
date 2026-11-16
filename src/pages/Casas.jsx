import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import Container from "../Components/ui/Container";
import Reveal from "../Components/ui/Reveal";
import RevealGroup from "../Components/ui/RevealGroup";
import SectionTitle from "../Components/ui/SectionTitle";
import { casas } from "../utils/Casas.js";
import { areaDe, nombreLegible } from "../utils/casasHelpers.js";

/**
 * Listado de viviendas. Cada modelo tiene su propia página en
 * `/viviendas/:id` (no se abre en modal), con la misma estructura que el
 * detalle de obras.
 */
const Casas = () => {
  return (
    <div className="bg-surface pt-32 pb-20 md:pb-28">
      <Helmet>
        <title>Modelos de viviendas en Steel Framing | Ares Steel Frame</title>
        <meta
          name="description"
          content="Modelos de viviendas en Steel Framing listos para adaptar a tu terreno y tu presupuesto."
        />
      </Helmet>

      <Container>
        <SectionTitle description="Modelos en Steel Framing listos para adaptar a tu terreno y a tu presupuesto.">
          ¿Cómo querés que sea tu próxima vivienda?
        </SectionTitle>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          <RevealGroup>
            {casas.map((casa) => (
              <Reveal key={casa.id} as="article" className="group flex flex-col">
                <Link
                  to={`/viviendas/${casa.id}`}
                  className="block overflow-hidden rounded-sm bg-surface-alt"
                  aria-label={`Ver ${nombreLegible(casa.nombre)}`}
                >
                  <img
                    src={casa.imagen}
                    alt={nombreLegible(casa.nombre)}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="mt-6 flex flex-1 flex-col">
                  {areaDe(casa) && (
                    <p className="text-sm font-medium text-accent-text">{areaDe(casa)}</p>
                  )}
                  <h3 className="mt-2 text-2xl">{nombreLegible(casa.nombre)}</h3>
                  <p className="mt-3 flex-1 text-ink-muted">{casa.descripcion}</p>
                  <Link
                    to={`/viviendas/${casa.id}`}
                    className="mt-6 inline-block w-fit text-sm font-medium text-ink underline decoration-accent-text decoration-2 underline-offset-4 transition-colors hover:text-accent-text"
                  >
                    Ver vivienda
                  </Link>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </div>
  );
};

export default Casas;
