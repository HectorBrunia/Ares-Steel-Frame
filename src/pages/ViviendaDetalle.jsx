/* eslint-disable react/prop-types */
import { useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Container from "../Components/ui/Container";
import Button from "../Components/ui/Button";
import Reveal from "../Components/ui/Reveal";
import RevealGroup from "../Components/ui/RevealGroup";
import SectionTitle from "../Components/ui/SectionTitle";
import Lightbox from "../Components/Lightbox";
import { casas } from "../utils/Casas.js";
import { areaDe, nombreLegible } from "../utils/casasHelpers.js";

const CLOSED = { items: [], index: null };

const Especificaciones = ({ caracteristicas }) => {
  const fichas = caracteristicas.filter((c) => c.label);
  const ambientes = caracteristicas.filter((c) => !c.label).map((c) => c.valor);

  return (
    <div className="space-y-10">
      {fichas.length > 0 && (
        <dl className="divide-y divide-border border-y border-border">
          {fichas.map((c) => (
            <div key={c.label} className="flex items-baseline justify-between gap-6 py-4">
              <dt className="text-sm text-ink-muted">{c.label}</dt>
              <dd className="text-right font-medium">{c.valor}</dd>
            </div>
          ))}
        </dl>
      )}

      {ambientes.length > 0 && (
        <div>
          <h3 className="mb-4 text-xl">Ambientes</h3>
          <ul className="grid gap-3 text-ink-muted sm:grid-cols-2">
            {ambientes.map((valor) => (
              <li key={valor} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                <span>{valor}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/**
 * Página de una vivienda. Reemplaza el modal anterior: la ficha, la galería
 * y los planos viven en la misma página, con el lightbox solo para ampliar fotos.
 */
const ViviendaDetalle = () => {
  const { id } = useParams();
  const casa = casas.find((c) => String(c.id) === id);
  const [lightbox, setLightbox] = useState(CLOSED);

  if (!casa) {
    return <Navigate to="/viviendas" replace />;
  }

  const nombre = nombreLegible(casa.nombre);
  const galeria = casa.imagenes?.length ? casa.imagenes : [casa.imagen];
  const planos = casa.planos ?? [];
  const detalles = casa.detalles ?? [];
  const area = areaDe(casa);
  const abrir = (items, index) => setLightbox({ items, index });

  return (
    <>
      <Helmet>
        <title>{nombre} | Steel Framing - Ares Steel Frame</title>
        <meta name="description" content={casa.descripcion} />
        <meta property="og:title" content={`${nombre} | Steel Framing - Ares Steel Frame`} />
        <meta property="og:description" content={casa.descripcion} />
        <meta property="og:image" content={casa.imagen} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="bg-surface pt-32 pb-20 md:pb-28">
        <Container>
          <Link
            to="/viviendas"
            className="mb-10 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Volver a viviendas
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
            <Reveal as="div">
              <button
                type="button"
                onClick={() => abrir(galeria, 0)}
                className="block w-full overflow-hidden rounded-sm bg-surface-alt"
                aria-label={`Ampliar foto de ${nombre}`}
              >
                <img
                  src={casa.imagen}
                  alt={nombre}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                />
              </button>
            </Reveal>

            <div className="lg:pt-4">
              {area && <p className="text-sm font-medium text-accent-text">{area}</p>}
              <h1 className="mt-3 text-4xl md:text-5xl">{nombre}</h1>
              <Reveal as="p" delay={0.1} className="mt-6 text-lg text-ink-muted">
                {casa.descripcion}
              </Reveal>
              <Reveal delay={0.2} className="mt-10">
                <Especificaciones caracteristicas={casa.caracteristicas ?? []} />
              </Reveal>
              <Reveal delay={0.3} className="mt-10">
                <Button as={Link} to="/contactanos" variant="solid">
                  Pedir presupuesto
                </Button>
              </Reveal>
            </div>
          </div>

          {detalles.length > 0 && (
            <div className="mt-24 md:mt-32">
              <SectionTitle>Detalles de la construcción</SectionTitle>
              <div className="border-t border-border">
                <ul className="grid gap-x-16 md:grid-cols-2">
                  <RevealGroup>
                    {detalles.map((detalle) => (
                      <Reveal
                        key={detalle}
                        as="li"
                        className="flex gap-4 border-b border-border py-5 text-ink-muted"
                      >
                        <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
                        <span>{detalle}</span>
                      </Reveal>
                    ))}
                  </RevealGroup>
                </ul>
              </div>
            </div>
          )}

          {galeria.length > 1 && (
            <div className="mt-24 md:mt-32">
              <SectionTitle>Galería</SectionTitle>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <RevealGroup>
                  {galeria.map((src, index) => (
                    <Reveal key={src}>
                      <button
                        type="button"
                        onClick={() => abrir(galeria, index)}
                        className="group block aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface-alt"
                        aria-label={`Ampliar foto ${index + 1} de ${nombre}`}
                      >
                        <img
                          src={src}
                          alt={`${nombre} — foto ${index + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      </button>
                    </Reveal>
                  ))}
                </RevealGroup>
              </div>
            </div>
          )}

          {planos.length > 0 && (
            <div className="mt-24 md:mt-32">
              <SectionTitle>Planos</SectionTitle>
              <div className="grid gap-4 md:grid-cols-2">
                <RevealGroup>
                  {planos.map((src, index) => (
                    <Reveal key={src}>
                      <button
                        type="button"
                        onClick={() => abrir(planos, index)}
                        className="block w-full overflow-hidden rounded-sm border border-border bg-white p-4"
                        aria-label={`Ampliar plano ${index + 1} de ${nombre}`}
                      >
                        <img
                          src={src}
                          alt={`${nombre} — plano ${index + 1}`}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-contain"
                        />
                      </button>
                    </Reveal>
                  ))}
                </RevealGroup>
              </div>
            </div>
          )}

          <div className="mt-24 flex flex-col items-start gap-6 border-t border-border pt-16 md:flex-row md:items-center md:justify-between">
            <p className="font-heading text-2xl text-ink">¿Te interesa esta vivienda para tu terreno?</p>
            <Button as={Link} to="/contactanos" variant="solid">
              Pedir presupuesto
            </Button>
          </div>
        </Container>
      </article>

      <Lightbox
        items={lightbox.items}
        activeIndex={lightbox.index}
        onClose={() => setLightbox(CLOSED)}
        onChangeIndex={(index) => setLightbox((current) => ({ ...current, index }))}
        altPrefix={nombre}
      />
    </>
  );
};

export default ViviendaDetalle;
