import React from 'react';
import { Award, Trophy, HeartHandshake, ShieldCheck, Users, Sparkles, Star } from 'lucide-react';

// Original real photos from src/assets/Team & Founder
import arunImg from '../../assets/FOUNDER & DIRECTOR/1.png';
import sanjeevImg from '../../assets/Team/Sanjeev Y. Chimmalagi.jpg';
import deepaImg from '../../assets/Team/Deepa V. Talekar.png';
import keertiImg from '../../assets/Team/Keerti Y. B..jpg';
import kavyaImg from '../../assets/Team/Kavya G..jpg';
import geethaImg from '../../assets/Team/Geetha P..png';
import anilImg from '../../assets/Team/Anil Angadi.png';

// District Technicians
import shrinathImg from '../../assets/Team/Shrinath.png';
import gopalImg from '../../assets/Team/Gopal.png';
import raghuImg from '../../assets/Team/Raghu.png';
import mohanImg from '../../assets/Team/Mohan.png';
import shivakumarImg from '../../assets/Team/Shivakumar.png';
import vinayImg from '../../assets/Team/Vinay.png';
import shivanandImg from '../../assets/Team/Shivanand.png';

const coreValues = [
  {
    title: "Customer",
    quote: "We may not be able to wipe the sweat from the customer's brow, but we can certainly put a smile on their face.",
    desc: "Placing client satisfaction, 24x7 readiness, and long-term uptime above all else.",
    icon: HeartHandshake,
    accent: "from-red-500 to-rose-600"
  },
  {
    title: "Quality",
    quote: "An uncompromising focus on quality, not just in products, but in all that we do.",
    desc: "Strict adherence to OEM benchmarks, ISO standards, and precision calibration.",
    icon: ShieldCheck,
    accent: "from-blue-600 to-indigo-600"
  },
  {
    title: "People",
    quote: "We are not just individuals doing our respective jobs. We are partners in progress. Our people matter.",
    desc: "Empowering our 15+ engineering staff and field technicians with continuous training.",
    icon: Users,
    accent: "from-emerald-500 to-teal-600"
  },
  {
    title: "Trust",
    quote: "We value trust and long-term relationships with stakeholders, we live by it.",
    desc: "Over 16+ years of honest engineering, authentic billing, and genuine spare parts.",
    icon: Star,
    accent: "from-amber-500 to-orange-600"
  },
  {
    title: "Ethics",
    quote: "Our strong foundation has been ethical practices, open and transparent operations.",
    desc: "Uncompromising integrity across government, enterprise, and retail dealings.",
    icon: Award,
    accent: "from-purple-600 to-indigo-700"
  },
  {
    title: "Environment & Change",
    quote: "We create value by anticipating, preparing and facing changes in a world where the only thing permanent is change itself.",
    desc: "Committed to eco-friendly CPCB IV+ emission compliance and societal contribution.",
    icon: Sparkles,
    accent: "from-green-600 to-emerald-700"
  }
];

const teamHierarchy = [
  {
    role: "Proprietor & Leadership",
    members: [
      { 
        name: "Capt. Arun Y. Chimmalagi", 
        title: "Proprietor / Founder Director (Retd. Ex-Indian Army)", 
        phone: "9449084551", 
        tag: "Management",
        image: arunImg 
      },
      { 
        name: "Sanjeev Y. Chimmalagi", 
        title: "Service Manager", 
        phone: "9483504551", 
        tag: "Operations",
        award: "24*7 Service Leadership Award",
        image: sanjeevImg 
      }
    ]
  },
  {
    role: "Administration & Customer Operations",
    members: [
      { 
        name: "Deepa V. Talekar", 
        title: "Accounts & Finance", 
        phone: "9353171637", 
        award: "Best Performer Accounts & Finance",
        image: deepaImg 
      },
      { 
        name: "Keerti Y. B.", 
        title: "MIS [HF]", 
        phone: "7899193039", 
        award: "MIS Best Performer Award",
        image: keertiImg 
      },
      { 
        name: "Kavya G.", 
        title: "MIS [Eicher]", 
        phone: "97317 56691", 
        award: "MIS Support Excellence Award",
        image: kavyaImg 
      },
      { 
        name: "Geetha P.", 
        title: "Retail In-Charge", 
        phone: "7411262984", 
        award: "Best Retail Incharge Award",
        image: geethaImg 
      },
      { 
        name: "Anil Angadi", 
        title: "Store & Inventory In-Charge", 
        phone: "7760176333", 
        tag: "Spares Depot",
        image: anilImg 
      }
    ]
  },
  {
    role: "Field Engineering & Regional District Technicians",
    members: [
      { name: "Shrinath", title: "Field Service Technician", district: "Belgaum", phone: "9620119611", image: shrinathImg },
      { name: "Gopal", title: "Field Service Technician", district: "Belgaum", phone: "7349613397", image: gopalImg },
      { name: "Raghu", title: "Field Service Technician", district: "Koppal", phone: "8618730589", image: raghuImg },
      { name: "Mohan", title: "Field Service Technician", district: "Shimoga", phone: "9060673091", image: mohanImg },
      { name: "Shivakumar", title: "Field Service Technician", district: "Bagalkote", phone: "9686321512", image: shivakumarImg },
      { name: "Vinay", title: "Field Service Technician", district: "Dharwad - Haveri", phone: "8495946311", image: vinayImg },
      { name: "Shivanand", title: "Field Service Technician", district: "Gadag - Haveri", phone: "9611957482", image: shivanandImg }
    ]
  }
];

const TeamAndValues = () => {
  return (
    <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200 scroll-animate">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Organisation Chart & District Technicians */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono block">
              Organizational Chart
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
              Arun Engineers Present Teams at Hubli
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              From 1 person in 2008 to a robust 15+ member dedicated workforce with district-level on-ground technicians across Karnataka.
            </p>
          </div>

          <div className="space-y-12">
            {teamHierarchy.map((tier, tIdx) => (
              <div key={tIdx} className="space-y-5">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                  <span className="w-3 h-3 rounded-full bg-[#E31E24]" />
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
                    {tier.role}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {tier.members.map((mem, mIdx) => (
                    <div 
                      key={mIdx} 
                      className="bg-white border border-slate-200 rounded-3xl p-5 hover:border-[#E31E24] hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between group"
                    >
                      <div className="space-y-4">
                        {/* Member Photo */}
                        <div className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-inner relative flex items-center justify-center">
                          <img 
                            src={mem.image} 
                            alt={mem.name} 
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                          />
                          {mem.district && (
                            <span className="absolute top-3 right-3 text-[10px] bg-[#E31E24] text-white font-mono font-bold px-2.5 py-1 rounded-full shadow-md">
                              {mem.district}
                            </span>
                          )}
                        </div>

                        <div>
                          <div className="font-black text-slate-900 text-base leading-tight">
                            {mem.name}
                          </div>
                          <div className="text-xs text-slate-500 font-medium mt-1 leading-snug">
                            {mem.title}
                          </div>
                        </div>

                        {mem.award && (
                          <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span className="truncate">{mem.award}</span>
                          </div>
                        )}
                      </div>

                      {mem.phone && (
                        <a 
                          href={`tel:${mem.phone.replace(/\s+/g, '')}`} 
                          className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-2 text-xs font-mono font-bold text-[#E31E24] hover:text-slate-900 transition-colors"
                        >
                          <span>📞</span>
                          <span>{mem.phone}</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TeamAndValues;
