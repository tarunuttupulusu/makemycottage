import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollTimeline.css';

gsap.registerPlugin(ScrollTrigger);

const VALUES_DATA = [
  {
    num: '01',
    category: 'Groundwork & Plinth',
    stage: 'Stage 01 — Site Foundation',
    title: 'Engineered Foundation & Plinth',
    desc: 'Every cottage begins with thorough site contour mapping and ground preparation. We cast reinforced RCC plinths or elevated stone piers with integrated anti-termite barriers, ensuring a solid, moisture-sealed base tailored to the natural terrain.',
    specs: ['Site Contour Mapping', 'Anti-Termite Protection', 'RCC / Stone Pier Plinth'],
    image: '/images/wooden-homes-showcase.jpg',
    alt: 'MakeMyCottage Stage 01 - Engineered Foundation and Plinth Construction',
  },
  {
    num: '02',
    category: 'Timber Framework',
    stage: 'Stage 02 — Structural Skeleton',
    title: 'Precision Timber Post & Beam Skeleton',
    desc: 'Our engineers erect the structural post-and-beam framework using seasoned, treated structural timber. Beams and columns are precision-notched for an interlocking fit, delivering high load-bearing capacity and natural structural resilience.',
    specs: ['Seasoned Structural Timber', 'Interlocking Notched Joints', 'Precision Frame Assembly'],
    image: '/images/cottage-homes-showcase.jpg',
    alt: 'MakeMyCottage Stage 02 - Precision Timber Framework Assembly',
  },
  {
    num: '03',
    category: 'Enclosure & Decking',
    stage: 'Stage 03 — Walls & Decking',
    title: 'Interlocking Wall Panels & Verandahs',
    desc: 'Precision tongue-and-groove timber wall profiles assemble cleanly on-site without messy wet masonry. Breathable weather barriers and expansive outdoor verandahs are integrated to blend indoor comfort with open-air scenic living.',
    specs: ['Tongue-and-Groove Joinery', 'Vapor & Weather Barrier', 'Panoramic Timber Decks'],
    image: '/images/resort-cottages-showcase.jpg',
    alt: 'MakeMyCottage Stage 03 - Solid Timber Wall Enclosure and Verandah Deck',
  },
  {
    num: '04',
    category: 'Roof Architecture',
    stage: 'Stage 04 — Weatherproof Roof',
    title: 'Engineered Truss Roof & Shingles',
    desc: 'High-pitch structural timber roof trusses are secured and lined with waterproof roofing underlayment. Finished with architectural weather-resistant shingles, the roof system is built to handle heavy monsoon downpours and intense sun.',
    specs: ['Structural Timber Trusses', 'Waterproof Underlayment', 'Architectural Shingles'],
    image: '/images/farm-houses-showcase.jpg',
    alt: 'MakeMyCottage Stage 04 - Weatherproof Timber Truss Roof and Shingle Installation',
  },
  {
    num: '05',
    category: 'Interiors & MEP',
    stage: 'Stage 05 — Fitouts & Insulation',
    title: 'Thermal Insulation & Concealed Utilities',
    desc: 'Dense thermal and acoustic insulation is fitted inside wall and ceiling cavities for year-round interior comfort. Fire-retardant electrical conduits, plumbing lines, and toughened double-glazed glass windows are seamlessly embedded.',
    specs: ['Thermal & Sound Insulation', 'Concealed MEP Conduits', 'Double-Glazed Energy Glass'],
    image: '/images/prefabricated-homes-showcase.jpg',
    alt: 'MakeMyCottage Stage 05 - Thermal Insulation and Concealed Utility Installation',
  },
  {
    num: '06',
    category: 'Turnkey Handover',
    stage: 'Stage 06 — Final Handover',
    title: 'Final Protective Polish & Key Handover',
    desc: 'Protective weather-resistant sealants and natural finishes are hand-applied to highlight the authentic timber grain. Following a thorough quality walkthrough, we hand over the keys to your ready-to-live wooden cottage.',
    specs: ['Protective Wood Finish', 'Thorough Quality Walkthrough', 'Ready-to-Live Turnkey Handover'],
    image: '/images/custom-structures-showcase.jpg',
    alt: 'MakeMyCottage Stage 06 - Completed Luxury Wooden Cottage Turnkey Handover',
  },
];

// Progressive Construction Evolution across the 6 Timeline Milestones
const STAGE_IMAGES = [
  '/cottage-stage-1.png', // 01: Basement Foundation Slab
  '/cottage-stage-2.png', // 02: Timber Post & Beam Skeleton
  '/cottage-stage-3.png', // 03: Walls, Siding & Verandah Deck
  '/cottage-stage-4.png', // 04: Roof Rafters & Window Framing
  '/cottage-stage-5.png', // 05: Completed Exterior Shell
  '/wooden-cottage.png',   // 06: Fully Finished Master Villa
];

