import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import aboutHeroBg from '../../assets/About/about_hero_bg.png';

const AboutHero = () => {
  return (
    <section className="relative w-full min-h-[480px] md:min-h-[600px] lg:min-h-[650px] bg-slate-900 overflow-hidden flex items-center py-10 md:py-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={aboutHeroBg} 
          alt="Heavy Duty Generators background" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
      </div>

      {/* Floating Cut-out White Panel */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-[620px] bg-white text-[#111827] px-7 pt-8 pb-9 sm:px-9 sm:py-10 md:p-12 lg:p-14 shadow-2xl rounded-tl-[3.5rem] rounded-tr-[3.5rem] rounded-bl-[3.5rem] relative overflow-hidden">
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <span className="text-[9px] sm:text-[10px] font-black text-[#E31E24] uppercase tracking-[0.2em] sm:tracking-[0.25em] font-mono block text-left">
              Arun Engineers & Services
            </span>
            <h1 className="text-[1.35rem] sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#111827] leading-[1.22] tracking-tight uppercase text-left">
              Integrated and reliable power generation systems
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-slate-500 font-medium leading-relaxed text-left">
              Our power systems and services are trusted by industries and businesses across Karnataka. Arun Engineers offers end-to-end dependability to support critical infrastructure.
            </p>
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3.5 sm:gap-5 md:gap-6">
              <Link to="/contact" className="inline-block bg-[#E31E24] hover:bg-slate-900 text-white text-[11px] sm:text-xs font-black tracking-wider px-5 py-2.5 sm:px-7 sm:py-3.5 md:px-8 md:py-4 rounded-full transition-colors duration-300 shadow-md shadow-[#E31E24]/20">Request a quote</Link>
              <Link to="/services" className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wider text-[#111827] hover:text-[#E31E24] transition-colors"><span>Browse services</span><ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
