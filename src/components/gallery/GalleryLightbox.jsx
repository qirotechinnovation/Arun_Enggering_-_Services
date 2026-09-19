import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const GalleryLightbox = ({ images = [], activeIndex, onClose, onChangeIndex }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    onChangeIndex((activeIndex + 1) % images.length);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  };

  if (activeIndex === null) return null;
  const currentImg = images[activeIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none"
    >
      {/* Main Container - added mt-14 to sit completely below nav, and removed caption block */}
      <div
        className="relative max-w-4xl w-full flex flex-col items-center justify-center mt-16"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          key={activeIndex}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl bg-slate-950 shadow-2xl border border-white/5"
        >
          {/* Close button positioned directly on the image container */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-[100000] text-white bg-black/60 hover:bg-black/80 p-2.5 rounded-full transition-all cursor-pointer border-0 shadow-md backdrop-blur-xs"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={currentImg.src}
            alt={currentImg.alt}
            className="max-w-full max-h-[70vh] object-contain"
          />
        </motion.div>

        {/* Prev Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:-left-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer border-0 shadow-xs"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:-right-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer border-0 shadow-xs"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </motion.div>
  );
};

export default GalleryLightbox;
