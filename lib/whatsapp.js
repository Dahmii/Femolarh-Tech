import { BUSINESS, formatNaira } from "@/lib/data";

export function productInquiryLink(product) {
  const text = `Hi FemolarhTech, I'd like to ask about the ${product.name} (${formatNaira(product.price)}). Is it available?`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function generalInquiryLink() {
  const text = `Hi FemolarhTech, I have a question about your products.`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function cartOrderLink(items, customer) {
  const lines = items.map((i) => `• ${i.qty}x ${i.name} — ${formatNaira(i.price * i.qty)}`).join("\n");
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const custLine = customer?.name ? `\nName: ${customer.name}` : "";
  const text = `Hi FemolarhTech, I'd like to place an order:\n\n${lines}\n\nTotal: ${formatNaira(
    total
  )}${custLine}`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
