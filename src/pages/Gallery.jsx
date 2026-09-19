import React, { useState, useEffect, useRef } from 'react';
import { Eye, Grid, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

import PageTransition from '../components/shared/PageTransition';
import GalleryLightbox from '../components/gallery/GalleryLightbox';
import { galleryImages } from '../data/gallery';

const categories = ['All', 'Gensets', 'Services', 'Team', 'Visitors', 'Workshop', 'Customers'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useRef(null);

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category.toLowerCase() === activeCategory.toLowerCase());

  useEffect(() => {
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.gallery-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }
      );
    }
  }, [activeCategory]);

  return (
    <PageTransition>
      <div className="font-sans text-slate-850 bg-slate-50 mt-[80px] text-left">


        {/* Gallery Categories Filters */}
        <section className="py-8 px-6 max-w-7xl mx-auto flex flex-wrap justify-center gap-4 md:gap-6 border-b border-slate-200/60">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-black tracking-wider transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-[#E31E24] text-white border-[#E31E24] shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* Gallery Grid Section */}
        <section className="py-8 px-6 max-w-7xl mx-auto">
          <div className="relative min-h-[400px]">
            <div 
              ref={gridRef} 
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {filteredImages.map((img, idx) => (
                <div
                  key={img.id}
                  onClick={() => setActiveIndex(idx)}
                  className="gallery-card bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 relative aspect-[4/3] cursor-pointer group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Clean Icon-only Centered Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0F172A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-wider block font-mono">{img.category}</span>
                    <span className="text-xs font-bold text-white leading-tight mt-1">{img.alt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox Trigger Overlay */}
        <AnimatePresence>
          {activeIndex !== null && (
            <GalleryLightbox
              images={filteredImages}
              activeIndex={activeIndex}
              onClose={() => setActiveIndex(null)}
              onChangeIndex={(idx) => setActiveIndex(idx)}
            />
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );
};

export default Gallery;



