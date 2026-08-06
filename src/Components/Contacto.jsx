import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { BadgeCheck, FileCheck, HardHat, ShieldCheck } from "lucide-react";
import Container from "./ui/Container";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import Mapa from "./Mapa";
import { schemaContactoCorto } from "../utils/validationSchema";
import { sendEmailContactoCorto } from "../utils/SendEmail";

// TODO: confirmar con el cliente los datos reales (número de matrícula,
// aseguradora, etc.) — por ahora son las señales de confianza pedidas,
// sin el dato específico detrás de cada una.
const SENALES_CONFIANZA = [
  { Icon: BadgeCheck, label: "Matrícula profesional habilitante" },
  { Icon: ShieldCheck, label: "Seguro de obra vigente" },
  { Icon: HardHat, label: "ART para todo el equipo de trabajo" },
  { Icon: FileCheck, label: "Garantía escrita sobre la obra" },
];

const inputClass =
  "w-full rounded-sm border border-border bg-surface px-4 py-2.5 text-ink outline-none transition-colors focus:border-accent";

const Contacto = () => {
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schemaContactoCorto) });

  const onSubmit = async (data) => {
    setIsSending(true);
    setStatus(null);
    const message = await sendEmailContactoCorto(data);
    setStatus(message);
    setIsSending(false);
    reset();
  };

  return (
    <Section id="contacto" tone="surface-alt">
      <Container>
        <Reveal as="h2" className="mb-4 text-center">
          Hablemos de tu proyecto
        </Reveal>
        <Reveal as="p" delay={0.1} className="mx-auto mb-16 max-w-2xl text-center text-ink-muted">
          Contanos lo básico y te contactamos para avanzar con el presupuesto. Si ya tenés planos o
          más detalles, usá el formulario completo.
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal as="form" delay={0.15} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label htmlFor="nombre" className="mb-1 block text-sm font-medium">
                Nombre y apellido
              </label>
              <input id="nombre" className={inputClass} {...register("nombre")} />
              {errors.nombre && <p className="mt-1 text-sm text-accent">{errors.nombre.message}</p>}
            </div>

            <div>
              <label htmlFor="telefono" className="mb-1 block text-sm font-medium">
                Teléfono
              </label>
              <input id="telefono" className={inputClass} {...register("telefono")} />
              {errors.telefono && <p className="mt-1 text-sm text-accent">{errors.telefono.message}</p>}
            </div>

            <div>
              <label htmlFor="tipoProyecto" className="mb-1 block text-sm font-medium">
                Tipo de proyecto
              </label>
              <input
                id="tipoProyecto"
                placeholder="Ej: vivienda unifamiliar, ampliación..."
                className={inputClass}
                {...register("tipoProyecto")}
              />
              {errors.tipoProyecto && (
                <p className="mt-1 text-sm text-accent">{errors.tipoProyecto.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="metros" className="mb-1 block text-sm font-medium">
                m² aproximados
              </label>
              <input id="metros" type="number" className={inputClass} {...register("metros")} />
              {errors.metros && <p className="mt-1 text-sm text-accent">{errors.metros.message}</p>}
            </div>

            <Button type="submit" variant="solid" disabled={isSending} className="mt-2">
              {isSending ? "Enviando..." : "Enviar consulta"}
            </Button>

            {status && (
              <p role="status" aria-live="polite" className="text-sm text-ink-muted">
                {status}
              </p>
            )}

            <p className="text-sm text-ink-muted">
              ¿Ya tenés planos o más detalles?{" "}
              <a
                href="/contactanos"
                className="text-accent underline underline-offset-4 hover:text-accent-dark"
              >
                Usá el formulario completo
              </a>
              .
            </p>
          </Reveal>

          <Reveal as="div" delay={0.2} className="flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-heading font-semibold">Email</p>
                <p className="text-ink-muted">ares.steelframe@gmail.com</p>
              </div>
              <div>
                <p className="font-heading font-semibold">Teléfono</p>
                <p className="text-ink-muted">+54 2494-496161</p>
              </div>
              <div>
                <p className="font-heading font-semibold">Dirección</p>
                <p className="text-ink-muted">Sáenz Peña 863, B7000 Tandil, Buenos Aires</p>
              </div>
              <div>
                <p className="font-heading font-semibold">Instagram</p>
                <a
                  href="https://www.instagram.com/ares.steelframe?igsh=ZG1mODRrNGdqeHNs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 hover:text-accent-dark"
                >
                  @ares.steelframe
                </a>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-3 text-sm text-ink-muted">
              {SENALES_CONFIANZA.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="overflow-hidden rounded-sm">
              <Mapa />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
};

export default Contacto;
