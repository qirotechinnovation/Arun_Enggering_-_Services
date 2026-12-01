import React, { useState, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import homeOverviewImg from '../../assets/About/overview.jpg';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

gsap.registerPlugin(ScrollTrigger);

const WelcomeSection = () => {
  const sectionRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Smooth fade & slide-in from left for the content card
      gsap.fromTo('.overview-content-card',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Smooth zoom for the background/right image
      gsap.fromTo('.overview-bg-img',
        { scale: 1.1, opacity: 0.8 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white lg:bg-black py-8 px-4 md:px-10 font-sans"
    >
      <div className="max-w-[1400px] mx-auto rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px] border border-slate-100 lg:border-white/5 shadow-2xl">
        
        {/* Left Side: White Content Box */}
        <div className="lg:col-span-5 bg-white p-8 md:p-12 lg:p-16 flex flex-col justify-center items-start text-left z-10 overview-content-card">
          <span className="text-[#E31E24] text-base font-black mb-4 block">
            Destination Zero
          </span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black leading-tight mb-6">
            Welcome to Arun Engineers & Services
          </h2>
          
          <div className="space-y-4 text-sm text-slate-650 leading-relaxed font-semibold mb-8">
            <p>
               a trusted name in the Power Solution Industry since 2008. Founded by Captain Arun Chimmalagi (Retd., Ex-Indian Army), we started as a one-man operation and today stand as a team of 20+ skilled professionals.
            </p>
            <p className={`lg:block ${isExpanded ? 'block' : 'hidden'}`}>
              As the Authorized Service Dealer of EICHER ENGINES (A Unit of TAFE Motors & Tractors Limited) for 14 districts of Karnataka, we provide complete power solutions — from new DG sales and rentals to annual maintenance and round-the-clock servicing.
            </p>
            <p className={`text-[#E31E24] font-bold lg:block ${isExpanded ? 'block' : 'hidden'}`}>
              Now transforming into ARV Power Solutions Private Limited (est. 2016) to serve you even better.
            </p>
          </div>

          <Link 
            to="/about" 
            onClick={(e) => {
              if (window.innerWidth < 1024 && !isExpanded) {
                e.preventDefault();
                setIsExpanded(true);
              }
            }}
            className="inline-block bg-[#E31E24] hover:bg-[#B81D24] text-white font-black text-xs md:text-sm px-8 py-3.5 rounded-full tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 border-0 cursor-pointer shadow-md"
          >
            Read more
          </Link>
        </div>

        {/* Right Side: High-Resolution Industrial Image Column */}
        <div className="lg:col-span-7 relative overflow-hidden min-h-[360px] sm:min-h-[420px] lg:min-h-full">
          <img
            src={homeOverviewImg}
            alt="Arun Engineers and Services Team and Control Panel"
            className="absolute inset-0 w-full h-full object-cover object-center overview-bg-img"
          />
          {/* Subtle dark vignette on right image edge */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10 pointer-events-none" />
        </div>

      </div>
    </section>
  );
};

export default WelcomeSection;
