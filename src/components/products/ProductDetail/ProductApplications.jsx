import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }
  })
};

const ProductApplications = ({ product }) => {
  return (
    <section className="bg-white border-t border-slate-100 py-14 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Applications list */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-5"
        >
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
            Recommended Applications
          </h3>
          <p className="text-sm text-slate-500 font-semibold leading-relaxed">
            {product.detail.treatmentIntroduction}
          </p>
          <ul className="space-y-3">
            {product.detail.treatments.map((t, idx) => (
              <motion.li
                key={idx}
                custom={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-3 text-xs sm:text-sm font-black text-slate-700"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24] mt-1.5 shrink-0" />
                <span>{t}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Consultation card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          className="bg-slate-50 border border-slate-200 p-7 sm:p-9 rounded-2xl sm:rounded-3xl space-y-4"
        >
          <div className="w-2 h-6 bg-[#E31E24] rounded-full" />
          <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
            Support Schedule &amp; Specs Consultation
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            {product.detail.whenToConsult}
          </p>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            {product.detail.approach}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductApplications;
