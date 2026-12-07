import { MoveHorizontal } from 'lucide-react';
import { useRef, useState } from 'react';
import { SiteContent } from '../data/content';
import { clampSliderPosition } from '../utils/quote';

interface OurWorkSectionProps {
  ourWork: SiteContent['ourWork'];
}

export function OurWorkSection({ ourWork }: OurWorkSectionProps) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const project = ourWork.projects[activeProjectIndex] ?? ourWork.projects[0];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(clampSliderPosition(ratio));
  };

  const handleProjectSelect = (idx: number) => {
    setActiveProjectIndex(idx);
    setSliderPos(52);
    setBeforeError(false);
    setAfterError(false);
  };

  return (
    <section id="our-work" className="scroll-mt-20 py-16 lg:py-24 bg-[var(--brand-base)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Project Switcher */}
        <div className="flex flex-col gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {ourWork.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
              {ourWork.title}
            </h2>
            <p className="text-base text-[var(--brand-muted)]">{ourWork.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={ourWork.eyebrow}
            className="flex flex-wrap items-center gap-3"
          >
            {ourWork.projects.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeProjectIndex}
                onClick={() => handleProjectSelect(idx)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === activeProjectIndex
                    ? 'bg-[var(--brand-secondary)] text-white border-[var(--brand-secondary)] shadow-xs'
                    : 'bg-white text-[var(--brand-ink)] border-[var(--brand-border)] hover:bg-[var(--brand-tint)]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Before / After Showcase Card */}
        <div className="bg-white rounded-2xl border border-[var(--brand-border)] p-4 sm:p-6 shadow-[var(--shadow-soft)]">
          {/* Comparison Canvas (forced LTR internally so Left=Before and Right=After align with drag & slider) */}
          <div
            ref={containerRef}
            dir="ltr"
            data-testid="before-after-stage"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1 || e.pointerType === 'touch') {
                updateFromClientX(e.clientX);
              }
            }}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[540px] rounded-xl overflow-hidden select-none touch-none bg-[var(--brand-tint)] border border-[var(--brand-border)] cursor-ew-resize"
          >
            {/* After Layer (Full width underlying) */}
            {!afterError ? (
              <img
                src={project.afterImg}
                alt={project.afterAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setAfterError(true)}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <div className="absolute inset-0 bg-[#EFF5FB] flex items-center justify-center text-sm text-[var(--brand-secondary)]">
                {project.afterLabel}
              </div>
            )}

            {/* Before Layer (Clipped by sliderPos) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              {!beforeError ? (
                <img
                  src={project.beforeImg}
                  alt={project.beforeAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setBeforeError(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-[#DCEAF7] flex items-center justify-center text-sm text-[var(--brand-secondary)]">
                  {project.beforeLabel}
                </div>
              )}
            </div>

            {/* Top Left / Right Contrast Labels */}
            <span className="pointer-events-none absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#16203B]/80 text-white text-xs font-semibold backdrop-blur-xs">
              {project.beforeLabel}
            </span>
            <span className="pointer-events-none absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-[#1C7CC0]/90 text-white text-xs font-semibold backdrop-blur-xs">
              {project.afterLabel}
            </span>

            {/* Divider Line & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(22,32,59,0.5)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[var(--brand-secondary)] border border-[var(--brand-border)] shadow-lg flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>

            {/* Accessible Range Control */}
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(clampSliderPosition(Number(e.target.value)))}
              aria-label={ourWork.sliderInstruction}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
          </div>

          {/* Caption & Metadata Strip */}
          <div className="pt-5 px-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--brand-primary-dark)] mb-1.5">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--brand-deep)] mb-2">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed">
                {project.caption}
              </p>
            </div>

            <div className="text-xs font-medium text-[var(--brand-muted)] shrink-0">
              {ourWork.sliderInstruction} ({sliderPos}%)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
