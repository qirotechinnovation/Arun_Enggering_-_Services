import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

// Import local social icons
import fbIcon from '../../assets/footer/facebook.png';
import instaIcon from '../../assets/footer/instagram.png';
import ytIcon from '../../assets/footer/youtube.png';
import waIcon from '../../assets/footer/Whatsapp.png';

const Footer = () => {
  return (
    <footer className="bg-[#F4F4F4] text-slate-800 relative font-sans border-t border-slate-200 overflow-hidden">
      
      {/* ── TOP SECTION: LINKS GRID ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-12 text-left">

          {/* Column 1 — Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 text-[11px] sm:text-xs md:text-sm font-bold text-slate-500">
              <li><Link to="/" className="hover:text-[#E31E24] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#E31E24] transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-[#E31E24] transition-colors">Products</Link></li>
              <li><Link to="/services" className="hover:text-[#E31E24] transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-[#E31E24] transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-[#E31E24] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 2 — Products */}
          <div className="space-y-6">
            <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-3 text-[11px] sm:text-xs md:text-sm font-bold text-slate-500">
              <li><Link to="/products/pinnacle-gensets" className="hover:text-[#E31E24] transition-colors">Pinnacle Silent Gensets</Link></li>
              <li><Link to="/products/eicher-engines" className="hover:text-[#E31E24] transition-colors">Eicher Engines</Link></li>
              <li><Link to="/products/eicher-engines" className="hover:text-[#E31E24] transition-colors">TMTL Engines</Link></li>
              <li><Link to="/products/agro-engines" className="hover:text-[#E31E24] transition-colors">Agro Industrial Engines</Link></li>
              <li><Link to="/products/spare-parts" className="hover:text-[#E31E24] transition-colors">Genuine Spares</Link></li>
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="space-y-6">
            <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3 text-[11px] sm:text-xs md:text-sm font-bold text-slate-500">
              <li><Link to="/services/generator-servicing" className="hover:text-[#E31E24] transition-colors">DG Installation</Link></li>
              <li><Link to="/services/amc" className="hover:text-[#E31E24] transition-colors">Annual Maintenance (AMC)</Link></li>
              <li><Link to="/services/emergency-support" className="hover:text-[#E31E24] transition-colors">Emergency Repair</Link></li>
              <li><Link to="/services/dg-rental" className="hover:text-[#E31E24] transition-colors">DG Rental</Link></li>
              <li><Link to="/services/alternator-repair" className="hover:text-[#E31E24] transition-colors">Alternator Rewinding</Link></li>
            </ul>
          </div>

          {/* Column 4 — Contact Details */}
          <div className="space-y-6">
            <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider">
              Contact AES
            </h4>
            <ul className="space-y-3 text-[11px] sm:text-xs md:text-sm font-bold text-slate-500 break-all">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <span className="break-words">Plot No. 42, Industrial Area, Hubli, KA</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-slate-400" />
                <a href="tel:+919370854110" className="hover:text-[#E31E24] transition-colors whitespace-nowrap">+91 93708 54110</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-slate-400" />
                <a href="mailto:info@arunengineers.com" className="hover:text-[#E31E24] transition-colors break-all">info@arunengineers.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── MIDDLE SECTION: LOGO & SOCIAL BAR (HONEYWELL STYLE) ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="border-t border-slate-200 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo (Honeywell style left-aligned) */}
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Arun Engineers Logo" 
              className="h-14 w-auto object-contain"
            />
          </div>

          {/* Contact Us link & Social Links (Right-aligned, clean layout) */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-end gap-6 sm:gap-8 text-xs sm:text-sm font-extrabold text-slate-700">
            <Link to="/contact" className="hover:text-[#E31E24] transition-colors">Contact Us</Link>
            
            <div className="flex items-center gap-3">
              <span className="text-slate-400 font-bold mr-1">Follow Us</span>
              <a href="#" className="transition-all hover:scale-110 active:scale-95" aria-label="Facebook">
                <img src={fbIcon} alt="Facebook" className="w-8 h-8 object-contain rounded-full shadow-xs bg-slate-100 border border-slate-200" />
              </a>
              <a href="#" className="transition-all hover:scale-110 active:scale-95" aria-label="Instagram">
                <img src={instaIcon} alt="Instagram" className="w-8 h-8 object-contain rounded-full shadow-xs bg-slate-100 border border-slate-200" />
              </a>
              <a href="#" className="transition-all hover:scale-110 active:scale-95" aria-label="YouTube">
                <img src={ytIcon} alt="YouTube" className="w-8 h-8 object-contain rounded-full shadow-xs bg-slate-100 border border-slate-200" />
              </a>
              <a href="https://wa.me/919370854110" target="_blank" rel="noopener noreferrer" className="transition-all hover:scale-110 active:scale-95" aria-label="WhatsApp">
                <img src={waIcon} alt="WhatsApp" className="w-8 h-8 object-contain rounded-full shadow-xs bg-slate-100 border border-slate-200" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM SECTION: COPYRIGHT & TERMS (HONEYWELL STYLE) ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="border-t border-slate-200 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-400 text-center md:text-left">
          {/* Copyright Left */}
          <div>
            <span>Copyright © 2026 Arun Engineers & Services Inc.</span>
          </div>

          {/* Terms & Development Right */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-end">
            <span className="flex items-center gap-1 text-[#E31E24] uppercase text-[10px] font-black tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> ISO 9001:2008
            </span>
            <span>|</span>
            <a href="https://qirotec.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#E31E24] transition-colors text-slate-500">
              Developed by Qiro Tech Innovation Pvt. Ltd.
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;

