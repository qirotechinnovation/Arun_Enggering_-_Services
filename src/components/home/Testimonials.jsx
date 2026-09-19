import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Arun Engineers & Services has been our trusted partner for generator maintenance. Their ex-army discipline shows in their punctual service and clean operations.",
    author: "Senior Operations Manager",
    company: "Indus Towers Karnataka"
  },
  {
    quote: "As an authorized Eicher dealer, their engine diagnostics and genuine spares have kept our factory running with zero power downtime.",
    author: "Director of Infrastructure",
    company: "Standard Agro Industries"
  },
  {
    quote: "Their 24/7 breakdown support is real. When our primary rental genset faced a surge at 2 AM, their service team resolved it within two hours.",
    author: "Operations Lead",
    company: "B2B Logistics Hub"
  }
];

// Duplicate items for infinite seamless scroll
const doubleTestimonials = [...testimonials, ...testimonials, ...testimonials];

const Testimonials = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(containerRef.current.querySelectorAll('.header-anim'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="pt-16 md:pt-20 pb-20 md:pb-28 bg-white text-center overflow-hidden">
      <div className="w-full mx-auto">
        
        {/* Section Header */}
        <div className="mb-12 px-6">
          <span className="text-[#E31E24] text-xs font-black uppercase tracking-[0.25em] font-mono block mb-2 header-anim opacity-0">
            CLIENT FEEDBACK
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight header-anim opacity-0 uppercase">
            Customer Testimonials
          </h2>
          <div className="w-20 h-1 bg-[#E31E24] mx-auto mt-4 rounded-full header-anim opacity-0" />
        </div>

        {/* Custom Styles for Infinite Marquee Scroll */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.3333%); }
          }
          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}} />

        {/* Testimonials Auto-scroll Track */}
        <div className="relative w-full overflow-hidden marquee-container py-4 px-6 md:px-12">
          {/* Subtle gradient overlays on sides to fade elements */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <div 
            className="flex gap-8 marquee-track w-max px-4"
            style={{
              animation: 'marquee 25s linear infinite',
            }}
          >
            {doubleTestimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left w-[300px] sm:w-[380px] shrink-0"
              >
                <p className="text-xs sm:text-sm text-slate-650 italic font-semibold leading-relaxed mb-6">
                  "{item.quote}"
                </p>
                
                <div className="border-t border-slate-100 pt-4 mt-auto">
                  <h4 className="text-sm font-black text-slate-900">{item.author}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{item.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;


