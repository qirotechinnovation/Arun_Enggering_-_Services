import React from 'react';
import { User } from 'lucide-react';

const Leadership = () => {
  return (
    <section id="leadership" className="py-12 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto scroll-animate">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Visual profile */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="bg-slate-100 text-slate-900 p-8 rounded-3xl border border-slate-200 w-80 text-center space-y-4 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center mx-auto border-2 border-[#E31E24]">
              <User className="w-10 h-10" />
            </div>
            <div>
              <h4 className="text-lg font-black uppercase tracking-tight">Capt. Arun Chimmalagi</h4>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest font-mono">Retd. Ex-Indian Army</p>
            </div>
            <span className="inline-block text-[10px] font-black tracking-widest text-[#E31E24] bg-[#E31E24]/10 px-4 py-1.5 rounded-full uppercase">
              Founder & Proprietor
            </span>
          </div>
        </div>

        {/* Biography details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-6 h-0.5 bg-[#E31E24]" />
            <span className="text-xs font-black text-[#E31E24] uppercase tracking-[0.2em] font-mono">Military Discipline</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            AES Leadership & Core Trust
          </h3>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-semibold">
            Founded by Captain Arun Chimmalagi in 2008, AES operates with absolute dedication to customer uptime. Our culture is characterized by precise timelines, quality execution, and structured processes — bringing ex-military dependability to every commercial generator setup and support audit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
