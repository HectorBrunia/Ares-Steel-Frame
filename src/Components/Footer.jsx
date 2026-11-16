import { useLocation } from "react-router";
import { Link } from "react-scroll";
import { FaInstagram } from "react-icons/fa";

const LINKS = [
  { to: "servicios", label: "Servicios" },
  { to: "comparativa", label: "Steel Frame vs. tradicional" },
  { to: "proyectos", label: "Proyectos" },
  { to: "faq", label: "Preguntas frecuentes" },
  { to: "contacto", label: "Contacto" },
];

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <footer className="bg-ink py-12 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-3">
        <div className="flex flex-col items-center md:items-start">
          <img src="/logo-ares.jpg" alt="Ares Steel Framing" className="mb-4 h-16 w-auto rounded-sm" />
          <p className="text-center text-white/70 md:text-left">
            Construcción en seco con estructura de acero. Calidad y compromiso en cada proyecto.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h3 className="mb-4 font-heading text-lg font-semibold">Enlaces rápidos</h3>
          <ul className="space-y-2 text-center md:text-left">
            {LINKS.map(({ to, label }) => (
              <li key={to}>
                {isHome ? (
                  <Link to={to} className="cursor-pointer text-white/80 transition hover:text-accent" smooth duration={500} spy>
                    {label}
                  </Link>
                ) : (
                  <a href={`/#${to}`} rel="noopener noreferrer" className="text-white/80 transition hover:text-accent">
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h3 className="mb-4 font-heading text-lg font-semibold">Síguenos</h3>
          <a
            href="https://www.instagram.com/ares.steelframe?igsh=ZG1mODRrNGdqeHNs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ares Steel Frame en Instagram"
            className="flex items-center gap-2 text-white/80 transition hover:text-accent"
          >
            <FaInstagram size={22} />
            Instagram
          </a>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-white/50">
        © {new Date().getFullYear()} Ares Steel Framing. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
