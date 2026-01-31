export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface LeadFormData {
  nombre: string;
  contacto: string;
  servicio: "web" | "automatizacion" | "chatbot" | "otro";
}

export type QuickReply = {
  label: string;
  message: string;
};

export const QUICK_REPLIES: QuickReply[] = [
  { label: "Quiero una web", message: "Quiero una web" },
  { label: "Automatizar mi negocio", message: "Quiero automatizar mi negocio" },
  { label: "Precios y planes", message: "¿Cuáles son vuestros precios y planes?" },
  { label: "Soporte", message: "Necesito soporte técnico" },
  { label: "Agendar llamada", message: "Quiero agendar una llamada con Marc Hurtado" },
];

export const CALENDLY_URL = "https://calendly.com/marchurtadooo/servicios-kairo-ai";
export const GOOGLE_CALENDAR_BOOKING_URL = "";
