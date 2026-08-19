"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePaystackPayment } from "react-paystack";
import { useCart } from "@/components/CartProvider";
import { formatNaira, BUSINESS } from "@/lib/data";

const DELIVERY_FEE = 3500;
const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || "";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart, hydrated } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", city: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const grandTotal = total + (items.length ? DELIVERY_FEE : 0);

  const paystackConfig = {
    reference: `DBY-${Date.now()}`,
    email: form.email || "guest@doobrystore.com",
    amount: Math.round(grandTotal * 100),
    publicKey: PAYSTACK_PUBLIC_KEY,
    currency: "NGN"
  };
  const initializePayment = usePaystackPayment(paystackConfig);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    if (!form.address.trim()) errs.address = "Delivery address is required";
    if (!form.city.trim()) errs.city = "City is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function createOrder(paymentMethod) {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer: form,
        items: items.map((i) => ({ id: i.id, qty: i.qty })),
        paymentMethod
      })
    });

    // API routes can return an empty body when the server fails before Next.js
    // can serialize its normal JSON error response. Avoid masking that problem
    // with the unhelpful "Unexpected end of JSON input" browser error.
    const responseText = await res.text();
    let data = {};
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error("The order service returned an invalid response. Please try again or contact the store on WhatsApp.");
    }

    if (!responseText) {
      throw new Error("The order service did not return a response. Please try again or contact the store on WhatsApp.");
    }
    if (!res.ok) throw new Error(data.error || "Could not create order");
    if (!data.order) throw new Error("The order service did not return an order confirmation.");
    return data.order;
  }

  async function handlePaystack() {
    if (!validate()) return;
    setServerError("");
    setSubmitting(true);
    try {
      const order = await createOrder("paystack");

      if (!PAYSTACK_PUBLIC_KEY) {
        // No live payment key configured — fall back gracefully.
        setServerError(
          "Card payment isn't configured yet on this deployment (missing Paystack public key). Please use 'Order via WhatsApp' below, or the store owner can add NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY to enable it."
        );
        setSubmitting(false);
        return;
      }

      initializePayment({
        onSuccess: async (ref) => {
          try {
            await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId: order.id, reference: ref.reference })
            });
          } finally {
            clearCart();
            router.push(`/order/${order.id}`);
          }
        },
        onClose: () => setSubmitting(false)
      });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  async function handleWhatsAppOrder() {
    if (!validate()) return;
    setServerError("");

    // WhatsApp ordering should work even if the optional order API or its
    // server-side storage is unavailable.
    const lines = items.map((item) => `- ${item.qty}x ${item.name} - ${formatNaira(item.price * item.qty)}`).join("\n");
    const text = `Hi ${BUSINESS.name}, I'd like to place an order:\n\n${lines}\n\nDelivery: ${formatNaira(
      DELIVERY_FEE
    )}\nTotal: ${formatNaira(grandTotal)}\n\nCustomer details\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "Not provided"}\nAddress: ${form.address}, ${form.city}`;

    window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    clearCart();
    router.push("/shop");
    return;

    /* Legacy API-backed WhatsApp flow, retained here temporarily for removal.
    setSubmitting(true);
    try {
      const order = await createOrder("whatsapp");
      const lines = order.items.map((i) => `• ${i.qty}x ${i.name} — ${formatNaira(i.subtotal)}`).join("\n");
      const text = `Hi FemolarhTech, I'd like to complete an order:\n\n${lines}\n\nDelivery: ${formatNaira(
        DELIVERY_FEE
      )}\nTotal: ${formatNaira(order.total + DELIVERY_FEE)}\n\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}, ${form.city}\n\nOrder ref: ${order.id}`;
      window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
      clearCart();
      router.push(`/order/${order.id}`);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
    */
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="display text-xl font-semibold mb-2">Nothing to check out</h1>
        <p className="text-sm text-mist-400 mb-6">Your cart is empty right now.</p>
        <Link href="/shop" className="inline-flex h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold items-center tap-scale">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-16">
      <h1 className="display text-2xl font-semibold mb-6">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-8">
        <form className="md:col-span-3 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <h2 className="text-sm font-semibold text-mist-200 uppercase tracking-wide">Delivery Details</h2>

          <Field label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Jane Doe" />
          <Field label="Phone number" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="080 000 0000" type="tel" />
          <Field label="Email (optional)" name="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" type="email" />
          <Field label="Delivery address" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="Street, area" />
          <Field label="City / State" name="city" value={form.city} onChange={handleChange} error={errors.city} placeholder="Lagos" />

          {serverError && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{serverError}</p>
          )}

          <button
            type="button"
            onClick={handlePaystack}
            disabled={submitting}
            className="mt-2 w-full h-12 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold transition-colors tap-scale disabled:opacity-50"
          >
            {submitting ? "Processing…" : `Pay ${formatNaira(grandTotal)} with Card / Transfer`}
          </button>

          <div className="flex items-center gap-3 my-1">
            <span className="flex-1 h-px bg-ink-700" />
            <span className="text-xs text-mist-500">or</span>
            <span className="flex-1 h-px bg-ink-700" />
          </div>

          <button
            type="button"
            onClick={handleWhatsAppOrder}
            disabled={submitting}
            className="w-full h-12 rounded-full bg-[#25D366] text-ink-950 text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 transition-all tap-scale disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Confirm order via WhatsApp
          </button>
          <p className="text-xs text-mist-500 text-center">
            Prefer to pay on delivery or discuss first? Send your order to us on WhatsApp instead.
          </p>
        </form>

        <div className="md:col-span-2">
          <div className="bg-ink-850 border border-ink-700 rounded-xl2 p-4 sticky top-20">
            <h2 className="text-sm font-semibold text-mist-200 uppercase tracking-wide mb-3">Order Summary</h2>
            <div className="flex flex-col gap-2 mb-3 max-h-64 overflow-y-auto pr-1">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between text-sm">
                  <span className="text-mist-300 truncate pr-2">{i.qty}x {i.name}</span>
                  <span className="mono shrink-0">{formatNaira(i.price * i.qty)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-ink-700 pt-3 flex flex-col gap-1.5">
              <div className="flex justify-between text-sm text-mist-300">
                <span>Subtotal</span>
                <span className="mono">{formatNaira(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-mist-300">
                <span>Delivery</span>
                <span className="mono">{formatNaira(DELIVERY_FEE)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold mt-1">
                <span>Total</span>
                <span className="mono">{formatNaira(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, error, placeholder, type = "text" }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs text-mist-300">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`h-11 rounded-lg bg-ink-850 border px-3 text-sm outline-none focus:border-volt-500 ${
          error ? "border-red-500/60" : "border-ink-700"
        }`}
      />
      {error && <span className="text-[11px] text-red-400">{error}</span>}
    </label>
  );
}