const ScrollTimeline = () => {
  const containerRef = useRef(null);
  const spineRef = useRef(null);
  const progressLineRef = useRef(null);
  const lorrySpineRef = useRef(null);
  const lorryRef = useRef(null);
  const lorryInnerRef = useRef(null);
  const idleTimerRef = useRef(null);
  const dotRefs = useRef([]);
  const cardRefs = useRef([]);
  const dotProgressOffsets = useRef([]);
  const ctxRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const spine = spineRef.current;
    const progressLine = progressLineRef.current;
    const lorrySpine = lorrySpineRef.current;
    if (!container || !spine || !progressLine) return;

    let rafId = null;
    let currentProgress = 0;
    let targetProgress = 0;

    const updateMeasurements = () => {
      const dots = dotRefs.current.filter(Boolean);
      if (dots.length < 2 || !container || !spine) return null;

      const containerRect = container.getBoundingClientRect();
      const firstDotRect = dots[0].getBoundingClientRect();
      const lastDotRect = dots[dots.length - 1].getBoundingClientRect();

      const topOffset = firstDotRect.top - containerRect.top + firstDotRect.height / 2;
      const bottomOffset = lastDotRect.top - containerRect.top + lastDotRect.height / 2;
      const totalHeight = Math.max(0, bottomOffset - topOffset);

      if (totalHeight === 0) return null;

      spine.style.top = `${topOffset}px`;
      spine.style.height = `${totalHeight}px`;

      if (lorrySpine) {
        lorrySpine.style.top = `${topOffset}px`;
        lorrySpine.style.height = `${totalHeight}px`;
      }

      dotProgressOffsets.current = dots.map((dot) => {
        const dotRect = dot.getBoundingClientRect();
        const dotCenter = dotRect.top - containerRect.top + dotRect.height / 2;
        return Math.min(1, Math.max(0, (dotCenter - topOffset) / totalHeight));
      });

      return { totalHeight, dots, firstDot: dots[0], lastDot: dots[dots.length - 1] };
    };

    const tick = () => {
      const dots = dotRefs.current.filter(Boolean);
      if (dots.length >= 2) {
        const firstDot = dots[0];
        const lastDot = dots[dots.length - 1];
        const firstDotRect = firstDot.getBoundingClientRect();
        const lastDotRect = lastDot.getBoundingClientRect();

        // Target center reading line in the viewport (52% from top)
        const viewportCenter = window.innerHeight * 0.52;
        const dot1Y = firstDotRect.top + firstDotRect.height / 2;
        const dot6Y = lastDotRect.top + lastDotRect.height / 2;
        const totalDistance = dot6Y - dot1Y;

        if (totalDistance > 50) {
          // Direct real-time progress based on actual on-screen position of milestone nodes
          const rawProgress = (viewportCenter - dot1Y) / totalDistance;
          targetProgress = Math.min(1, Math.max(0, rawProgress));

          // Silky smooth damping interpolation
          const diff = targetProgress - currentProgress;
          currentProgress += diff * 0.16;
          if (Math.abs(diff) < 0.0003) currentProgress = targetProgress;

          // Apply percentage height directly to the orange line
          progressLine.style.height = `${(currentProgress * 100).toFixed(3)}%`;

          // Synchronize vehicle vertical position
          if (lorryRef.current) {
            lorryRef.current.style.top = `${(currentProgress * 100).toFixed(3)}%`;
          }

          // Synchronize wood delivery to milestone nodes
          const offsets = dotProgressOffsets.current;
          dots.forEach((dot, idx) => {
            if (!dot) return;
            const target = offsets[idx] ?? idx / (dots.length - 1);
            // Wood drops right as lorry pulls up to node
            const isReached = idx === 0 ? currentProgress >= 0.005 : currentProgress >= (target - 0.015);
            if (isReached) {
              dot.classList.add('is-active');
            } else {
              dot.classList.remove('is-active');
            }
          });

          // Dynamic vehicle driving states (bounce, tilt, headlights, smoke)
          const lorry = lorryRef.current;
          if (lorry) {
            const isMoving = Math.abs(diff) > 0.0003;
            if (isMoving) {
              lorry.classList.add('is-moving');
              lorry.classList.remove('is-idle');

              if (diff < -0.0003) {
                lorry.classList.add('is-reversing');
                lorry.classList.remove('is-forward');
              } else {
                lorry.classList.add('is-forward');
                lorry.classList.remove('is-reversing');
              }
            } else {
              lorry.classList.remove('is-moving', 'is-reversing', 'is-forward');
              lorry.classList.add('is-idle');
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    // Initial measurements and start loop
    updateMeasurements();
    rafId = requestAnimationFrame(tick);

    // Cards entrance animation with GSAP ScrollTrigger
    ctxRef.current = gsap.context(() => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );
      });
    }, containerRef);

    // ResizeObserver and resize listeners to maintain correct spine coordinates
    let resizeObserver;
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(() => {
        updateMeasurements();
      });
      resizeObserver.observe(container);
    }

    const handleResize = () => {
      updateMeasurements();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      if (ctxRef.current) ctxRef.current.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="timeline-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
    >
      {/* =========================================================================
          1. STRAIGHT VERTICAL CENTER SPINE & PROGRESS LINE (BEHIND WOOD - z-10)
      ========================================================================= */}
      <div
        ref={spineRef}
        className="timeline-spine left-6 md:left-1/2 -translate-x-1/2"
      >
        {/* Neutral background track line */}
        <div className="timeline-track-line" />

        {/* Real-time scroll progress orange line (runs strictly behind wood & cottage) */}
        <div
          ref={progressLineRef}
          className="timeline-progress-line"
        />
      </div>

      {/* =========================================================================
          2. STRAIGHT 3D TIMBER DELIVERY VEHICLE (VERTICAL ALIGNMENT WITH LOW LIGHTS)
      ========================================================================= */}
      <div
        ref={lorrySpineRef}
        className="timeline-lorry-track left-6 md:left-1/2 -translate-x-1/2"
      >
        <div
          ref={lorryRef}
          className="timeline-lorry is-idle"
          aria-label="MakeMyCottage Timber Delivery Truck"
        >
          {/* Straight Lorry Body with clean suspension rumble */}
          <div ref={lorryInnerRef} className="lorry-body">
            <img
              src="/lorry-theme-matched.png"
              alt="MakeMyCottage Timber Delivery Truck"
              className="lorry-image"
              draggable={false}
            />
          </div>

          {/* Ground shadow & ambient contact */}
          <div className="lorry-ground-shadow" />
        </div>
      </div>



      {/* =========================================================================
          TIMELINE MILESTONES 01 TO 06 (z-20 IN FRONT OF SPINE LINE)
      ========================================================================= */}
      <div className="relative z-20 w-full flex flex-col">
        {VALUES_DATA.map((item, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <div
              key={item.num}
              className="relative w-full flex flex-col md:flex-row items-start justify-between mb-12 md:-mt-8 lg:-mt-12 first:mt-0 last:mb-0"
            >
              {/* Milestone Node on Spine - Wood Logs that morph into Cottage */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-1.5 md:top-2 z-20 flex items-center justify-center pointer-events-none">
                <div
                  ref={(el) => (dotRefs.current[idx] = el)}
                  className="timeline-wood-node"
                >
                  {/* Subtle target base landing marker */}
                  <div className="wood-base-marker" />

                  {/* 1. Modern Luxury Wooden Villa Cottage */}
                  <div className="transformed-cottage-wrap">
                    {/* Magical sawdust & golden construction spark burst */}
                    <span className="transform-burst" />
                    <span className="transform-spark spark-1" />
                    <span className="transform-spark spark-2" />
                    <span className="transform-spark spark-3" />
                    <span className="transform-spark spark-4" />

                    {/* Progressive Construction Miniature per Milestone */}
                    <div className="cottage-model-inner">
                      <img
                        src={STAGE_IMAGES[idx] || '/wooden-cottage.png'}
                        alt={`MakeMyCottage Construction Stage ${item.num} - ${item.title}`}
                        className="cottage-img"
                        draggable={false}
                      />
                      {/* Chimney Smoke Puffs - only on the fully completed final villa */}
                      {idx === VALUES_DATA.length - 1 && (
                        <div className="cottage-chimney-smoke">
                          <span className="chimney-puff cp-1" />
                          <span className="chimney-puff cp-2" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Left Column Content (Items 0, 2, 4 on Desktop) */}
              {isLeft ? (
                <div
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className="w-full md:w-[44%] lg:w-[42%] pl-14 md:pl-0 md:pr-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f3ef] border border-[#e3e3de] text-xs font-semibold text-[#1E2530] mb-3 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b18]" />
                    <span className="tracking-wider uppercase">{item.stage}</span>
                  </div>
                  <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] text-[#1E2530] font-normal leading-[1.2] mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#555] font-normal leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  {item.specs && item.specs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {item.specs.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#faf9f5] border border-[#e3e3de] text-[#444]"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#ff4b18] mr-1.5 opacity-70" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="timeline-image-wrap aspect-[4/3] w-full">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="timeline-image"
                    />
                  </div>
                </div>
              ) : (
                <div className="hidden md:block md:w-[44%] lg:w-[42%]" />
              )}

              {/* Right Column Content (Items 1, 3, 5 on Desktop) */}
              {!isLeft ? (
                <div
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className="w-full md:w-[44%] lg:w-[42%] pl-14 md:pl-0 md:pl-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f3ef] border border-[#e3e3de] text-xs font-semibold text-[#1E2530] mb-3 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b18]" />
                    <span className="tracking-wider uppercase">{item.stage}</span>
                  </div>
                  <h3 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] text-[#1E2530] font-normal leading-[1.2] mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#555] font-normal leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  {item.specs && item.specs.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {item.specs.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#faf9f5] border border-[#e3e3de] text-[#444]"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#ff4b18] mr-1.5 opacity-70" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="timeline-image-wrap aspect-[4/3] w-full">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="timeline-image"
                    />
                  </div>
                </div>
              ) : (
                <div className="hidden md:block md:w-[44%] lg:w-[42%]" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollTimeline;
