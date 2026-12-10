// Swap the placeholder digits with your real WhatsApp number (country code + number, no '+' or spaces)
export const SERVICE_WHATSAPP_NUMBER = "918957043967";
export const SERVICE_EMAIL = "sagaryadav1062@gmail.com";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SERVICE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMailtoUrl(subject: string, body: string): string {
  return `mailto:${SERVICE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
