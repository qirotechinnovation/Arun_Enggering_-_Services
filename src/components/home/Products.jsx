import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import local images from assets matching product segments
import pinnacleGensetImg from '../../assets/Services/Genuine Spares.png'; // Alternator/Genset mockup
import agroEngineImg from '../../assets/Services/DG Sales.png'; // TMTL Engine image

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: 'SILENT GENSETS — 5 kVA to 125 kVA',
    category: 'Pinnacle Generators',
    headline: 'Powering Industries to Drive Autonomy',
    description: 'Manufactured by Pinnacle Generators, these premium silent gensets are built for high performance, maximum fuel economy, and extremely quiet operation in B2B environments.',
    image: pinnacleGensetImg,
    cta: 'View Gensets',
    gradient: 'from-[#E31E24] via-[#851818] to-[#1F2937]'
  },
  {
    name: 'AGRO INDUSTRIAL ENGINES — 22–46 HP Range',
    category: 'TAFE Motors & Tractors',
    headline: 'Rugged Performance Designed for Toughest Workloads',
    description: 'Rugged agro-industrial engines built to withstand severe workloads (rice mills, crushers, expellers) with maximum durability and economical fuel footprint.',
    image: agroEngineImg,
    cta: 'View Agro Engines',
    gradient: 'from-[#111827] via-[#1F2937] to-emerald-950'
  }
];

const Products = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fade/slide up cards
      gsap.fromTo(containerRef.current.querySelectorAll('.honeywell-card'),
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 bg-white text-slate-900 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left">
            <span className="text-[#E31E24] text-xs font-black uppercase tracking-[0.25em] font-mono block mb-2">
              Our Products
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              Products Catalogue
            </h2>
          </div>
          <div className="text-left max-w-sm">
            <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
              Highly fuel-efficient diesel generator sets and agricultural engines engineered for peak performance.
            </p>
          </div>
        </div>

        {/* Honeywell-style columns UI */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Main Red/Gradient Callout Container */}
          <div 
            className="md:col-span-6 rounded-3xl overflow-hidden text-white flex flex-col justify-between p-8 md:p-12 lg:p-16 relative group honeywell-card opacity-0 min-h-[500px]"
            style={{ background: 'linear-gradient(135deg, #E20002 0%, #E00008 15%, #D9010C 30%, #C10749 50%, #B20149 65%, #7A01C4 85%, #7B01C0 100%)' }}
          >
            {/* Subtle background grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
            <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.3),transparent_70%) pointer-events-none" />

            <div className="space-y-6 relative z-10 text-left">
              <span className="text-[10px] font-black tracking-widest uppercase text-white/80 border border-white/20 px-3 py-1 rounded-full bg-white/5 inline-block">
                {products[0].category}
              </span>
              
              <h3 className="text-3xl lg:text-4xl font-black leading-tight">
                {products[0].headline}
              </h3>
              
              <p className="text-sm text-white/85 font-semibold leading-relaxed">
                {products[0].description}
              </p>
            </div>

            <div className="pt-8 relative z-10 text-left">
              <Link to="/products" className="inline-flex items-center gap-2 bg-white text-[#E31E24] hover:bg-slate-100 font-black px-6 py-3.5 rounded-xl text-xs tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-md">{products[0].cta} <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>

          {/* Card 2: Image Card with text block below (Middle) */}
          <div className="md:col-span-3 rounded-3xl overflow-hidden flex flex-col justify-between bg-[#F8FAFC] border border-slate-200/80 group honeywell-card opacity-0 min-h-[500px]">
            {/* Image section */}
            <div className="relative h-[280px] overflow-hidden shrink-0">
              <img
                src={products[0].image}
                alt={products[0].name}
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-550"
              />
            </div>
            
            {/* Content text section */}
            <div className="p-6 flex-1 flex flex-col justify-between items-start text-left border-t border-slate-200/60">
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">
                  {products[0].category}
                </span>
                <h4 className="text-base font-black text-slate-900 leading-tight">
                  {products[0].name}
                </h4>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2">
                  {products[0].description}
                </p>
              </div>
              <Link to="/products" className="inline-flex items-center gap-1 text-[10px] font-black text-[#E31E24] hover:text-[#B81D24] tracking-wider mt-4">Explore products <ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </div>

          {/* Card 3: Image Card with text block below (Right) */}
          <div className="md:col-span-3 rounded-3xl overflow-hidden flex flex-col justify-between bg-[#F8FAFC] border border-slate-200/80 group honeywell-card opacity-0 min-h-[500px]">
            {/* Image section */}
            <div className="relative h-[280px] overflow-hidden shrink-0">
              <img
                src={products[1].image}
                alt={products[1].name}
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-550"
              />
            </div>
            
            {/* Content text section */}
            <div className="p-6 flex-1 flex flex-col justify-between items-start text-left border-t border-slate-200/60">
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">
                  {products[1].category}
                </span>
                <h4 className="text-base font-black text-slate-900 leading-tight">
                  {products[1].name}
                </h4>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2">
                  {products[1].description}
                </p>
              </div>
              <Link to="/products" className="inline-flex items-center gap-1 text-[10px] font-black text-[#E31E24] hover:text-[#B81D24] tracking-wider mt-4">Explore products <ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Products;


