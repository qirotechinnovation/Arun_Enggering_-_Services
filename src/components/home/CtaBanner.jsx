import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ctaBg from '../../assets/Home/cta_bg.jpg';

gsap.registerPlugin(ScrollTrigger);

const CtaBanner = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state via GSAP (not CSS class) to avoid Tailwind conflict
      gsap.set(sectionRef.current.querySelectorAll('.cta-item'), { opacity: 0, y: 30 });

      // Zoom background slightly
      gsap.fromTo(
        sectionRef.current.querySelector('.bg-img-wrap'),
        { scale: 1.08 },
        {
          scale: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Slide up content elements
      gsap.to(sectionRef.current.querySelectorAll('.cta-item'), {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 text-white text-center relative overflow-hidden"
    >
      {/* Background Image — slight blur so text pops */}
      <div className="absolute inset-0 z-0 bg-img-wrap">
        <img
          src={ctaBg}
          alt=""
          className="w-full h-full object-cover object-center scale-105 blur-[1px]"
        />
      </div>

      {/* Dark gradient overlay — top-to-bottom */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/55 to-black/78" />
      {/* Radial vignette for cinematic depth */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.50)_100%)]" />

      {/* Content — z-20 safely above all overlays */}
      <div
        className="max-w-4xl mx-auto px-6 relative z-20 space-y-6"
        style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85)' }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight cta-item">
          Power cut? Need a DG urgently?<br />
          <span className="text-[#E31E24]">
            We are available 24x7 — Sales, Rental, Service, AMC.
          </span>
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 cta-item">
          <a
            href="tel:+919370854110"
            className="bg-[#E31E24] hover:bg-[#B81D24] text-white font-black px-8 py-4 rounded-xl text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-[#E31E24] cursor-pointer"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call Now</span>
          </a>

          <a
            href="https://wa.me/919370854110"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25d366] hover:bg-[#20ba5a] text-white font-black px-8 py-4 rounded-xl text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp Us</span>
          </a>

          <Link
            to="/contact"
            className="bg-[#111827] hover:bg-slate-800 text-white font-black px-8 py-4 rounded-xl text-sm transition-all hover:scale-105 active:scale-95 flex items-center justify-center border border-slate-900 shadow-xl"
          >
            <span>Get Quote</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;


