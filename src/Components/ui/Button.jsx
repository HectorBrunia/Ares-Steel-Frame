/* eslint-disable react/prop-types */
import { forwardRef } from "react";

const VARIANT_CLASSES = {
  solid: "bg-accent text-ink hover:bg-accent-dark",
  outline: "border border-current bg-transparent hover:bg-current/10",
  ghost: "bg-transparent hover:bg-black/5",
};

const SIZE_CLASSES = {
  sm: "text-sm px-4 py-2",
  md: "text-[15px] px-[22px] py-[10px]",
};

/**
 * Botón de marca único del sitio. Soporta renderizarse como <button>, <a>
 * o cualquier componente de link (NavLink de react-router, Link de
 * react-scroll) vía la prop `as`, para cubrir submits de formulario,
 * navegación a rutas y anchors de scroll con el mismo look.
 *
 * @param {"solid"|"outline"|"ghost"} [variant]
 * @param {"sm"|"md"} [size]
 * @param {React.ElementType} [as]
 */
const Button = forwardRef(function Button(
  { as: Component = "button", variant = "solid", size = "md", className = "", children, ...props },
  ref
) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.solid;
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;

  return (
    <Component
      ref={ref}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-[4px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

export default Button;
