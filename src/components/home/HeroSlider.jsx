import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Hero images from src/assets/Hero
import heroAuthDealer from '../../assets/Hero/hero-authorized-dealer-1920.jpg';
import heroTeamGenerator from '../../assets/Hero/hero-team-generator-1920.jpg';
import heroTeamAwards from '../../assets/Hero/hero-team-awards-1920.jpg';

const slides = [
  {
    id: 1,
    image: heroAuthDealer,
    title: "Authorized Eicher & TMTL Service Dealer",
  },
  {
    id: 2,
    image: heroTeamGenerator,
    title: "Power Solutions You Can Trust",
  },
  {
    id: 3,
    image: heroTeamAwards,
    title: "Award-Winning Engineering & Service Excellence",
  }
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  }, []);

  // Auto-advance slides every 5 seconds unless hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  return (
    <div 
      className="relative w-full h-auto aspect-[4/3] sm:aspect-auto sm:h-[50vh] sm:min-h-[380px] md:h-[calc(100vh-80px)] md:min-h-[550px] flex items-center overflow-hidden bg-[#0c1322] mt-[80px] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Background Images with Smooth Crossfade */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slides[currentIndex].image}
            alt={slides[currentIndex].title}
            className="w-full h-full object-cover object-center"
          />
          {/* Balanced gradient overlay: text readable while image stays clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
        </motion.div>
      </AnimatePresence>

      {/* Left-Aligned Title Content with Safe Padding from Arrows */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-10 sm:px-16 md:px-20 lg:px-24">
        <div className="max-w-3xl text-left">
          <motion.h1
            key={`title-${currentIndex}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-base sm:text-2xl md:text-5xl lg:text-6xl font-black text-white leading-snug sm:leading-tight tracking-tight uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] [text-shadow:_0_3px_12px_rgb(0_0_0_/_90%)]"
          >
            {slides[currentIndex].title}
          </motion.h1>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-1.5 sm:left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-2.5 md:p-3 rounded-full bg-black/50 hover:bg-[#E31E24] text-white/90 hover:text-white border border-white/20 backdrop-blur-md transition-all duration-300 transform hover:scale-110 focus:outline-none cursor-pointer"
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-1.5 sm:right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 p-1.5 sm:p-2.5 md:p-3 rounded-full bg-black/50 hover:bg-[#E31E24] text-white/90 hover:text-white border border-white/20 backdrop-blur-md transition-all duration-300 transform hover:scale-110 focus:outline-none cursor-pointer"
      >
        <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      {/* Slide Indicators / Pagination Dots */}
      <div className="absolute bottom-3 sm:bottom-6 md:bottom-8 left-10 sm:left-16 md:left-20 lg:left-24 z-30 flex items-center gap-1.5 sm:gap-2.5 md:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer shadow-md ${
              currentIndex === index
                ? "w-6 sm:w-9 md:w-11 h-1.5 sm:h-2 bg-[#E31E24]"
                : "w-2 sm:w-2.5 h-1.5 sm:h-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default HeroSlider;
