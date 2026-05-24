// WhatsApp business number — update this to your actual WhatsApp number (country code + number, no +)
export const WHATSAPP_NUMBER = "919309447210";

export function buildWhatsAppUrl(productName: string, productDesc: string): string {
  const message = `Hi Techorative! 👋\n\nI'm interested in your *${productName}*.\n\n${productDesc}\n\nCould you please share more details about pricing and availability? Thank you!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
