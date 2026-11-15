import { motion } from 'framer-motion';
import FoldText from '../ui/FoldText';

/**
 * OurProjectsCard Component
 * Exact dimensions matching ProjectsPage hero notch:
 * - Top concave fillet (20px x 20px SVG)
 * - Right concave fillet (20px x 20px SVG)
 * - White cutout box (rounded-tr-[28px] sm:rounded-tr-[32px])
 * - Dark pill badge (px-8 sm:px-12 py-4 sm:py-5, rounded-[20px] sm:rounded-[24px])
 * - Clean sans-serif title (text-3xl sm:text-5xl md:text-[54px])
 */
const OurProjectsCard = ({
  title = 'Our Gallery',
  className = '',
}) => {
  return (
    <div className={`relative z-10 flex items-end select-none ${className}`}>
      <div className="bg-white pt-4 sm:pt-5 pr-5 sm:pr-6 pb-0 pl-0 rounded-tr-[36px] sm:rounded-tr-[44px] relative">
        {/* Top Concave Fillet Curve */}
        <div className="absolute -top-[28px] left-0 w-7 h-7 pointer-events-none">
          <svg viewBox="0 0 20 20" fill="none" className="w-full h-full block">
            <path d="M0 20L0 0C0 11.0457 8.9543 20 20 20L0 20Z" fill="#ffffff" />
          </svg>
        </div>

        {/* Right Concave Fillet Curve */}
        <div className="absolute bottom-0 -right-[28px] w-7 h-7 pointer-events-none">
          <svg viewBox="0 0 20 20" fill="none" className="w-full h-full block">
            <path d="M0 20H20C8.9543 20 0 11.0457 0 0V20Z" fill="#ffffff" />
          </svg>
        </div>

        {/* The Dark Pill Badge with Clean Sans-Serif Title Case (Matching About, Services & Projects) */}
        <motion.div
          initial={{ opacity: 0, x: -20, y: 15 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ type: 'spring', bounce: 0.25, duration: 0.7, delay: 0.15 }}
          className="bg-[#28282c] text-white px-10 sm:px-14 py-4 sm:py-6 rounded-[26px] sm:rounded-[32px] flex items-center shadow-md"
        >
          <h1 className="font-sans text-[38px] sm:text-[60px] md:text-[70px] font-normal tracking-tight !text-white leading-none whitespace-nowrap">
            <FoldText
              text={title}
              splitBy="char"
              hinge="top"
              trigger="mount"
              duration={0.65}
              stagger={0.045}
              ease="power3.out"
              fontSize="inherit"
              fontWeight="inherit"
              color="#ffffff"
            />
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default OurProjectsCard;
