import React, { useRef, useLayoutEffect } from 'react';
import PageTransition from '../components/shared/PageTransition';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { useSmoothScroll } from '../utils/smoothScroll';

// Section Components
import AboutHero from '../components/about/AboutHero';
import FindRightSystem from '../components/about/FindRightSystem';
import IndustrialApplications from '../components/about/IndustrialApplications';
import BrandFamily from '../components/about/BrandFamily';
import Capabilities from '../components/about/Capabilities';
import TeamAndValues from '../components/about/TeamAndValues';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useSmoothScroll();
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // General scroll animations
      gsap.utils.toArray('.scroll-animate').forEach((el) => {
        gsap.fromTo(el, 
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <PageTransition>
      <div ref={containerRef} className="font-sans text-[#111827] bg-white mt-[80px] text-left overflow-x-hidden">
        <AboutHero />
        <FindRightSystem />
        <IndustrialApplications />
        <BrandFamily />
        <TeamAndValues />
        <Capabilities />
      </div>
    </PageTransition>
  );
};

export default About;
