import emailjs from "@emailjs/browser";

export const SendEmail = async (formData) => {
  const emailData = {
    to_name: "Ares Steel Frame",
    nombreCompleto: formData.get("nombreCompleto"),
    email: formData.get("email"),
    telefono: formData.get("telefono"),
    estadoProyecto: formData.get("estadoProyecto"),
    proyecto: formData.get("nombreProyecto"),
    ubicacion: formData.get("ubicacion"),
    tipoConstruccion: formData.get("tipoConstruccion"),
    tiempo: formData.get("tiempo"),
    descripcion: formData.get("descripcion"),
    area: formData.get("area"),
    contactoPreferido: formData.getAll("contactoPreferido").join(", "),
    consentimiento: formData.get("consentimiento"),
    message: `<ul>${formData.get("archivoURL")}</ul>`,
  };

  // Enviamos solo los datos sin archivos adjuntos
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      emailData,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    return "Correo enviado con éxito!"; // Ahora devuelve un mensaje
  } catch (error) {
    console.error("Error al enviar:", error);
    return "Error al enviar el correo. Intenta de nuevo.";
  }
};

// Formulario corto de la home (lead rápido). Reutiliza la misma plantilla
// EmailJS que el formulario largo de /contactanos, completando "No
// especificado" en los campos que ese form corto no pide.
export const sendEmailContactoCorto = async ({ nombre, telefono, tipoProyecto, metros }) => {
  const emailData = {
    to_name: "Ares Steel Frame",
    nombreCompleto: nombre,
    email: "No especificado",
    telefono,
    estadoProyecto: "No especificado",
    proyecto: tipoProyecto,
    ubicacion: "No especificado",
    tipoConstruccion: tipoProyecto,
    tiempo: "No especificado",
    descripcion: "No especificado",
    area: metros,
    contactoPreferido: "No especificado",
    consentimiento: true,
    message: "<ul></ul>",
  };

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      emailData,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    return "¡Gracias! Te vamos a contactar a la brevedad.";
  } catch (error) {
    console.error("Error al enviar:", error);
    return "Hubo un error al enviar. Intentá de nuevo.";
  }
};

export const sendEmailTrabajo = async (formData) => {
  const emailData = {
    to_name: "Ares Steel Frame",
    nombreCompleto: formData.get("nombreCompleto"),
    email: formData.get("email"),
    telefono: formData.get("telefono"),
    ubicacion: formData.get("ubicacion"),
    puesto: formData.getAll("puesto").join(", "),
    experiencia: formData.get("experiencia"),
    trabajoAnterior: formData.get("trabajoAnterior"),
    experienciaLaboral: formData.get("experienciaLaboral"),
    disponibilidad: formData.get("disponibilidad"),
    viajar: formData.get("viajar"),
    disponibilidadInmediata: formData.get("disponibilidadInmediata"),
    certificaciones: formData.get("certificaciones"),
    consentimiento: formData.get("consentimiento"),
    message: `<ul>${formData.get("archivoURL")}</ul>`,
  };

  // Enviamos solo los datos sin archivos adjuntos
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_TRABAJO_ID,
      emailData,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    return "Correo enviado con éxito!"; // Ahora devuelve un mensaje
  } catch (error) {
    console.error("Error al enviar:", error);
    return "Error al enviar el correo. Intenta de nuevo.";
  }
};
