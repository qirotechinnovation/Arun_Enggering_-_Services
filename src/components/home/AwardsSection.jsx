import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Trophy, Award, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

// Original photos from src/assets/Team
import sanjeevImg from '../../assets/Team/Sanjeev Y. Chimmalagi.jpg';
import deepaImg from '../../assets/Team/Deepa V. Talekar.png';
import keertiImg from '../../assets/Team/Keerti Y. B..jpg';
import kavyaImg from '../../assets/Team/Kavya G..jpg';
import geethaImg from '../../assets/Team/Geetha P..png';

const awardsData = [
  {
    id: 1,
    award: "24*7 Service Leadership Award",
    recipient: "Sanjeev Y. Chimmalagi",
    role: "Service Manager",
    period: "2026 - 2027",
    achievement: "Round-the-clock emergency support across 14 Karnataka districts with 99.9% uptime dispatch.",
    image: sanjeevImg
  },
  {
    id: 2,
    award: "Best Performer Accounts & Finance",
    recipient: "Deepa V. Talekar",
    role: "Accounts & Finance Head",
    period: "2026 - 2027",
    achievement: "Flawless fiscal auditing, OEM compliance records, and zero-error corporate client settlements.",
    image: deepaImg
  },
  {
    id: 3,
    award: "MIS Best Performer Award",
    recipient: "Keerti Y. B.",
    role: "MIS [HF] Lead",
    period: "2026 - 2027",
    achievement: "Excellence in field service telemetry tracking and real-time fleet coordination.",
    image: keertiImg
  },
  {
    id: 4,
    award: "MIS Support Excellence Award",
    recipient: "Kavya G.",
    role: "MIS [Eicher] Coordinator",
    period: "2026 - 2027",
    achievement: "Seamless OEM warranty claim approvals and rapid client query resolution tracking.",
    image: kavyaImg
  },
  {
    id: 5,
    award: "Best Retail Incharge Award",
    recipient: "Geetha P.",
    role: "Retail & Customer Operations",
    period: "2026 - 2027",
    achievement: "Outstanding customer satisfaction ratings and counter parts fulfillment speed.",
    image: geethaImg
  }
];

const AwardsSection = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  const total = awardsData.length;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section 
      className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-100 relative overflow-hidden text-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 px-2 sm:px-4">
          <span className="text-[#E31E24] text-xs font-black uppercase tracking-[0.25em] font-mono block mb-2">
            ANNUAL EXCELLENCE RECOGNITION
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase leading-tight">
            SERVICE LEADERSHIP & PERFORMANCE AWARDS
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-[#E31E24] mx-auto mt-3 sm:mt-4 rounded-full" />
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div className="relative w-full h-[410px] sm:h-[480px] md:h-[540px] flex items-center justify-center overflow-hidden sm:overflow-visible">
          {awardsData.map((item, index) => {
            let offset = index - activeIndex;
            if (offset < -Math.floor(total / 2)) offset += total;
            if (offset > Math.floor(total / 2)) offset -= total;

            const isCenter = offset === 0;
            // On mobile, only show 1 side card max or keep visibility tight
            const isVisible = isMobile ? Math.abs(offset) <= 1 : Math.abs(offset) <= 2;

            if (!isVisible) return null;

            // Card width by viewport
            const cardWidth = isMobile ? 240 : isTablet ? 280 : 310;
            const cardGap = isMobile ? 18 : isTablet ? 24 : 32;

            // Perfectly equal geometric step
            const xStep = cardWidth + cardGap;
            const xOffset = offset * xStep;
            
            // Consistent uniform scale so visual spacing between all cards is 100% equal
            const scale = isCenter ? 1.05 : 0.88;
            const zIndex = 30 - Math.abs(offset) * 10;
            
            const opacity = isCenter 
              ? 1 
              : isMobile 
                ? 0.4 
                : Math.abs(offset) === 1 
                  ? 0.75 
                  : 0.45;

            const brightness = isCenter ? 'brightness(1)' : 'brightness(0.88)';

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                animate={{
                  x: `${xOffset}px`,
                  scale: scale,
                  opacity: opacity,
                  zIndex: zIndex
                }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 28
                }}
                style={{
                  filter: brightness,
                }}
                className={`absolute w-[280px] sm:w-[305px] md:w-[335px] h-[380px] sm:h-[430px] md:h-[480px] rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden cursor-pointer transition-shadow duration-300 bg-slate-900 border border-slate-800 ${
                  isCenter 
                    ? 'shadow-[0_25px_55px_-12px_rgba(0,0,0,0.35)] ring-4 ring-[#E31E24]/20' 
                    : 'shadow-lg'
                }`}
              >
                {/* Top: 100% Clean Unobstructed Photo Viewport */}
                <div className="relative w-full h-[58%] overflow-hidden bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.recipient}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Bottom: Dedicated Details Container with Badges */}
                <div className="w-full h-[42%] bg-gradient-to-b from-slate-900 to-slate-950 px-4 py-3 sm:px-5 sm:py-4 text-left text-white flex flex-col justify-between border-t border-white/10 overflow-hidden box-border">
                  <div className="space-y-1 sm:space-y-1.5 w-full">
                    {/* Compact sleek badge row */}
                    <div className="flex items-center justify-between gap-1.5 w-full">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E31E24] text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider whitespace-nowrap shadow-xs">
                        <Award className="w-2.5 h-2.5 shrink-0" />
                        <span>{item.period}</span>
                      </span>

                      {isCenter && (
                        <span className="text-[9px] sm:text-[10px] font-mono font-bold bg-white/10 px-2 py-0.5 rounded-md text-amber-300 border border-white/10 whitespace-nowrap">
                          ★ Honoree
                        </span>
                      )}
                    </div>

                    <div className="pt-0.5">
                      <h3 className="text-xs sm:text-sm md:text-base font-black text-white leading-snug truncate">
                        {item.award}
                      </h3>
                      <div className="text-xs sm:text-sm font-bold text-amber-300 truncate">
                        {item.recipient}
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-400 font-medium truncate">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  {isCenter && (
                    <p className="text-[10px] sm:text-[11px] text-slate-300 font-normal line-clamp-1 border-t border-white/10 pt-1 leading-normal">
                      {item.achievement}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Circular Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="w-12 h-12 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-850 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="w-12 h-12 rounded-full border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-850 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default AwardsSection;
