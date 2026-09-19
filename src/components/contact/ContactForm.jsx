import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { MAIL_CONFIG } from '../../config/mailConfig';

const TO_EMAIL = MAIL_CONFIG.TO_EMAIL;

const districts = [
  'Belagavi', 'Dharwad', 'Uttara Kannada', 'Haveri', 'Gadag', 'Koppal',
  'Davanagere', 'Ballari', 'Vijayapura', 'Bagalkot',
  'Kalaburagi', 'Bidar', 'Raichur', 'Yadgir'
];

const requirements = [
  { value: 'New DG', label: 'New DG' },
  { value: 'Rental DG', label: 'Rental DG' },
  { value: 'AMC', label: 'AMC' },
  { value: 'DG Service', label: 'DG Service' },
  { value: 'Alternator Repair', label: 'Alternator Repair' },
  { value: 'TSP', label: 'TSP' },
  { value: 'Spare Parts', label: 'Spare Parts' },
  { value: 'Other', label: 'Other' }
];

const ContactForm = ({ isNested = false }) => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    district: '',
    subject: '', // acts as requirement type
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) {
      setErrors(errs => ({ ...errs, [name]: null }));
    }
  };

  const handleRequirementSelect = (value) => {
    setForm(f => ({ ...f, subject: value }));
    if (errors.subject) {
      setErrors(errs => ({ ...errs, subject: null }));
    }
  };

  const validate = () => {
    const temp = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      temp.name = "Name is required.";
    }
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.trim())) {
      temp.phone = "Phone number is required.";
    }
    if (!form.district) {
      temp.district = "Please select a district.";
    }
    if (!form.subject) {
      temp.subject = "Please select a requirement type.";
    }
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const contactId = `AES-MSG-${Date.now()}`;
    const subjectLine = `${form.subject} — Arun Engineers & Services Inquiry (${contactId})`;

    const emailBody = [
      `══════════════════════════════`,
      `  ARUN ENGINEERS & SERVICES — CONTACT INQUIRY`,
      `══════════════════════════════`,
      ``,
      `Message ID     : ${contactId}`,
      ``,
      `── SENDER DETAILS ───────────`,
      `Name           : ${form.name}`,
      `Phone          : ${form.phone}`,
      `Email          : ${form.email || 'Not provided'}`,
      `District       : ${form.district}`,
      ``,
      `── REQUIREMENT TYPE ─────────`,
      `${form.subject}`,
      ``,
      `── MESSAGE DETAIL ───────────`,
      form.message || 'No additional message',
      ``,
      `══════════════════════════════`,
      `This message was generated from the Contact Us page.`,
    ].join('\n');

    // Detect mobile device
    const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);

    if (isMobile) {
      const mailtoUrl = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
    } else {
      const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TO_EMAIL)}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(emailBody)}`;
      window.open(gmailComposeUrl, '_blank');
    }

    setSuccess(true);
    setForm({ name: '', phone: '', email: '', district: '', subject: '', message: '' });

    // Auto-reset success message after 5 seconds
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className={isNested ? "text-left relative w-full" : "bg-white border-t-4 border-t-[#E31E24] border-x border-b border-slate-200/80 p-4 sm:p-8 rounded-3xl shadow-xl shadow-slate-100 text-left relative overflow-hidden"}>
      {!isNested && <div className="absolute top-0 right-0 w-24 h-24 bg-[#E31E24]/5 rounded-bl-full pointer-events-none" />}

      <h3 
        ref={el => { if (el) el.style.setProperty('text-transform', 'none', 'important'); }}
        className="text-xl font-black text-slate-900 tracking-tight mb-1 flex items-center gap-2"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#E31E24]" />
        Contact form
      </h3>
      <p className="text-xs text-slate-400 font-bold mb-6">
        Fill in your details below and our team will contact you.
      </p>

      <AnimatePresence mode="wait">
        {!success ? (
          <motion.form
            key="contact-form-layout"
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
              <div>
                <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className={`w-full text-xs p-3.5 bg-slate-50/50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 transition-all ${errors.name ? 'border-red-500' : 'border-slate-200/80 focus:border-[#E31E24]'
                    }`}
                />
                {errors.name && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.name}
                  </span>
                )}
              </div>

              <div>
                <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleInputChange}
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  className={`w-full text-xs p-3.5 bg-slate-50/50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 transition-all ${errors.phone ? 'border-red-500' : 'border-slate-200/80 focus:border-[#E31E24]'
                    }`}
                />
                {errors.phone && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
              <div>
                <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address (optional)"
                  className="w-full text-xs p-3.5 bg-slate-50/50 border border-slate-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 transition-all focus:border-[#E31E24]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">District *</label>
                <select
                  name="district"
                  value={form.district}
                  onChange={handleInputChange}
                  className={`w-full text-xs p-3.5 bg-slate-50/50 border rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 transition-all ${errors.district ? 'border-red-500' : 'border-slate-200/80 focus:border-[#E31E24]'
                    }`}
                >
                  <option value="">Select District</option>
                  {districts.map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
                {errors.district && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.district}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">Requirement Type *</label>
              <div className="grid grid-cols-2 gap-2 mt-1">
                {requirements.map(req => {
                  const isSelected = form.subject === req.value;
                  return (
                    <button
                      type="button"
                      key={req.value}
                      onClick={() => handleRequirementSelect(req.value)}
                      className={`p-3 border rounded-xl font-extrabold text-xs text-center transition-all cursor-pointer ${isSelected
                        ? 'bg-[#E31E24] border-[#E31E24] text-white shadow-md shadow-[#E31E24]/25 scale-[1.02]'
                        : 'bg-slate-50/40 border-slate-200/80 text-slate-700 hover:bg-slate-100/50'
                        }`}
                    >
                      {req.label}
                    </button>
                  );
                })}
              </div>
              {errors.subject && (
                <span className="text-[10px] text-red-500 font-bold block mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.subject}
                </span>
              )}
            </div>

            <div>
              <label className="text-[11px] font-black text-slate-500 block mb-1.5 font-mono uppercase tracking-wider">Message Detail</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleInputChange}
                placeholder="Type additional details or requirement specifications here..."
                rows="4"
                className="w-full text-xs p-3.5 bg-slate-50/50 border border-slate-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 transition-all focus:border-[#E31E24]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#E31E24] hover:bg-[#B81D24] text-white font-extrabold py-4 px-8 rounded-xl text-xs transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#E31E24]/20 border-0"
              >
                <Send className="w-4 h-4" />
                <span>Submit details</span>
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success-form-alert"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="text-center py-12 flex flex-col items-center justify-center space-y-3"
          >
            <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
            <h4 className="text-lg font-black text-slate-900">Success!</h4>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-semibold text-center">
              Your inquiry has been processed. Email client has been triggered.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;


