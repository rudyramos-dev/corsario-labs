"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: los bots lo llenan, los humanos no lo ven.
  if (formData.get("puerto")) {
    return { status: "success", message: "¡Mensaje recibido! Te contactaremos pronto." };
  }

  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const mensaje = String(formData.get("mensaje") ?? "").trim();

  if (nombre.length < 2) {
    return { status: "error", message: "Cuéntanos tu nombre para saber a quién respondemos." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Ese correo no parece válido. Revísalo e intenta de nuevo." };
  }
  if (mensaje.length < 10) {
    return { status: "error", message: "Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres)." };
  }

  // TODO: integrar con el proveedor de correo o CRM (Resend, SES, HubSpot...).
  console.log("[contacto] nuevo mensaje", {
    nombre,
    email,
    empresa: formData.get("empresa"),
    tipo: formData.get("tipo"),
    mensaje,
  });

  return {
    status: "success",
    message: "¡Mensaje a bordo! Te respondemos en menos de 24 horas hábiles.",
  };
}
