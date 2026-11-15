import React, { useState, useRef, useCallback } from 'react';
import { Maximize2 } from 'lucide-react';

/**
 * BeforeAfterSlider Component
 * Allows manual dragging/sliding to compare Before and After images side-by-side.
 * Sleek 16:9 aspect ratio so all 3 rows (9 images) fit comfortably in the viewport.
 */
const BeforeAfterSlider = ({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before construction',
  afterAlt = 'Completed project',
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  title = '',
  initialPosition = 50,
  onOpenLightbox,
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerDown = (e) => {
    // Prevent slider drag if clicking the expand button or interactive elements
    if (e.target.closest('button') || e.target.closest('input')) {
      return;
    }
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Fallback if pointer capture not supported
    }
    handleMove(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released
    }
  };

  // Dedicated touch event handlers for bulletproof mobile swipe support
  const handleTouchStart = (e) => {
    if (e.target.closest('button') || e.target.closest('input')) return;
    if (e.touches && e.touches[0]) {
      setIsDragging(true);
      handleMove(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className={`group relative rounded-2xl sm:rounded-[26px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/10 hover:border-black/20 bg-neutral-900 ${className}`}>
      {/* Slider Visual Container with 16:9 widescreen aspect ratio and touchAction: none */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{ touchAction: 'none' }}
        className="relative aspect-[16/9] w-full overflow-hidden select-none cursor-ew-resize bg-neutral-900 touch-none"
        role="region"
        aria-label={`Before and after comparison for ${title || 'project'}`}
      >
        {/* Layer 1: BEFORE Image (revealed on the left) */}
        <img
          src={beforeSrc}
          alt={beforeAlt}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
          loading="lazy"
        />

        {/* Layer 2: AFTER Image (revealed on the right) */}
        <div
          className="absolute inset-0 h-full w-full overflow-hidden pointer-events-none select-none"
          style={{
            clipPath: `inset(0 0 0 ${sliderPosition}%)`,
            WebkitClipPath: `inset(0 0 0 ${sliderPosition}%)`,
          }}
        >
          <img
            src={afterSrc}
            alt={afterAlt}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
            loading="lazy"
          />
        </div>

        {/* Subtle Ambient Vignettes for Contrast */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/35 via-black/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none" />

        {/* Fullscreen / Lightbox Trigger Button */}
        {onOpenLightbox && (
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
            }}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onOpenLightbox();
            }}
            className="absolute bottom-3 right-3 z-30 w-8 h-8 flex items-center justify-center rounded-full bg-black/55 hover:bg-black/85 text-white hover:scale-110 active:scale-95 backdrop-blur-md transition-all duration-200 shadow-lg cursor-pointer border border-white/20 opacity-80 group-hover:opacity-100"
            title="Expand to Fullscreen"
            aria-label="Expand to Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5 text-white pointer-events-none" />
          </button>
        )}

        {/* Vertical Divider Line with Glow */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_14px_rgba(0,0,0,0.65)] z-20 pointer-events-none transition-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Integrated Floating Capsule Handle: [ ‹ BEFORE | AFTER › ] */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 select-none pointer-events-none transition-transform duration-200 ${
              isDragging ? 'scale-105 shadow-2xl' : 'group-hover:scale-[1.03]'
            }`}
          >
            <div className="flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-white/95 text-[#141517] shadow-[0_6px_28px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.85)] backdrop-blur-md border border-white/80 whitespace-nowrap">
              {/* Left Chevron & BEFORE */}
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3 text-[#141517]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#141517]">
                  {beforeLabel}
                </span>
              </div>

              {/* Sleek Vertical Separator Line */}
              <span className="w-[1px] h-3 bg-black/25 mx-0.5" />

              {/* AFTER & Right Chevron */}
              <div className="flex items-center gap-1">
                <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#141517]">
                  {afterLabel}
                </span>
                <svg className="w-3 h-3 text-[#141517]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible Range Input for Keyboard Nav */}
        <input
          type="range"
          min="0"
          max="100"
          value={Math.round(sliderPosition)}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          aria-label={`Slide between ${beforeLabel} and ${afterLabel} for ${title}`}
          className="sr-only"
        />
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
