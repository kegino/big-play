export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=bigplay";

export const WHATSAPP_PHONE = "5511933821957";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=bigplay";

export function whatsappUrl(keyword: string = "Big Play"): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

export function formatPhone(phone: string): string {
  if (phone.length === 13 && phone.startsWith("55")) {
    const ddd = phone.slice(2, 4);
    const part1 = phone.slice(4, 9);
    const part2 = phone.slice(9);
    return `+55 (${ddd}) ${part1}-${part2}`;
  }
  return phone;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_PHONE}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function whatsappLink(suffix?: string): string {
  const base = "Olá, gostaria de falar sobre o Big Play";
  const text = suffix ? `${base} ${suffix}` : base;
  return buildWhatsAppUrl(text);
}

export const WA = {
  home: whatsappLink(),
  assinar: CHECKOUT_URL,
  teste: whatsappLink("- teste grátis"),
  suporte: whatsappLink("- suporte"),
  planos: whatsappLink("- planos"),
  mensal: CHECKOUT_URL,
  trimestral: CHECKOUT_URL,
  semestral: CHECKOUT_URL,
  anual: CHECKOUT_URL,
  dispositivos: whatsappLink("- dispositivos"),
  contato: whatsappLink("- contato"),
  faq: whatsappLink("- dúvidas"),
  blog: whatsappLink("- blog"),
};
