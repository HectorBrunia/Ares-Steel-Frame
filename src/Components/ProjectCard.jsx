/* eslint-disable react/prop-types */
import { Link } from "react-router";

/**
 * Tarjeta de portada de obra para la grilla de Proyectos. Navega al
 * detalle en `/obras/:slug` (no abre lightbox propio).
 *
 * @param {{ obra: import("../utils/obras").Obra, priority?: boolean }} props
 */
const ProjectCard = ({ obra, priority = false }) => (
  <Link to={`/obras/${obra.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-sm">
    <img
      src={obra.portada}
      alt={obra.portadaAlt}
      loading={priority ? "eager" : "lazy"}
      className="h-full w-full object-cover"
    />
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/15 to-transparent p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
      <p className="font-heading text-lg font-semibold">{obra.nombre}</p>
      <p className="text-sm text-white/85">
        {obra.localidad} · {obra.metros} m²
      </p>
    </div>
  </Link>
);

export default ProjectCard;
