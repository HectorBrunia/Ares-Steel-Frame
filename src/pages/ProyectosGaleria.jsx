/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Play } from "lucide-react";
import Container from "../Components/ui/Container";
import Reveal from "../Components/ui/Reveal";
import RevealGroup from "../Components/ui/RevealGroup";
import SectionTitle from "../Components/ui/SectionTitle";
import Lightbox from "../Components/Lightbox";
import { media, thumb } from "../utils/ImagenesGaleria";

// Las fotos se abren en el visor; los videos se reproducen en su mismo recuadro.
const imagenes = media.filter((item) => item.type === "image").map((item) => item.src);

// Quita la transformación de compresión de Cloudinary: el video se sirve en su
// resolución original.
const originalVideo = (src) => src.replace("/f_auto,q_auto/", "/");

/**
 * Video sin barra de controles: un clic lo reproduce o pausa. Se muestra
 * completo (sin recortar) para respetar la proporción original.
 */
const VideoTile = ({ src, label }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  // Sin barra de controles: solo un botón de play centrado mientras está pausado.
  return (
    <div className="relative h-full w-full overflow-hidden rounded-sm bg-surface-alt">
      <video
        ref={ref}
        src={src}
        className="h-full w-full cursor-pointer object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={label}
      />
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`Reproducir ${label.toLowerCase()}`}
          className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
        >
          <Play size={22} fill="currentColor" aria-hidden="true" className="ml-1" />
        </button>
      )}
    </div>
  );
};

/**
 * Galería completa de trabajos: todas las fotos y videos, sin agrupar por obra
 * porque el cliente aún no entregó esa información.
 */
const ProyectosGaleria = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  // Índice dentro de `imagenes` para el visor, a partir de un ítem de `media`.
  const abrirFoto = (item) => {
    const index = imagenes.indexOf(item.src);
    if (index !== -1) setActiveIndex(index);
  };

  return (
    <>
      <Helmet>
        <title>Proyectos en Steel Framing | Ares Steel Frame</title>
        <meta
          name="description"
          content="Fotos y videos de obras en steel framing realizadas por Ares Steel Frame, en Tandil y otras ciudades."
        />
      </Helmet>

      <div className="bg-surface pt-32 pb-20 md:pb-28">
        <Container>
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Volver al inicio
          </Link>

          <SectionTitle description="Fotos y videos de nuestros trabajos en steel framing.">
            Todos los proyectos
          </SectionTitle>

          <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4">
            <RevealGroup>
              {media.map((item, index) =>
                item.type === "image" ? (
                  <Reveal key={`${item.id}-${index}`} as="div" className={item.span || ""}>
                    <button
                      type="button"
                      onClick={() => abrirFoto(item)}
                      className="group block h-full w-full overflow-hidden rounded-sm bg-surface-alt"
                      aria-label={`Ampliar foto ${index + 1}`}
                    >
                      <img
                        src={thumb(item.src, 800)}
                        alt={`Trabajo de Ares Steel Frame ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </button>
                  </Reveal>
                ) : (
                  <Reveal key={`${item.id}-${index}`} as="div" className={item.span || ""}>
                    <VideoTile src={originalVideo(item.src)} label={`Video de trabajo ${index + 1}`} />
                  </Reveal>
                )
              )}
            </RevealGroup>
          </div>
        </Container>
      </div>

      <Lightbox
        items={imagenes}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        altPrefix="Trabajo de Ares Steel Frame"
      />
    </>
  );
};

export default ProyectosGaleria;
