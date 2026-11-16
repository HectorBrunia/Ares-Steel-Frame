import { useEffect, useState } from "react";

// Secciones del home, en el orden en que aparecen en la página.
const SECTIONS = [
  { id: "servicios", label: "Servicios" },
  { id: "proyectos", label: "Obras" },
  { id: "sistemas-constructivos", label: "Sistemas" },
  { id: "comparativa", label: "Comparativa" },
  { id: "proceso-de-obra", label: "Proceso" },
  { id: "instagram", label: "Instagram" },
  { id: "faq", label: "Preguntas" },
  { id: "contacto", label: "Contacto" },
];

/**
 * Índice lateral del home: muestra en qué parte de la página estás y permite
 * saltar entre secciones. Solo aparece en pantallas muy anchas (2xl+), donde
 * el contenido centrado deja margen libre a la derecha.
 *
 * La sección activa es la que cruza la franja central de la pantalla.
 */
const SectionRail = () => {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  useEffect(() => {
    const nodes = SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Recorrido por la página"
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <ul className="flex flex-col items-end gap-4">
        {SECTIONS.map(({ id, label }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-3 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
              >
                <span
                  className={`text-sm transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 text-ink opacity-100"
                      : "translate-x-2 text-ink-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  }`}
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-px transition-all duration-300 ${
                    isActive ? "w-10 bg-accent" : "w-4 bg-ink/30 group-hover:w-8 group-hover:bg-ink"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SectionRail;
