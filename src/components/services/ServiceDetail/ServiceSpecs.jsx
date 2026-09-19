import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Cpu, Volume2, Settings, Sliders, TrendingDown, Clock, Package, FileText, ShieldCheck } from 'lucide-react';

const iconMap = {
  Zap, Shield, Cpu, Volume2, Settings, Sliders,
  TrendingDown, Clock, Package, FileText, ShieldCheck
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }
  })
};

const ServiceSpecs = ({ specialty }) => {
  return (
    <section id="technical-specs" className="bg-white border-t border-slate-100 py-14 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-24 space-y-8">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg sm:text-2xl font-black text-slate-900 uppercase tracking-tight"
        >
          Technical Specifications
        </motion.h2>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {specialty.specs.map((spec, idx) => {
            const SpecIcon = iconMap[spec.icon] || Zap;
            return (
              <motion.div
                key={idx}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group flex flex-col justify-between min-h-[160px] sm:min-h-[200px] px-5 sm:px-8 py-6 sm:py-8 border border-slate-200/60 rounded-xl sm:rounded-2xl bg-white transition-all duration-300 hover:border-[#E31E24]/40 hover:shadow-xl hover:-translate-y-1 cursor-default"
              >
                <div className="space-y-3 sm:space-y-5">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-red-50 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <SpecIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#E31E24]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] sm:text-[9px] font-black text-[#E31E24] tracking-[0.2em] uppercase block">
                      {spec.label}
                    </span>
                    <span className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 block leading-tight transition-colors duration-300 group-hover:text-[#E31E24]">
                      {spec.value}
                    </span>
                  </div>
                </div>
                <div className="w-6 sm:w-8 h-[3px] bg-[#E31E24] mt-4 rounded-full transition-all duration-300 group-hover:w-14 sm:group-hover:w-16" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceSpecs;
