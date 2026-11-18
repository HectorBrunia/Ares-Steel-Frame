/* eslint-disable react/prop-types */
/**
 * Ancho máximo consistente para el contenido de cualquier sección.
 * @param {React.ElementType} [as]
 */
const Container = ({ as: Component = "div", className = "", children, ...props }) => (
  <Component className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
    {children}
  </Component>
);

export default Container;
