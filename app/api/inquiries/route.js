import { NextResponse } from "next/server";
import { createInquiry, listInquiries } from "@/lib/db";
import { BUSINESS } from "@/lib/data";

// POST /api/inquiries
// body: { name, phone, message, productId? }
// Records the inquiry and returns a ready-made WhatsApp deep link so the
// frontend can hand the customer straight into a chat with the store.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { name, phone, message, productId, productName } = body || {};

  if (!message || !message.trim()) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const inquiry = createInquiry({ name: name || "Website visitor", phone: phone || null, message, productId: productId || null });

  const waText = encodeURIComponent(
    `Hi FemolarhTech, ${name ? `my name is ${name}. ` : ""}${
      productName ? `I'm interested in: ${productName}. ` : ""
    }${message}`
  );
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${waText}`;

  return NextResponse.json({ inquiry, whatsappUrl }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ inquiries: listInquiries() });
}
