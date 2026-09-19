import React, { useLayoutEffect, useRef } from 'react';
import { Award, Users, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Award, text: '15+ Years of Experience' },
  { icon: Users, text: '20+ Dedicated Team Members' },
  { icon: MapPin, text: '14 Districts Covered' },
  { icon: Clock, text: '24x7 Emergency Support' },
  { icon: Heart, text: '5,000+ DG Units Serviced' },
  { icon: ShieldCheck, text: 'ISO 9001:2008 Certified' }
];

const QuickStatsBar = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = containerRef.current.querySelectorAll('.stat-item');
      gsap.fromTo(items,
        { opacity: 0, y: 15 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 95%',
            end: 'bottom 5%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#111827] text-white py-5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="flex items-center gap-2.5 stat-item opacity-0">
                <div className="w-8 h-8 rounded-lg bg-[#E31E24]/10 border border-[#E31E24]/35 flex items-center justify-center text-[#E31E24]">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-200">
                  {stat.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickStatsBar;


