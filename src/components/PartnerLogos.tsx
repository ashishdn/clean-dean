function PartnerLogoTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex items-center gap-5 pe-5 shrink-0"
    >
      {/* TCL */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 110 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="TCL">
          <rect
            x="2"
            y="4"
            width="106"
            height="28"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text
            x="55"
            y="24"
            textAnchor="middle"
            fill="currentColor"
            fontSize="17"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="2"
          >
            TCL
          </text>
        </svg>
      </div>

      {/* Kashier */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 140 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="Kashier">
          <rect x="4" y="8" width="20" height="20" rx="5" fill="#1C7CC0" />
          <path
            d="M10 13v10M10 18l7-5M10 18l7 5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="32"
            y="24"
            fill="currentColor"
            fontSize="17"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Kashier
          </text>
        </svg>
      </div>

      {/* Mafra */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 130 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="Mafra">
          <text
            x="65"
            y="24"
            textAnchor="middle"
            fill="currentColor"
            fontSize="18"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="sans-serif"
            letterSpacing="1.5"
          >
            MA-FRA
          </text>
          <line x1="22" y1="29" x2="108" y2="29" stroke="#1C7CC0" strokeWidth="2.2" />
        </svg>
      </div>

      {/* Diversey */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 145 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="Diversey">
          <circle cx="14" cy="18" r="8" fill="none" stroke="#1C7CC0" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="4" fill="currentColor" />
          <text
            x="30"
            y="24"
            fill="currentColor"
            fontSize="17"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Diversey
          </text>
        </svg>
      </div>

      {/* EG Bank */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 135 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="EG Bank">
          <polygon points="14,7 24,18 14,29 4,18" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <polygon points="14,12 19,18 14,24 9,18" fill="#1C7CC0" />
          <text
            x="32"
            y="24"
            fill="currentColor"
            fontSize="16"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="0.5"
          >
            EGBANK
          </text>
        </svg>
      </div>

      {/* Kärcher */}
      <div className="flex items-center justify-center h-14 px-7 rounded-xl border border-[var(--brand-border)]/80 bg-[var(--brand-base)] shadow-[0_6px_18px_-12px_rgba(22,32,59,0.2)] hover:border-[var(--brand-primary)]/50 transition-colors">
        <svg viewBox="0 0 145 36" className="h-7 w-auto text-[#2F4172]" role="img" aria-label="Kärcher">
          <rect x="6" y="26" width="133" height="3.5" rx="1.5" fill="#D9A036" />
          <text
            x="72"
            y="22"
            textAnchor="middle"
            fill="currentColor"
            fontSize="17"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="1.2"
          >
            KÄRCHER
          </text>
        </svg>
      </div>
    </div>
  );
}

export function PartnerLogos() {
  return (
    <div
      dir="ltr"
      className="partner-marquee-wrapper relative overflow-hidden py-1"
      aria-label="Partner and client logos"
    >
      {/* Left & Right Soft Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-white via-white/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-white via-white/80 to-transparent"
      />

      <div className="partner-marquee-track">
        <PartnerLogoTrack />
        <PartnerLogoTrack duplicate />
      </div>
    </div>
  );
}
