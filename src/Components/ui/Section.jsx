/* eslint-disable react/prop-types */
const TONE_CLASSES = {
  surface: "bg-surface text-ink",
  "surface-alt": "bg-surface-alt text-ink",
  steel: "bg-steel text-white",
};

const SPACING_CLASSES = {
  default: "py-20 md:py-28",
  compact: "py-12 md:py-16",
};

/**
 * Wrapper de sección con padding vertical y fondo consistentes en todo el
 * sitio. Centraliza el `id` usado para anchors (nav/footer) en un solo
 * lugar por sección.
 *
 * @param {"surface"|"surface-alt"|"steel"} [tone]
 * @param {"default"|"compact"} [spacing]
 */
const Section = ({
  id,
  tone = "surface",
  spacing = "default",
  as: Component = "section",
  className = "",
  children,
  ...props
}) => (
  <Component
    id={id}
    className={`${TONE_CLASSES[tone] ?? TONE_CLASSES.surface} ${SPACING_CLASSES[spacing] ?? SPACING_CLASSES.default} ${className}`}
    {...props}
  >
    {children}
  </Component>
);

export default Section;
