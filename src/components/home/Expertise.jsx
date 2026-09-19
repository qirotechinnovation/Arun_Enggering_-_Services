import React, { useRef, useLayoutEffect, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { useSmoothScroll } from '../../utils/smoothScroll';
import gradientBg from '../../assets/About/gradient.png';

gsap.registerPlugin(ScrollTrigger);

const homeServices = services.slice(0, 5);

const Expertise = () => {
  useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const panelsRef = useRef([]);

  useLayoutEffect(() => {
    // 1. Safe GSAP Context for React 18+ double-render cleanup
    let ctx = gsap.context(() => {
      const panels = panelsRef.current.filter(Boolean);
      if (panels.length === 0 || !wrapperRef.current || !stickyRef.current) return;

      const totalPanels = panels.length;
      const scrollDistance = (totalPanels - 1) * window.innerHeight * 1.2;

      // Initial setup: Pehla panel standard position par, baaki sare Bottom-Right (100%, 100%) par
      panels.forEach((panel, i) => {
        gsap.set(panel, {
          position: "absolute",
          inset: 0,
          xPercent: i === 0 ? 0 : 100,
          yPercent: i === 0 ? 0 : 100,
          zIndex: i + 1,
        });

        // Text entrance initial state
        const textEl = panel.querySelector('.animate-text-element');
        if (textEl && i !== 0) {
          gsap.set(textEl, { y: 50, opacity: 0 });
        }
      });

      // Master ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stickyRef.current,
          start: "top 110px", // Navbar offset
          end: () => `+=${scrollDistance}`,
          pin: true, // GSAP pinning handle kar raha hai
          scrub: 0.6, // Smooth scrubbing
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (totalPanels - 1),
            duration: { min: 0.3, max: 0.7 },
            delay: 0.05,
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (totalPanels - 1));
            setActiveIndex(idx);
          },
        },
      });

      // Honeywell-style Transitions Loop
      for (let i = 0; i < totalPanels - 1; i++) {
        const currentPanel = panels[i];
        const nextPanel = panels[i + 1];
        const currentText = currentPanel.querySelector('.animate-text-element');
        const nextText = nextPanel.querySelector('.animate-text-element');

        const stepTime = i; // Exact sync point

        // 1. Current Panel Top-Left translate hota hai (-100%, -100%)
        tl.to(currentPanel, {
          xPercent: -100,
          yPercent: -100,
          ease: "none",
          duration: 1,
        }, stepTime);

        // 2. Outgoing text animation (Top-Right upwards movement)
        if (currentText) {
          tl.to(currentText, {
            xPercent: 30,
            yPercent: -60,
            opacity: 0,
            ease: "power1.in",
            duration: 0.6,
          }, stepTime);
        }

        // 3. Next Panel enters diagonally from Bottom-Right (100%, 100%) to (0,0)
        tl.to(nextPanel, {
          xPercent: 0,
          yPercent: 0,
          ease: "none",
          duration: 1,
        }, stepTime);

        // 4. Incoming text enters smoothly with delayed fade-up
        if (nextText) {
          tl.to(nextText, {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            duration: 0.6,
          }, stepTime + 0.4);
        }
      }
    }, wrapperRef);

    // Cleanup function
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative bg-white block w-full overflow-hidden"
    >
      {/* Mobile Header */}
      <div className="text-center py-12 px-6 md:hidden border-b border-slate-200 bg-white">
        <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-widest block mb-2 font-mono">
          SERVICES
        </span>
        <h2 className="text-2xl font-black text-[#1F2937] font-sans">
          Our Core Power Solutions
        </h2>
        <p className="text-xs text-slate-500 font-semibold mt-1">
          SLA-driven B2B industrial support services.
        </p>
      </div>

      {/* Pinned Sticky Container (GSAP Pinning applied here) */}
      <div
        ref={stickyRef}
        className="w-full h-[calc(100vh-110px)] relative overflow-hidden bg-white border-y border-slate-100"
      >
        {/* Slide Bar Indicator */}
        <div className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-3.5 z-40 pointer-events-none">
          {homeServices.map((_, idx) => (
            <div
              key={idx}
              className={`w-1 transition-all duration-300 rounded-full ${activeIndex === idx ? 'h-8 bg-[#E31E24]' : 'h-3 bg-slate-200'
                }`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="hidden md:flex absolute left-8 bottom-12 items-baseline gap-1.5 z-40 font-sans pointer-events-none">
          <span className="text-3xl font-black text-slate-900 leading-none">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-xs font-extrabold text-slate-400">
            / {String(homeServices.length).padStart(2, '0')}
          </span>
        </div>

        {/* Cards mapping */}
        {homeServices.map((spec, i) => (
          <div
            key={spec.id}
            ref={(el) => (panelsRef.current[i] = el)}
            className="absolute inset-0 w-full h-full flex flex-col md:flex-row overflow-hidden bg-white border-b border-slate-200 md:border-none"
          >
            <div className="w-full h-full flex flex-col md:flex-row relative z-10 bg-white">

              {/* Image Frame (60% Width) */}
              <div className="w-full md:w-[60%] flex-1 md:h-full relative overflow-hidden bg-white shrink-0 p-4 md:p-8 lg:p-12 flex items-center justify-center">
                <div className="w-full h-full relative overflow-hidden rounded-md md:rounded-lg border border-slate-200/60 shadow-xl bg-white">
                  {spec.image && (
                    <img
                      src={spec.image}
                      alt={spec.name}
                      className="w-full h-full object-cover relative z-0"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-none from-black/50 via-transparent to-transparent pointer-events-none z-20" />
                </div>
              </div>

              {/* Text Area (40% Width) - Background image scaled responsively to show on mobile and desktop */}
              <div 
                className="w-full md:flex-1 shrink-0 p-6 md:p-10 lg:p-16 flex flex-col justify-between relative z-10 text-left md:border-l border-slate-100 bg-no-repeat bg-cover md:bg-[length:135%_auto] bg-right-bottom md:bg-[position:top_right]"
                style={{ 
                  backgroundImage: `url(${gradientBg})`
                }}
              >
                <div className="hidden md:block">
                  <span className="text-[10px] font-black text-[#E31E24] uppercase tracking-[0.2em] font-mono">
                    Our Specialties
                  </span>
                  <h3 className="text-xs font-extrabold text-slate-400 mt-1 font-sans">
                    Arun Engineers & Services — Hubli
                  </h3>
                </div>

                <div className="animate-text-element flex flex-col gap-4.5 my-auto max-w-md w-full">
                  <span className="text-7xl md:text-8xl font-black text-slate-100 font-sans tracking-tight mb-2 select-none leading-none block">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="text-[9px] font-black text-[#E31E24] uppercase tracking-[0.25em] font-mono block">
                    {spec.name.includes("Sales") ? "Eicher Authorized" : "B2B Solutions"}
                  </span>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    {spec.name}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                    {spec.tagline}
                  </p>

                  {spec.hasDetail && (
                    <div className="pt-2">
                      <Link
                        to={`/services/${spec.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-black text-[#E31E24] hover:text-[#B81D24] uppercase tracking-wider transition-all hover:gap-2.5"
                      >
                        <span>Explore Service Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="hidden md:flex items-center gap-2 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 text-[#E31E24]" />
                  SLA-driven support SLA contract
                </div>
              </div>

              {/* Mobile count */}
              <div className="absolute top-4 right-4 bg-black/60 text-white font-mono text-xs px-3 py-1.5 rounded-full md:hidden z-20">
                {String(i + 1).padStart(2, '0')} / {String(homeServices.length).padStart(2, '0')}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Expertise;