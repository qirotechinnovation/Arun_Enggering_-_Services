import React from 'react';
import { ShieldCheck, Award, Zap, Star } from 'lucide-react';
import founderImg1 from '../../assets/FOUNDER & DIRECTOR/1.png';
import founderImg2 from '../../assets/FOUNDER & DIRECTOR/2.png';

const FounderSection = () => {
  return (
    <section className="py-20 bg-white border-t border-slate-100 relative overflow-hidden">


      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Flip Card Image */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="flip-container w-full h-[400px] sm:h-[500px] lg:h-[550px] cursor-pointer">
              <div className="flip-card-inner rounded-3xl">
                {/* Front Side: Default Young Army Photo (1.png) */}
                <div className="flip-card-front bg-transparent flex items-center justify-center">
                  <img 
                    src={founderImg1} 
                    alt="Arun Y. Chimmalagi Young Army Portrait" 
                    className="w-full h-full object-cover object-top rounded-3xl"
                  />
                  {/* Floating Army Badge */}
                  <div className="absolute bottom-4 left-4 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[9px] font-black tracking-widest uppercase flex items-center gap-1 shadow-lg z-30">
                    <ShieldCheck className="w-3 h-3 text-[#E31E24]" />
                    <span>Para Military Force Veteran</span>
                  </div>
                </div>
                
                {/* Back Side: Blazer Photo on Hover (2.png) */}
                <div className="flip-card-back bg-transparent flex items-center justify-center">
                  <img 
                    src={founderImg2} 
                    alt="Arun Y. Chimmalagi Blazer Portrait" 
                    className="w-full h-full object-cover object-top rounded-3xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#E31E24]" />
              <span className="text-xs font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono">Leadership Profile</span>
            </div>
            
            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none uppercase">
                Arun Y. Chimmalagi
              </h2>
              <p className="text-sm font-extrabold text-slate-500 uppercase tracking-widest font-mono">
                Founder Director · ARVS Power Solutions & Arun Engineers
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-650 leading-relaxed font-semibold">
              Arun Y. Chimmalagi is the Founder Director of ARVS Power Solutions Pvt. Ltd. He has served in the Indian Army (Para Military Force) and has professional experience that includes working as a Plant Manager at Global Mushrooms Ltd., running Arun Engineers and Services, and leading ARVS Power Solutions Pvt. Ltd. as Managing Director.
            </p>

            {/* Achievement Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
              <div className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Army Discipline</h4>
                  <p className="text-[11px] text-slate-500 font-semibold leading-normal mt-0.5">
                    Para Military Force veteran infusing absolute precision and dedication to B2B power operations.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0 mt-0.5">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Industrial Autonomy</h4>
                  <p className="text-[11px] text-slate-500 font-semibold leading-normal mt-0.5">
                    Former Plant Manager at Global Mushrooms, directing cross-functional engine installations.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase">EQ International Award</h4>
                  <p className="text-[11px] text-slate-500 font-semibold leading-normal mt-0.5">
                    Recognized for excellence by EQ International for MNRE compliance projects.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E31E24] flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Business Excellence</h4>
                  <p className="text-[11px] text-slate-500 font-semibold leading-normal mt-0.5">
                    Honored by the All India Achievers Foundation for driving outstanding B2B performance.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
