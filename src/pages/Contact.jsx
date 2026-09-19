import React, { useRef, useLayoutEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, ShieldAlert, MessageSquare, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/shared/PageTransition';
import ContactForm from '../components/contact/ContactForm';
import DistrictMap from '../components/contact/DistrictMap';
import { districtLocations } from '../data/districtLocations';
import { useSmoothScroll } from '../utils/smoothScroll';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import contactHeroBg from '../assets/Contact/contact_hero_map.png';

gsap.registerPlugin(ScrollTrigger);

const contactDetails = [
  {
    icon: MapPin,
    label: 'HEAD OFFICE',
    value: 'Arun Engineers and Services\nPlot No. 42, Industrial Area,\nHubli, Dharwad District, Karnataka — 580004',
    cta: null,
    color: '#E31E24',
  },
  {
    icon: Phone,
    label: 'CONTACT DETAILS',
    value: 'Phone: +91-93708 54110\n24x7 Emergency: +91-93708 54110\nWhatsApp: +91-93708 54110',
    cta: 'tel:+919370854110',
    ctaText: 'Call Now',
    color: '#16a34a',
  },
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'info@arunengineers.com',
    cta: 'mailto:info@arunengineers.com',
    ctaText: 'Send Email',
    color: '#2563eb',
  },
  {
    icon: Clock,
    label: 'OFFICE HOURS',
    value: 'Mon–Sat, 9:00 AM – 6:30 PM',
    sub: '24x7 Emergency Help Available',
    cta: null,
    color: '#E31E24',
  },
];

const whyUs = [
  { icon: ShieldAlert, text: 'ISO 9001:2008 Certified' },
  { icon: Zap,         text: 'Emergency 24/7 Response' },
  { icon: CheckCircle, text: '15+ Years of Experience' },
  { icon: MessageSquare, text: 'Dedicated Account Manager' },
];

