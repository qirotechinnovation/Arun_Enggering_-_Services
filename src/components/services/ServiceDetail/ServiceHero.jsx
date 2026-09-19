import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } }
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }
  })
};

const ServiceHero = ({ specialty }) => {
  return (
    <section className="relative w-full min-h-[90vh] sm:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 blur-[4px]"
        style={{ backgroundImage: `url(${specialty.image})` }}
      />

      {/* Mobile: transparent white overlay with blur; Desktop: soft gradient */}
      <div className="absolute inset-0 bg-white/55 backdrop-blur-[2.5px] sm:bg-transparent" />
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background: 'linear-gradient(to right, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0.2) 75%, rgba(255,255,255,0) 100%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-24 w-full py-20 sm:py-0">
        <div className="max-w-lg space-y-5">
          <motion.div variants={slideLeft} initial="hidden" animate="visible">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[10px] text-[#E31E24] hover:text-slate-900 uppercase font-black tracking-[0.2em] transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Back to Services</span>
            </Link>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-950 leading-[1.05] uppercase tracking-tight"
          >
            {specialty.name}
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm sm:text-base text-slate-900 font-extrabold leading-relaxed"
          >
            {specialty.detail.overview}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
