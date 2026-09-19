import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import pinnacleImg from '../../assets/Services/DG Sales.png';
import sparesImg from '../../assets/Services/Genuine Spares.png';

const FindRightSystem = () => {
  return (
    <section id="find-right-system" className="py-24 bg-white border-b border-slate-200 scroll-animate">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 space-y-12">
        {/* Top Thick Line */}
        <div className="w-full h-[3px] bg-slate-900" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left Headline */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight uppercase tracking-tight">
              Find the right power generation system for you
            </h2>
            <div>
              <Link 
                to="/products" 
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider border-b-2 border-slate-900 pb-1 hover:border-[#E31E24] hover:text-[#E31E24] transition-all"
              >
                <span>View all products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Description */}
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-slate-700 font-semibold leading-relaxed">
              With over 15 years of experience innovating the future of power, our industrial generators and integrated power systems are designed to keep your business running smoothly, no matter the load demand.
            </p>
          </div>
        </div>

        {/* Industrial Split Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[16/10] group">
            <img 
              src={pinnacleImg} 
              alt="Industrial Machinery" 
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="text-lg font-black uppercase tracking-tight">Reliable Machinery Sales</h4>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[16/10] group">
            <img 
              src={sparesImg} 
              alt="Service Engineers at Work" 
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="text-lg font-black uppercase tracking-tight">Expert Technical Service</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindRightSystem;
