import React from 'react';

// Import SVG logos dynamically from assets
import bsnlLogo from '../../assets/Clients/bsnl.svg';
import indusLogo from '../../assets/Clients/indus.svg';
import vodafoneLogo from '../../assets/Clients/vodafone.svg'; 
import tataLogo from '../../assets/Clients/tata.svg'; 
import sbiLogo from '../../assets/Clients/sbi.svg'; 

const clientList = [
  { name: 'BSNL', logo: bsnlLogo },
  { name: 'Indus Towers', logo: indusLogo },
  { name: 'Reliance Jio', logo: vodafoneLogo },
  { name: 'Eicher / TMTL', logo: tataLogo },
  { name: 'Kirloskar', logo: sbiLogo }
];

// Double list for infinite loop effect
const doubleClients = [...clientList, ...clientList, ...clientList];

const Clients = () => {
  return (
    <section className="pt-28 md:pt-36 pb-0 bg-white overflow-hidden text-center">
      <div className="w-full">
        
        {/* Section Header */}
        <div className="mb-4 px-4">
          <span className="text-[#E31E24] text-xs font-black uppercase tracking-[0.25em] font-mono block mb-2">
            TRUSTED PARTNER
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            OUR PRESTIGIOUS CUSTOMERS
          </h2>
          <div className="w-20 h-1 bg-[#E31E24] mx-auto mt-4 rounded-full" />
        </div>

        {/* CSS-only infinite scrolling marquee */}
        <div className="relative w-full flex overflow-x-hidden py-4">
          {/* Scroll track */}
          <div className="flex animate-marquee whitespace-nowrap gap-6">
            {doubleClients.map((client, idx) => (
              <div
                key={idx}
                className="inline-flex items-center justify-center w-64 h-20 shrink-0 select-none cursor-pointer group"
              >
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  className="max-h-[95%] max-w-[95%] object-contain pointer-events-none group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Clients;


