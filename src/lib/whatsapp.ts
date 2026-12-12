import { site } from "@/config/site";

// Builds a WhatsApp link that opens a chat with your number,
// optionally with a message already typed in.
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
