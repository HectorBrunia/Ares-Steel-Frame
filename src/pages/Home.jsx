import Presentacion from "../Components/Presentacion";
import Servicios from "../Components/Servicio";
import SistemasConstructivos from "../Components/SistemasConstructivos";
import ComparisonTable from "../Components/ComparisonTable";
import ProcessTimeline from "../Components/ProcessTimeline";
import Proyectos from "../Components/Proyectos";
import FaqAccordion from "../Components/FaqAccordion";
import InstagramFeed from "../Components/InstagramFedd";
import Contacto from "../Components/Contacto";
import SectionRail from "../Components/SectionRail";
import PorQueElegirnos from "../Components/PorQueElegirnos";

import "leaflet/dist/leaflet.css";
import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <>
      <Helmet>
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Ares Steel Frame" />
        <meta
          name="keywords"
          content="steel frame, construcciones, casas de acero, construcciones moderna, steel frame Argentina"
        />
        <meta property="og:locale" content="es_ES" />
        <meta property="og:site_name" content="Ares Steel Frame" />
        <title>Ares Steel Frame | Steel Framing en Tandil y Argentina</title>
        <meta
          name="description"
          content="Construcción en steel framing: viviendas, ampliaciones, drywall y llave en mano. Obras en Tandil y en todo el país. Pedí tu presupuesto."
        />

        {/* Open Graph (Facebook, WhatsApp, LinkedIn, etc.) */}
        <meta property="og:title" content="Ares Steel Frame | Steel Framing en Tandil y Argentina" />
        <meta
          property="og:description"
          content="Construcción en steel framing: viviendas, ampliaciones, drywall y llave en mano. Obras en Tandil y en todo el país. Pedí tu presupuesto."
        />
        <meta
          property="og:image"
          content="https://aressteelframe.com/og-image.jpg"
        />
        <meta property="og:url" content="https://aressteelframe.com/" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ares Steel Frame | Steel Framing en Tandil y Argentina" />
        <meta
          name="twitter:description"
          content="Construcción en steel framing: viviendas, ampliaciones, drywall y llave en mano. Obras en Tandil y en todo el país. Pedí tu presupuesto."
        />
        <meta
          name="twitter:image"
          content="https://aressteelframe.com/og-image.jpg"
        />
      </Helmet>
      <div>
        <SectionRail />
        <Presentacion />
        <PorQueElegirnos />
        <Servicios />
        <Proyectos />
        <SistemasConstructivos />
        <ComparisonTable />
        <ProcessTimeline />
        <InstagramFeed />
        <FaqAccordion />
        <Contacto />
      </div>
    </>
  );
};

export default Home;
