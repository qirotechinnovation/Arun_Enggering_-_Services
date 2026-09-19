import React from 'react';
import { Cpu } from 'lucide-react';
import eicherEngineImg from '../../assets/Services/Eicher Engine.png';

const BrandFamily = () => {
  return (
    <section className="bg-white py-12 px-6 md:px-12 lg:px-24 scroll-animate">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Block (Text box layout with light grey bg / border) */}
        <div className="lg:col-span-5 bg-slate-50 text-[#111827] p-8 md:p-12 rounded-2xl flex flex-col justify-center text-center items-center shadow-sm border border-slate-200/80">
          <div className="space-y-6 max-w-sm">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#E31E24] flex items-center justify-center mx-auto">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-[#111827]">
              The Amalgamations Group Family
            </h3>
            <p className="text-sm text-slate-500 font-semibold leading-relaxed">
              One of India's largest light engineering conglomerates, built on the highest standards of integrity, ethics, and values. AES proudly represents Pinnacle Generators powered by Eicher and TMTL.
            </p>
          </div>
        </div>

        {/* Right Block (Image) */}
        <div className="lg:col-span-7 rounded-2xl overflow-hidden relative min-h-[300px]">
          <img 
            src={eicherEngineImg} 
            alt="Engine manufacturing and testing" 
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default BrandFamily;
