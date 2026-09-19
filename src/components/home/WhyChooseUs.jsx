import React, { useState, useLayoutEffect, useRef } from 'react';
import { Award, ShieldCheck, UserCheck, Clock, Layers, ShieldAlert, Heart } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { useSmoothScroll } from '../../utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const whyChooseItems = [
  { icon: ShieldAlert, text: 'Authorized EICHER Dealer for 14 Districts of Karnataka (since 2008)' },
  { icon: ShieldCheck, text: 'ISO 9001:2008 Certified Processes' },
  { icon: UserCheck, text: 'Led by Ex-Indian Army Officer — Discipline & Reliability' },
  { icon: Clock, text: '24x7 Service Support' },
  { icon: Layers, text: 'Part of the prestigious Amalgamations Group network' },
  { icon: Award, text: 'Genuine Spare Parts Guaranteed' },
  { icon: Heart, text: 'Trusted by BSNL, Indus Towers & Reliance' }
];

const WhyChooseUs = () => {
  useSmoothScroll();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Header elements fade and slide up
      gsap.fromTo('.why-choose-header',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );

      // Grid items animate up
      gsap.fromTo('.why-choose-item-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.why-choose-list-grid',
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-[#F8FAFC] px-4 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="text-center mb-14 why-choose-header">
          <span className="text-[11px] font-black text-[#E31E24] uppercase tracking-[0.2em] block mb-3 font-mono">
            WHY CHOOSE US
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">
            Industrial Power Expertise You Can Rely On
          </h2>
        </div>

        {/* Dynamic features grid matching the exact 7 checklist values requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 why-choose-list-grid">
          {whyChooseItems.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl p-6 border transition-all duration-300 cursor-pointer why-choose-item-card flex items-start gap-4 ${
                  isHovered
                    ? 'bg-[#1F2937] border-[#1F2937] text-white shadow-lg'
                    : 'bg-white border-slate-100 text-slate-800 shadow-xs hover:shadow-md'
                }`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isHovered ? 'bg-[#E31E24] text-white' : 'bg-red-50 text-[#E31E24]'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold leading-relaxed pt-1.5">
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;

