import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

/**
 * BeforeAfterSlider Component (Clean Toggle Switch Style)
 * Displays a full-screen, clean architectural photo by default (Completed).
 * Includes an Apple-inspired floating frosted glass [Before | After] pill switch
 * that smoothly crossfades between the construction phase and completed cottage.
 */
const BeforeAfterSlider = ({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before construction',
  afterAlt = 'Completed project',
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  title = '',
  onOpenLightbox,
  className = '',
}) => {
  const [activeView, setActiveView] = useState('after');

  const toggleView = (view, e) => {
    e?.stopPropagation();
    setActiveView(view);
  };

  return (
    <div
      onClick={onOpenLightbox}
      className={`group relative rounded-2xl sm:rounded-[26px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/8 hover:border-black/20 bg-neutral-900 aspect-[16/9] w-full select-none cursor-pointer ${className}`}
      role="region"
      aria-label={`Project comparison: ${title || 'MakeMyCottage project'}`}
    >
      {/* Background Photos with Silky-Smooth Crossfade */}
      <div className="absolute inset-0 w-full h-full">
        {/* Layer 1: AFTER Image (Completed Cottage - Default) */}
        <motion.img
          src={afterSrc}
          alt={afterAlt}
          initial={false}
          animate={{
            opacity: activeView === 'after' ? 1 : 0,
            scale: activeView === 'after' ? 1 : 1.02,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
        />

        {/* Layer 2: BEFORE Image (Under Construction Phase) */}
        <motion.img
          src={beforeSrc}
          alt={beforeAlt}
          initial={false}
          animate={{
            opacity: activeView === 'before' ? 1 : 0,
            scale: activeView === 'before' ? 1 : 1.02,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
        />
      </div>

      {/* Cinematic Vignette Gradients for Legibility */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/60 via-black/15 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none z-10" />

      {/* Floating Segmented Toggle Switch (Top-Left) */}
      <div
        className="absolute top-3 left-3 z-30 flex items-center p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={(e) => toggleView('before', e)}
          className={`relative px-3 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer ${
            activeView === 'before' ? 'text-[#141517]' : 'text-white/70 hover:text-white'
          }`}
          aria-pressed={activeView === 'before'}
        >
          {activeView === 'before' && (
            <motion.div
              layoutId={`pill-bg-${title || beforeSrc}`}
              className="absolute inset-0 bg-white rounded-full shadow-md"
              transition={{ type: 'spring', bounce: 0.18, duration: 0.35 }}
            />
          )}
          <span className="relative z-10">Before</span>
        </button>

        <button
          type="button"
          onClick={(e) => toggleView('after', e)}
          className={`relative px-3 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer ${
            activeView === 'after' ? 'text-[#141517]' : 'text-white/70 hover:text-white'
          }`}
          aria-pressed={activeView === 'after'}
        >
          {activeView === 'after' && (
            <motion.div
              layoutId={`pill-bg-${title || beforeSrc}`}
              className="absolute inset-0 bg-white rounded-full shadow-md"
              transition={{ type: 'spring', bounce: 0.18, duration: 0.35 }}
            />
          )}
          <span className="relative z-10">After</span>
        </button>
      </div>

      {/* Phase Indicator Badge (Top-Right) */}
      <div className="absolute top-3 right-3 z-20 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase bg-black/55 text-white/95 backdrop-blur-md shadow-lg border border-white/20">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              activeView === 'after' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          {activeView === 'after' ? afterLabel : beforeLabel}
        </span>
      </div>

      {/* Project Title (Bottom-Left) */}
      {title && (
        <div className="absolute bottom-3 left-3 sm:bottom-3.5 sm:left-4 z-20 pointer-events-none max-w-[75%]">
          <p className="text-xs sm:text-sm font-medium text-white font-sans tracking-wide truncate drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {title}
          </p>
        </div>
      )}

      {/* Fullscreen Lightbox Button (Bottom-Right) */}
      {onOpenLightbox && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenLightbox();
          }}
          className="absolute bottom-3 right-3 z-30 w-8 h-8 rounded-full bg-black/55 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all duration-200 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 opacity-85 group-hover:opacity-100 cursor-pointer"
          title="Open Fullscreen Lightbox"
          aria-label="Open Fullscreen Lightbox"
        >
          <Maximize2 className="w-3.5 h-3.5 pointer-events-none" />
        </button>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