const Contact = () => {
  useSmoothScroll();
  const [activeDistrict, setActiveDistrict] = useState(null);
  const heroRef        = useRef(null);
  const cardsRef       = useRef([]);
  const formRef        = useRef(null);
  const coverageRef    = useRef(null);
  const districtMapRef = useRef(null);   
  const mapSectionRef  = useRef(null);   

  const handleDistrictClick = (name) => {
    setActiveDistrict(name);
    if (window.innerWidth < 1024) {
      mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => districtMapRef.current?.flyToDistrict(name), 400);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current.querySelectorAll('.hero-anim'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { x: -60, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
          }
        );
      });

      gsap.fromTo(formRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none reverse' } }
      );

      gsap.fromTo(coverageRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: coverageRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div className="font-sans text-slate-800 bg-[#F8FAFC] mt-[80px] text-left">

        {/* Background Decorative Blobs */}
        <div className="absolute top-[30%] left-[5%] w-96 h-96 rounded-full bg-[#E31E24]/5 blur-3xl pointer-events-none z-0" />
        <div className="absolute top-[60%] right-[5%] w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none z-0" />

        {/* ── 1. CUMMINS-STYLE HERO SECTION WITH CUT-OUT CONTAINER ── */}
        <section ref={heroRef} className="relative w-full min-h-[520px] md:min-h-[560px] bg-slate-900 overflow-hidden flex items-center py-12 md:py-0">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src={contactHeroBg} 
              alt="Contact us background" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
          </div>

          {/* Floating Cut-out White Panel */}
          <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
            <div className="max-w-[620px] bg-white text-[#111827] px-7 pt-8 pb-9 sm:px-9 sm:py-10 md:p-12 lg:p-14 shadow-2xl rounded-tl-[3.5rem] rounded-tr-[3.5rem] rounded-bl-[3.5rem] relative overflow-hidden">
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                <span className="hero-anim text-[9px] sm:text-[10px] font-black text-[#E31E24] uppercase tracking-[0.2em] sm:tracking-[0.25em] font-mono block text-left">
                  Arun Engineers & Services
                </span>
                <h1 className="hero-anim text-[1.35rem] sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#111827] leading-[1.22] tracking-tight text-left">
                  Let's Power Your Business Forward
                </h1>
                <p className="hero-anim text-xs sm:text-sm md:text-base text-slate-500 font-medium leading-relaxed text-left">
                  Have questions about generator sales, DG rentals, AMC contracts, or need 24/7 emergency breakdown support? Our engineering team is ready to respond.
                </p>
                <div className="hero-anim pt-2 sm:pt-4 flex flex-wrap items-center gap-3.5 sm:gap-5 md:gap-6">
                  <button 
                    onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })} 
                    className="inline-block bg-[#E31E24] hover:bg-slate-900 text-white text-[11px] sm:text-xs font-black tracking-wider px-5 py-2.5 sm:px-7 sm:py-3.5 md:px-8 md:py-4 rounded-full transition-colors duration-300 border-0 cursor-pointer shadow-md shadow-[#E31E24]/20"
                  >
                    Send message
                  </button>
                  <Link 
                    to="/services" 
                    className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black tracking-wider text-[#111827] hover:text-[#E31E24] transition-colors"
                  >
                    Explore services <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Main Content: Unified Split Card ────────────────────────────────────── */}
        <section className="py-10 px-6 md:px-10 max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white">
            
            {/* Left Side: Coordinates Panel (Clean Light Theme) */}
            <div className="lg:col-span-5 bg-white border-r border-slate-200/80 p-8 sm:p-10 text-slate-800 flex flex-col justify-between space-y-8 relative">
              
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono block">Our Coordinates</span>
                  <h2 className="text-2xl md:text-3xl font-black text-[#111827] mt-2 tracking-tight leading-tight">
                    Arun Engineers &<br />Services
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold mt-2 leading-relaxed">
                    Have any questions or need emergency support? Reach out using our official coordinates.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactDetails.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        ref={(el) => (cardsRef.current[i] = el)}
                        className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl shadow-xs hover:shadow-md hover:border-slate-300 hover:bg-slate-100/50 transition-all duration-300 group flex gap-4 items-start"
                      >
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 shadow-xs"
                          style={{ background: `${item.color}15` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: item.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-1 font-mono">
                            {item.label}
                          </span>
                          <p className="text-xs font-semibold text-slate-800 leading-snug whitespace-pre-line">
                            {item.value}
                          </p>
                          {item.sub && (
                            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{item.sub}</p>
                          )}
                          {item.cta && (
                            <a
                              href={item.cta}
                              className="inline-flex items-center gap-1.5 mt-2 text-[10px] font-black uppercase tracking-wider transition-all hover:gap-2.5 border-0"
                              style={{ color: '#E31E24' }}
                            >
                              {item.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom tag line inside panel */}
              <div className="relative z-10 pt-4 border-t border-slate-200/80 text-[10px] text-slate-500 font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24]" />
                Authorized Kirloskar Generator Service & Dealer
              </div>
            </div>

            {/* Right Side: Form (Clean Light Theme) */}
            <div ref={formRef} className="lg:col-span-7 p-5 sm:p-10 md:p-14 lg:p-16 bg-white relative flex flex-col justify-center">
              <div className="w-full max-w-xl mx-auto">
                <ContactForm isNested={true} />
              </div>
            </div>

          </div>
        </section>

        {/* ── District Coverage & Interactive Map Split Section (Dashboard Layout with Padding) ───────────────────────────── */}
        <section ref={coverageRef} className="max-w-[1400px] mx-auto px-4 md:px-8 pb-10 relative z-10">
          <div className="bg-white rounded-3xl border border-slate-200/80 relative overflow-hidden shadow-2xl">

            <div className="relative z-10 flex flex-col lg:flex-row items-stretch min-h-[600px] lg:h-[650px] w-full">
            
            {/* Left Side: Districts List */}
            <div className="w-full lg:w-[35%] xl:w-[30%] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200/80 space-y-6 shrink-0 bg-white">
              <div>
                <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-widest font-mono block">Branch Offices</span>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mt-1">
                  District-wise Coverage
                </h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-2">
                  We serve 14 districts across Karnataka. Click any district below — the map will fly to that location and show the nearest service pin.
                </p>
              </div>

              {/* All districts scrollable list */}
              <div data-lenis-prevent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[340px] lg:max-h-full overflow-y-auto pr-2 custom-scrollbar flex-1 lg:my-4">
                {districtLocations.map((loc) => {
                  const isHQ = loc.type === 'hq';
                  const isActive = activeDistrict === loc.name;
                  return (
                    <button
                      key={loc.name}
                      onClick={() => handleDistrictClick(loc.name)}
                      className={`
                        group relative flex items-center gap-3 p-3 rounded-xl border text-left
                        transition-all duration-300 cursor-pointer w-full shadow-xs
                        ${isHQ
                          ? isActive
                            ? 'bg-[#E31E24] border-[#E31E24] text-white hover:scale-[1.02] shadow-[#E31E24]/25 shadow-md'
                            : 'bg-[#E31E24]/10 border-[#E31E24]/30 hover:bg-[#E31E24]/25 hover:border-[#E31E24]/70 hover:scale-[1.02] text-[#E31E24]'
                          : isActive
                            ? 'bg-[#E31E24] border-[#E31E24] text-white hover:scale-[1.02] shadow-[#E31E24]/25 shadow-md'
                            : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100 hover:border-slate-300 hover:scale-[1.02] hover:text-[#E31E24]'
                        }
                      `}
                    >
                      {/* Pin dot */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all
                        ${isActive 
                          ? 'bg-white/20'
                          : 'bg-[#E31E24]/15'}`}>
                        <MapPin className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#E31E24]'}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className={`text-[8px] font-black uppercase tracking-widest block 
                          ${isActive 
                            ? 'text-white/80'
                            : 'text-[#E31E24]'}`}>
                          {isHQ ? 'HEAD OFFICE' : 'SERVICE ZONE'}
                        </span>
                        <h4 className={`text-xs font-black leading-tight truncate 
                          ${isActive ? 'text-white' : 'text-slate-700'}`}>
                          {isHQ ? `${loc.name} (HQ)` : loc.name}
                        </h4>
                      </div>

                      <ArrowRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-200 
                        ${isActive 
                          ? 'text-white'
                          : 'text-[#E31E24]'}`} />
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <a
                  href="tel:+919370854110"
                  className="inline-flex w-full justify-center items-center gap-2 bg-[#E31E24] hover:bg-[#B81D24] text-white font-extrabold px-6 py-4 rounded-xl text-xs transition-all hover:scale-105 active:scale-95 border-0 cursor-pointer shadow-lg shadow-[#E31E24]/15"
                >
                  <Phone className="w-4 h-4" />
                  Call nearest branch
                </a>
              </div>
            </div>

              {/* Right Side: Map */}
              <div className="w-full lg:flex-1 h-[500px] lg:h-full flex flex-col bg-slate-50">
                <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#E31E24]/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-4.5 h-4.5 text-[#E31E24]" />
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider font-mono">Interactive Coverage Map</p>
                      <p className="text-xs font-extrabold text-slate-800 mt-0.5">
                        Hubli HQ & 14 Districts Service Coverage
                      </p>
                    </div>
                  </div>
                </div>

                {/* Leaflet Map component */}
                <div ref={mapSectionRef} className="w-full flex-1 h-full min-h-[350px]">
                  <DistrictMap ref={districtMapRef} />
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  );
};

export default Contact;


