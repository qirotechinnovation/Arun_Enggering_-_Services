import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }
  })
};

const ServiceArchitecture = ({ specialty }) => {
  return (
    <section className="bg-white border-t border-slate-100 py-14 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-24 space-y-8">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg sm:text-2xl font-black text-slate-900 uppercase tracking-tight"
        >
          Core Architecture
        </motion.h2>

        <div className="space-y-2">
          {specialty.detail.conditions.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="group flex items-start gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl hover:bg-slate-50 transition-colors duration-250"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm sm:text-base lg:text-lg font-black text-slate-900 group-hover:text-[#E31E24] transition-colors duration-200">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceArchitecture;
