import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  label: string;
  shortText: string;
}

export function FloatingWhatsApp({ label, shortText }: FloatingWhatsAppProps) {
  return (
    <a
      href="https://wa.me/201201265888"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-4 end-4 z-40 inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] text-white shadow-lg border border-white/20 transition-transform duration-200 hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">{shortText}</span>
    </a>
  );
}
