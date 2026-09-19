import React from 'react';
import { Link } from 'react-router-dom';

const IndustrialApplications = () => {
  return (
    <section id="industrial-applications" className="bg-white text-slate-800 py-12 px-6 md:px-12 lg:px-24 border-b border-slate-200 scroll-animate">
      <div className="max-w-[1400px] mx-auto space-y-12">
        {/* Black top thick line */}
        <div className="w-full h-[3px] bg-slate-900" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Section */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight uppercase tracking-tight">
              Power generation for industrial applications
            </h2>
          </div>

          {/* Right Section */}
          <div className="lg:col-span-7 space-y-10">
            {/* Block 1 */}
            <div className="space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">
                Industries rely on the power of AES
              </h3>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                Our generators and power systems keep the region's largest and most demanding industries running — from hospitals and manufacturing units to remote telecom substations. Our sales and service network ensures you always have power.
              </p>
              <div>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider border-b border-slate-900 pb-0.5 text-slate-900 hover:text-[#E31E24] hover:border-[#E31E24] transition-all"
                >
                  <span>Find Your Power Solution</span>
                </Link>
              </div>
            </div>

            {/* Block 2 */}
            <div className="space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">
                Explore specifications and OEM product compliance
              </h3>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                We adhere to the strict quality criteria of ISO 9001:2008. The generators we supply run on robust Eicher and TMTL engines that comply with Indian environmental and noise emission regulations.
              </p>
              <div>
                <Link 
                  to="/products" 
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider border-b border-slate-900 pb-0.5 text-slate-900 hover:text-[#E31E24] hover:border-[#E31E24] transition-all"
                >
                  <span>View Specifications</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustrialApplications;
