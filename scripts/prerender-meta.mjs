// Genera, después de `vite build`, un index.html por ruta con su propio <title>,
// description, canonical y etiquetas Open Graph / Twitter. Así WhatsApp, Facebook,
// LinkedIn y los rastreadores que no ejecutan JavaScript ven la metadata correcta.
// También escribe dist/sitemap.xml con todas las rutas públicas.
//
// Los datos de viviendas salen de src/utils/Casas.js, así que no hay que mantener
// la lista de páginas a mano.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { casas } from "../src/utils/Casas.js";
import { nombreLegible } from "../src/utils/casasHelpers.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://aressteelframe.com";
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`;
const TODAY = new Date().toISOString().slice(0, 10);

const absolute = (src) => (src.startsWith("http") ? src : `${SITE}${src}`);

const staticRoutes = [
  {
    path: "/",
    title: "Ares Steel Frame | Steel Framing en Tandil y Argentina",
    description:
      "Construcción en steel framing: viviendas, ampliaciones, drywall y llave en mano. Obras en Tandil y en todo el país. Pedí tu presupuesto.",
    image: DEFAULT_IMAGE,
    priority: "1.0",
  },
  {
    path: "/viviendas",
    title: "Modelos de viviendas en Steel Framing | Ares Steel Frame",
    description:
      "Modelos de viviendas en steel framing listos para adaptar a tu terreno y a tu presupuesto.",
    image: DEFAULT_IMAGE,
    priority: "0.9",
  },
  {
    path: "/proyectos",
    title: "Proyectos en Steel Framing | Ares Steel Frame",
    description:
      "Fotos y videos de obras en steel framing realizadas por Ares Steel Frame, en Tandil y otras ciudades.",
    image: DEFAULT_IMAGE,
    priority: "0.9",
  },
  {
    path: "/contactanos",
    title: "Contacto | Ares Steel Frame",
    description:
      "Contactanos para más información o para pedir presupuesto de tu construcción en Steel Framing.",
    image: DEFAULT_IMAGE,
    priority: "0.8",
  },
  {
    path: "/trabajaconnos",
    title: "Trabaja con nosotros | Ares Steel Frame",
    description: "Sumate al equipo de Ares Steel Frame y trabajá en obras de construcción en Steel Framing.",
    image: DEFAULT_IMAGE,
    priority: "0.6",
  },
];

const viviendaRoutes = casas.map((casa) => ({
  path: `/viviendas/${casa.id}`,
  title: `${nombreLegible(casa.nombre)} | Steel Framing - Ares Steel Frame`,
  description: casa.descripcion,
  image: absolute(casa.imagen),
  priority: "0.7",
}));

const routes = [...staticRoutes, ...viviendaRoutes];

const escape = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Quita las metas de página que trae el HTML base, para reemplazarlas por las de cada ruta.
const stripPageMeta = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\s+name="description"[^>]*>/gi, "")
    .replace(/<meta\s+(?:property|name)="(?:og:|twitter:)[^"]*"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "");

const headFor = ({ title, description, path, image }) => {
  const url = `${SITE}${path}`;
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ares Steel Frame" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
  ].join("\n    ");
};

const template = await readFile(join(DIST, "index.html"), "utf8");
const base = stripPageMeta(template);

for (const route of routes) {
  const html = base.replace("</head>", `    ${headFor(route)}\n  </head>`);
  const folder = route.path === "/" ? DIST : join(DIST, route.path);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, "index.html"), html, "utf8");
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (route) =>
      `  <url>\n    <loc>${SITE}${route.path === "/" ? "/" : route.path}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>${route.priority}</priority>\n  </url>`
  ),
  "</urlset>",
  "",
].join("\n");
await writeFile(join(DIST, "sitemap.xml"), sitemap, "utf8");

console.log(`Metadata generada para ${routes.length} rutas y sitemap.xml`);
