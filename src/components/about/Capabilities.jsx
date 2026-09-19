import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import pinnacleImg from '../../assets/Services/DG Sales.png';
import sparesImg from '../../assets/Services/Genuine Spares.png';
import eicherEngineImg from '../../assets/Services/Eicher Engine.png';

const Capabilities = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabsData = [
    {
      title: "Authorized Silent Gensets",
      label: "Generators & Power Systems",
      desc: "AES provides Eicher and TMTL-powered Pinnacle silent generators (5 kVA to 125 kVA). Built with acoustic enclosures and vibration isolation systems to run continuously under demanding industrial, commercial, and residential environments.",
      cta: "Explore gensets",
      path: "/products",
      image: pinnacleImg
    },
    {
      title: "Reliable On-Site Servicing",
      label: "Technical Service & Support",
      desc: "Our engineering division delivers planned maintenance, emergency breakdown support, and alternator repairs across 14 districts in Karnataka. Headed by ex-military professionals, we guarantee quick dispatch and zero downtime.",
      cta: "View services",
      path: "/services",
      image: sparesImg
    },
    {
      title: "ISO 9001:2008 Audits",
      label: "Quality & OEM Compliance",
      desc: "We adhere strictly to TAFE Motors and Tractors Limited (TMTL) OEM service standards. Our operations undergo regular audits, direct field inspections, and feedback loops to ensure top-tier execution.",
      cta: "Contact support",
      path: "/contact",
      image: eicherEngineImg
    }
  ];

  return (
    <section id="power-divisions" className="py-12 bg-slate-50 border-t border-slate-200 scroll-animate">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left side Tab Titles */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight uppercase tracking-tight">
              Power Solutions divisions
            </h2>
            
            {/* Vertical Tab indicators */}
            <div className="space-y-4">
              {tabsData.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left py-4 px-6 border-l-4 font-bold transition-all duration-200 block text-sm uppercase tracking-wider ${
                    activeTab === idx 
                      ? 'border-[#E31E24] text-[#E31E24] bg-white shadow-xs' 
                      : 'border-slate-300 text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right side Dynamic content display */}
          <div className="lg:col-span-7 space-y-6 bg-white p-8 md:p-12 rounded-2xl border border-slate-200/60 shadow-xs">
            <span className="text-[10px] font-black tracking-widest text-[#E31E24] uppercase font-mono block">
              Active Capability
            </span>
            <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight leading-tight">
              {tabsData[activeTab].title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 font-semibold leading-relaxed">
              {tabsData[activeTab].desc}
            </p>
            <div>
              <Link to={tabsData[activeTab].path} className="inline-block bg-[#E31E24] hover:bg-slate-900 text-white text-xs font-black tracking-wider px-8 py-3.5 rounded-full transition-all">{tabsData[activeTab].cta}</Link>
            </div>

            <div className="pt-6">
              <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-slate-100">
                <img 
                  src={tabsData[activeTab].image} 
                  alt={tabsData[activeTab].title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Capabilities;
