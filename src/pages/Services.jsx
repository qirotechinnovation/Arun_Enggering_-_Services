import React, { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, ShieldCheck, Wrench, Cpu, Radio, ArrowRight, Sparkles } from 'lucide-react';
import PageTransition from '../components/shared/PageTransition';
import { services } from '../data/services';
import servicesHeroBg from '../assets/Services/services_hero_bg.png';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { useSmoothScroll } from '../utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  "DG Sales": Zap,
  "DG Rental": Clock,
  "Annual Maintenance (AMC)": ShieldCheck,
  "Generator Servicing": Wrench,
  "Alternator Repair": Cpu,
  "Tower Services": Radio
};

const Specialties = () => {
  useSmoothScroll();
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const isEven = index % 2 === 0;

        gsap.fromTo(card,
          { 
            x: isEven ? -100 : 100, 
            opacity: 0,
            scale: 0.95
          },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'bottom 15%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <PageTransition>
      <div className="font-sans text-slate-900 bg-[#f8f9f6] mt-[80px] text-left overflow-x-hidden min-h-screen">


        {/* Clean, Premium Grid Layout for Services */}
        <section className="py-10 px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 uppercase">
              Our Services & Solutions
            </h2>
            <div className="w-16 h-1 bg-[#E31E24] mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((spec, index) => {
              const Icon = iconMap[spec.name] || Zap;

              return (
                <div
                  key={spec.id}
                  ref={(el) => (cardsRef.current[index] = el)}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Aspect Ratio Image Container */}
                    <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden group">
                      {spec.image && (
                        <img
                          src={spec.image}
                          alt={spec.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="absolute top-4 left-4 bg-black/60 text-white font-mono text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider">
                        0{index + 1}
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-8 space-y-4">
                      <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-[#E31E24]">
                        <Icon className="w-3.5 h-3.5 text-[#E31E24]" />
                        <span>{spec.name === "DG Sales" ? "Eicher Authorized" : "B2B Solutions"}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                        {spec.name}
                      </h3>

                      <p className="text-xs font-bold text-slate-500 italic">
                        "{spec.tagline}"
                      </p>


                    </div>
                  </div>

                  {/* Footer Button Link */}
                  <div className="px-8 pb-8 pt-2">
                    <Link
                      to={`/services/${spec.slug}`}
                      className="w-full text-center inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-50 hover:bg-[#E31E24] hover:text-white text-slate-800 text-xs font-black tracking-wider border border-slate-200 transition-all duration-300"
                    >Explore details <ArrowRight className="w-3.5 h-3.5" /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Specialties;



