import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import { ArrowRight, Zap, Shield, Cpu, Download, FileText } from 'lucide-react';
import pinnacleImg from '../assets/Services/DG Sales.png';
import eicherEngineImg from '../assets/Services/Eicher Engine.png';
import agroEngineImg from '../assets/Services/Agro Engine.png';
import sparesImg from '../assets/Services/Genuine Spares.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1]
    }
  }
};

const ProductsPage = () => {
  return (
    <PageTransition>
      <div className="font-sans text-slate-800 bg-white min-h-screen mt-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-12 pb-12">
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-left"
          >
            <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono block mb-3">
              Innovation & Power
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none mb-6">
              Our Products Catalogue
            </h1>
            <p className="text-slate-500 text-sm md:text-base max-w-2xl font-semibold leading-relaxed">
              Premium silent gensets and industrial engines engineered for reliability, efficiency, and uncompromising performance.
            </p>
          </motion.div>

          {/* Honeywell Flat Grid Layout (No cards, no borders, no rounded corners) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            
            {/* Column 1: Solid Dark Red Flat Brand Card (Honeywell Style) */}
            <motion.div
              variants={itemVariants}
              className="bg-[#800F2F] p-8 lg:p-10 text-white flex flex-col justify-between h-full shadow-sm relative overflow-hidden group shrink-0"
            >
              {/* Decorative subtle grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              <div>
                <span className="text-[9px] font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono block mb-6">
                  Arun Engineers & Services
                </span>
                <h3 className="text-3xl font-light leading-tight uppercase font-sans tracking-tight">
                  High-Performance<br />
                  Power Solutions<br />
                  Designed For<br />
                  B2B Autonomy
                </h3>
              </div>

              <div className="pt-8 border-t border-white/10">
                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest block font-mono mb-2">
                  Category Overview
                </span>
                <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                  Explore our complete portfolio of Eicher Engines, Pinnacle Silent Gensets, Agro Industrial Engines, and Genuine Spares designed for heavy-duty commercial workloads.
                </p>
              </div>
            </motion.div>

            {/* Column 2: Pinnacle Silent Gensets */}
            <motion.div variants={itemVariants} className="flex flex-col w-full text-left group">
              {/* Flat Image aspect-square */}
              <Link to="/products/pinnacle-gensets" className="aspect-square bg-slate-50 relative overflow-hidden shrink-0 border border-slate-100 block">
                <img
                  src={pinnacleImg}
                  alt="Silent Gensets"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </Link>
              
              {/* Details directly below image */}
              <div className="pt-5 flex flex-col flex-grow">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">
                  Product Release
                </span>
                
                <Link to="/products/pinnacle-gensets" className="hover:text-[#E31E24]">
                  <h4 className="text-xl font-bold text-slate-900 leading-snug mt-2 transition-all">
                    Pinnacle Silent Gensets (5 – 125 kVA)
                  </h4>
                </Link>
                
                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2.5 line-clamp-3">
                  Manufactured by Pinnacle Generators, these silent gensets are built for performance, durability, and super quiet operation. Powered by Eicher and TMTL engines.
                </p>

                <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>Range: 5 kVA to 125 kVA Capacity</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>24x7 SLA support contracts available</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link to="/products/pinnacle-gensets" className="inline-flex items-center gap-1.5 text-xs font-black text-[#E31E24] tracking-wider hover:gap-2.5 transition-all">Explore details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>

            {/* Column 3: Eicher & TMTL Engines */}
            <motion.div variants={itemVariants} className="flex flex-col w-full text-left group">
              {/* Flat Image aspect-square */}
              <Link to="/products/eicher-engines" className="aspect-square bg-slate-50 relative overflow-hidden shrink-0 border border-slate-100 block">
                <img
                  src={eicherEngineImg}
                  alt="Industrial Engines"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </Link>

              {/* Details directly below image */}
              <div className="pt-5 flex flex-col flex-grow">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">
                  Product Release
                </span>

                <Link to="/products/eicher-engines" className="hover:text-[#E31E24]">
                  <h4 className="text-xl font-bold text-slate-900 leading-snug mt-2 transition-all">
                    Eicher & TMTL Engines (17 HP – 80 HP)
                  </h4>
                </Link>

                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2.5 line-clamp-3">
                  Well known for economy of performance and extreme reliability, EICHER engines power a wide range of industrial applications.
                </p>

                <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>Range: 17 HP to 80 HP Capacity</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>Super Air Cooled & Water Cooled Options</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link to="/products/eicher-engines" className="inline-flex items-center gap-1.5 text-xs font-black text-[#E31E24] tracking-wider hover:gap-2.5 transition-all">Explore details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>

            {/* Column 4: Agro Industrial Engines */}
            <motion.div variants={itemVariants} className="flex flex-col w-full text-left group">
              {/* Flat Image aspect-square */}
              <Link to="/products/agro-engines" className="aspect-square bg-slate-50 relative overflow-hidden shrink-0 border border-slate-100 block">
                <img
                  src={agroEngineImg}
                  alt="Agro Engines"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </Link>

              {/* Details directly below image */}
              <div className="pt-5 flex flex-col flex-grow">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">
                  Product Release
                </span>

                <Link to="/products/agro-engines" className="hover:text-[#E31E24]">
                  <h4 className="text-xl font-bold text-slate-900 leading-snug mt-2 transition-all">
                    Agro Industrial Engines (22 – 46 HP)
                  </h4>
                </Link>

                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2.5 line-clamp-3">
                  Heavy-duty agro engines designed for the toughest farming workloads — with proven Eicher fuel economy and robust reliability.
                </p>

                <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>Rice Mills, Threshers & Chakki Applications</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-[#E31E24] shrink-0" />
                    <span>Engineered for low fuel consumption focus</span>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link to="/products/agro-engines" className="inline-flex items-center gap-1.5 text-xs font-black text-[#E31E24] tracking-wider hover:gap-2.5 transition-all">Explore details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>

            {/* Column 5: Genuine Spare Parts */}
            <motion.div variants={itemVariants} className="flex flex-col w-full text-left group">
              {/* Flat Image aspect-square */}
              <Link to="/products/spare-parts" className="aspect-square bg-slate-50 relative overflow-hidden shrink-0 border border-slate-100 block">
                <img
                  src={sparesImg}
                  alt="Spare Parts"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
              </Link>

              {/* Details directly below image */}
              <div className="pt-5 flex flex-col flex-grow">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">
                  Product Release
                </span>

                <Link to="/products/spare-parts" className="hover:text-[#E31E24]">
                  <h4 className="text-xl font-bold text-slate-900 leading-snug mt-2 transition-all">
                    Genuine Spare Parts & Overhaul Kits
                  </h4>
                </Link>

                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2.5 line-clamp-3">
                  Original EICHER, TMTL and Pinnacle spare parts — filters, belts, injectors, pistons, bearings and complete overhaul kits.
                </p>



                <div className="mt-5 border-t border-slate-100 pt-4 flex gap-4">
                  <Link to="/products/spare-parts" className="inline-flex items-center gap-1.5 text-xs font-black text-[#E31E24] tracking-wider hover:gap-2 transition-all">Explore details <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProductsPage;


