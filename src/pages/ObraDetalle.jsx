import { useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Container from "../Components/ui/Container";
import Button from "../Components/ui/Button";
import Reveal from "../Components/ui/Reveal";
import RevealGroup from "../Components/ui/RevealGroup";
import Lightbox from "../Components/Lightbox";
import { obras } from "../utils/obras";

const ObraDetalle = () => {
  const { slug } = useParams();
  const obra = obras.find((o) => o.slug === slug);
  const [activeIndex, setActiveIndex] = useState(null);

  if (!obra) {
    return <Navigate to="/viviendas" replace />;
  }

  const resumen = `${obra.nombre} en ${obra.localidad}, ${obra.metros} m² construidos en Steel Framing.`;

  return (
    <>
      <Helmet>
        <title>{obra.nombre} - Ares Steel Frame</title>
        <meta name="description" content={resumen} />
        <meta property="og:title" content={`${obra.nombre} - Ares Steel Frame`} />
        <meta property="og:description" content={resumen} />
        <meta property="og:image" content={obra.portada} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="pt-16">
        <div className="relative flex h-[50vh] min-h-[360px] w-full items-end">
          <img
            src={obra.portada}
            alt={obra.portadaAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
          <Container className="relative z-10 pb-10 text-white">
            <Link
              to="/"
              className="mb-4 inline-flex items-center gap-2 text-sm text-white/85 hover:text-white"
            >
              <ArrowLeft size={16} /> Volver al inicio
            </Link>
            <h1 className="text-white">{obra.nombre}</h1>
            <p className="mt-2 text-white/90">
              {obra.localidad} · {obra.metros} m² · {obra.plazoMeses} meses de obra
            </p>
          </Container>
        </div>

        <Container className="py-16">
          {obra.descripcion && (
            <Reveal as="p" className="mx-auto mb-12 max-w-2xl text-center text-ink-muted">
              {obra.descripcion}
            </Reveal>
          )}

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <RevealGroup>
              {obra.imagenes.map((src, index) => (
                <Reveal key={src}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="block aspect-[4/3] w-full overflow-hidden rounded-sm"
                    aria-label={`Ampliar foto ${index + 1} de ${obra.nombre}`}
                  >
                    <img
                      src={src}
                      alt={`${obra.nombre} — foto ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                </Reveal>
              ))}
            </RevealGroup>
          </div>

          {obra.imagenesProceso && obra.imagenesProceso.length > 0 && (
            <div className="mt-16">
              <Reveal as="h3" className="mb-6">
                Proceso de obra
              </Reveal>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {obra.imagenesProceso.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${obra.nombre} — proceso de obra ${index + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-56 shrink-0 rounded-sm object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 text-center">
            <p className="mb-4 text-ink-muted">¿Te interesa un proyecto similar?</p>
            <Button as={Link} to="/contactanos" variant="solid">
              Pedir presupuesto
            </Button>
          </div>
        </Container>
      </article>

      <Lightbox
        items={obra.imagenes}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        altPrefix={obra.nombre}
      />
    </>
  );
};

export default ObraDetalle;
