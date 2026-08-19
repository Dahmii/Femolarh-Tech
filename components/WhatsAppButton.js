import { generalInquiryLink } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={generalInquiryLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 pl-4 pr-5 h-12 rounded-full bg-[#25D366] text-ink-950 font-semibold text-sm shadow-lg hover:brightness-105 tap-scale"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Chat on WhatsApp
    </a>
  );
}
