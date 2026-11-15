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
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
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

  // Label visibility logic:
  const showBeforeBadge = sliderPosition >= 22;
  const showAfterBadge = sliderPosition <= 78;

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

        {/* Subtle Edge Gradients for badge contrast */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/40 via-black/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Before Badge (Left) - hides when slider moves to the left */}
        <div
          className={`absolute top-3 left-3 pointer-events-none z-10 transition-all duration-300 ${
            showBeforeBadge ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase bg-black/60 text-white/95 backdrop-blur-md shadow-lg border border-white/20">
            {beforeLabel}
          </span>
        </div>

        {/* After Badge (Right) - hides when slider moves to the right */}
        <div
          className={`absolute top-3 right-3 pointer-events-none z-10 transition-all duration-300 ${
            showAfterBadge ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase bg-black/60 text-white/95 backdrop-blur-md shadow-lg border border-white/20">
            {afterLabel}
          </span>
        </div>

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

        {/* Drag Hint overlay on hover */}
        <div className="absolute bottom-3 left-3 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] tracking-wider uppercase font-medium bg-black/55 text-white/90 backdrop-blur-md border border-white/20 shadow-md">
            <span>‹</span> Drag to Compare <span>›</span>
          </span>
        </div>

        {/* Vertical Divider Line with Glow */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] z-20 pointer-events-none transition-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Centered Circular Handle Knob */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#141517] shadow-[0_4px_24px_rgba(0,0,0,0.35)] border border-white/80 flex items-center justify-center transition-all duration-200 ${
              isDragging
                ? 'scale-110 shadow-2xl ring-4 ring-white/35'
                : 'group-hover:scale-105 group-hover:shadow-xl'
            }`}
          >
            <div className="flex items-center justify-center gap-0.5 text-neutral-800">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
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
