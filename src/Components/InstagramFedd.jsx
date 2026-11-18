import { useEffect } from "react";
import { FaInstagram } from "react-icons/fa";
import Container from "./ui/Container";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";

const INSTAGRAM_URL = "https://www.instagram.com/ares.steelframe/";

/**
 * Galería de Instagram, cargada con el widget de Elfsight. El diseño del
 * widget (colores, columnas, cantidad de fotos) se configura en el panel de
 * Elfsight; esta sección solo le da el encabezado y el contexto del sitio.
 *
 * El script se carga una sola vez y se quita al desmontar el componente.
 */
const InstagramFeed = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => script.remove();
  }, []);

  return (
    <Section id="instagram" tone="surface-alt">
      <Container>
        <SectionTitle description="Obras, procesos y novedades del equipo, directo desde nuestro Instagram.">
          Seguinos en Instagram
        </SectionTitle>

        <div
          className="elfsight-app-66479a57-d1bc-4167-aaeb-c6b0de06b0a7"
          data-elfsight-app-lazy
        ></div>

        <div className="mt-12 flex justify-center">
          <Button as="a" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" variant="outline">
            <FaInstagram size={18} aria-hidden="true" />
            @ares.steelframe
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default InstagramFeed;
