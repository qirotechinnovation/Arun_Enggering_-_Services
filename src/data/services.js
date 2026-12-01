import dgSalesImg from '../assets/Services/DG Sales.png';
import dgRentalImg from '../assets/Services/DG Rental.png';
import amcImg from '../assets/Services/AMC (Annual Maintenance).jpeg';
import genServImg from '../assets/Services/Generator Servicing.png';
import altRepImg from '../assets/Services/Alternator Repair.png';
import towerServImg from '../assets/Services/Tower Services.png';
import emergencyImg from '../assets/Services/Emergency Support.png';
import sparesImg from '../assets/Services/Genuine Spares.png';

// High resolution genuine facility and on-ground assets
import realVehicleImg from '../assets/Images/WhatsApp Image 2026-09-12 at 11.43.14 AM.jpeg';
import realSparesDepotImg from '../assets/Images/WhatsApp Image 2026-09-12 at 11.43.26 AM.jpeg';
import realSupportOpsImg from '../assets/Images/WhatsApp Image 2026-09-12 at 11.43.22 AM.jpeg';

export const services = [
  {
    id: 1,
    name: "New DG Sales",
    slug: "dg-sales",
    tagline: "Complete range of silent gensets (5–125 kVA) and industrial engines with genuine Eicher/TMTL power.",
    hasDetail: true,
    icon: "Zap",
    image: dgSalesImg,
    specs: [
      { icon: "Zap", label: "CAPACITY RANGE", value: "5 – 125 kVA" },
      { icon: "Settings", label: "INSTALLATION", value: "Turnkey Setup" },
      { icon: "Shield", label: "DEALER SUPPORT", value: "Authorized Dealer" },
      { icon: "Cpu", label: "ENGINE COOPERATION", value: "Eicher & TMTL Partner" }
    ],
    detail: {
      overview: "We help you choose the right capacity for your load — no oversizing, no waste. Installation, commissioning and handover support included.",
      conditions: [
        { title: "Turnkey Installation Support", desc: "Complete civil foundation layout, cabling support, AMF panel tuning, and handover tests designed to ensure smooth power startup." },
        { title: "Genuine Engine Customizations", desc: "Engineered specifically using official Eicher & TMTL engine specs to guarantee top-tier fuel efficiency." },
        { title: "CPCB Norms Compliance", desc: "Gensets are strictly tuned and certified for CPCB noise limits and exhaust emission benchmarks." }
      ],
      treatments: ["Turnkey Delivery", "Civil Foundation Installation", "Earthing Design", "Commissioning Checks"],
      treatmentIntroduction: "Complete support from selecting to running your new industrial gensets.",
      approach: "Standardized Eicher installation guidelines.",
      whenToConsult: "When purchasing backup systems for business or factory."
    }
  },
  {
    id: 2,
    name: "Rental DG / Mobile DG",
    slug: "dg-rental",
    tagline: "DG sets on rent — daily, weekly, monthly or long-term. Wide range of capacities.",
    hasDetail: true,
    icon: "Clock",
    image: dgRentalImg,
    specs: [
      { icon: "Zap", label: "FLEET CAPACITY", value: "15 to 500+ kVA" },
      { icon: "Clock", label: "RESPONSE URGENCY", value: "Immediate Mobilization" },
      { icon: "Settings", label: "DEPLOYMENT METHOD", value: "Operator & Fuel Options" },
      { icon: "ShieldCheck", label: "SLA ASSURANCE", value: "Pre-Tested Generators" }
    ],
    detail: {
      overview: "Emergency power cut? Construction site? Wedding or event? Quick deployment across 14 districts. Fuel and operator options available. Mobile DGs for road/outdoor projects.",
      conditions: [
        { title: "Rapid Transport & Dispatch", desc: "Logistics fleet ready in Hubli to transport mobile DGs to high-altitude or remote field sites within hours." },
        { title: "Operator Shift Coverage", desc: "Certified field engineers available to run the systems during peak event hours to prevent power drops." },
        { title: "Temporary Cabling Setup", desc: "Heavy-duty outdoor cables and junction boxes deployed safely on-site to handle peak amps." }
      ],
      treatments: ["Logistic Delivery", "On-site Cabling", "Operator Shift Deployment", "Fueling Operations"],
      treatmentIntroduction: "Turnkey rental power support.",
      approach: "Pre-tested load audits before transport.",
      whenToConsult: "When emergency backup power is required immediately."
    }
  },
  {
    id: 3,
    name: "AMC (Annual Maintenance)",
    slug: "amc",
    tagline: "Preventive maintenance is cheaper than breakdown repairs.",
    hasDetail: true,
    icon: "ShieldCheck",
    image: amcImg,
    specs: [
      { icon: "Shield", label: "VISITS INCLUDED", value: "Quarterly Routine visits" },
      { icon: "Zap", label: "BREAKDOWN VISIT", value: "Priority 24/7 Dispatch" },
      { icon: "Settings", label: "REPLACEMENTS", value: "100% OEM Spare Parts" },
      { icon: "FileText", label: "REPORT LOGGING", value: "Oil Logs & Health Audits" }
    ],
    detail: {
      overview: "Our AMC plans include: Scheduled servicing as per OEM norms, Priority call-out for breakdowns, Free health check-ups of your DG, Discounted spare parts, Complete service records & reports.",
      conditions: [
        { title: "Preventative Servicing Schedule", desc: "Pre-planned quarterly visits for filter checks, tappet clearance, battery health, and safety shutoff calibrations." },
        { title: "Priority Support SLA", desc: "Priority phone line and rapid service engineer dispatch to minimize downtime during business hours." },
        { title: "Log Book Tracking", desc: "Complete maintenance documentation and sensor health ratings provided to maintain OEM warranty status." }
      ],
      treatments: ["Standard AMC Plans", "Comprehensive AMC Plans", "Battery Health Auditing", "Safety Sensor Calibrations"],
      treatmentIntroduction: "Maintenance plans for peak generator ready-state.",
      approach: "Standardized service log reports matching OEM specifications.",
      whenToConsult: "When aiming for zero-downtime operations and lower overall repair costs."
    }
  },
  {
    id: 4,
    name: "Generator Servicing & Repairs",
    slug: "generator-servicing",
    tagline: "Routine B-checks, load trials and top overhaul of Eicher/TMTL/Pinnacle systems.",
    hasDetail: true,
    icon: "Settings",
    image: genServImg,
    specs: [
      { icon: "Clock", label: "RESPONSE TIMELINE", value: "24 Hours SLA" },
      { icon: "Package", label: "CONSUMABLES", value: "OEM Filters & Lubes" },
      { icon: "Sliders", label: "TESTING PROTOCOL", value: "Load Trial Testing" },
      { icon: "TrendingDown", label: "LABOUR COSTS", value: "Flat Rate Scheduling" }
    ],
    detail: {
      overview: "We perform official B-checks, oil/filter changes, belt tension adjustments, fuel line bleeding, radiator flushing, and valve adjustments to OEM specifications.",
      conditions: [
        { title: "OEM Lubricant Replacement", desc: "We use only premium OEM-approved engine oil and genuine filters to ensure clean friction-free pistons." },
        { title: "Acoustic Canopy Audits", desc: "Cleaning, door seal alignments, and vibration pad updates to keep silent gensets within normal dB limits." },
        { title: "Critical Sensor Tuning", desc: "Testing low oil pressure (LOP) sensors, high water temperature (HWT) sensors, and auto shutdown switches." }
      ],
      treatments: ["B-Check Servicing", "Radiator Descaling", "Load Bank Audits", "Fuel Pump Calibration"],
      treatmentIntroduction: "Routine maintenance schedules to prevent major engine overhauls.",
      approach: "OEM-approved multi-point checkout list.",
      whenToConsult: "Every 250 hours of generator run-time or once in 6 months."
    }
  },
  {
    id: 5,
    name: "Alternator Rewinding & Repairs",
    slug: "alternator-repair",
    tagline: "Class-H insulated copper rewinding, bearing replacement and voltage diagnostics.",
    hasDetail: true,
    icon: "Sliders",
    image: altRepImg,
    specs: [
      { icon: "Sliders", label: "CAPACITY COVERAGE", value: "Up to 500 kVA Alternators" },
      { icon: "ShieldCheck", label: "INSULATION TYPE", value: "Class H Varnish" },
      { icon: "Zap", label: "COPPER MATERIAL", value: "100% Electrolytic Copper" },
      { icon: "Package", label: "PARTS COVERED", value: "AVRs, Diodes & Bearings" }
    ],
    detail: {
      overview: "Burnt alternator? Low voltage issue? AVR failure? We carry out precision coil rewinding using premium grade varnish and copper wires. Testing under load done before final dispatch.",
      conditions: [
        { title: "Class-H Epoxy Insulating", desc: "Precision vacuum varnishing using Class-H insulation to prevent stator heat failures during long continuous runs." },
        { title: "Electrolytic Copper Coils", desc: "100% pure high-conductivity copper coils wound precisely by experienced technicians to guarantee clean voltage output." },
        { title: "Automatic Voltage Regulator (AVR)", desc: "Replacement and calibration of AVR cards and diode bridges to prevent sudden power surges." }
      ],
      treatments: ["Stator Coil Rewinding", "Rotor Balancing Check", "AVR Card Tuning", "Diode Bridge Replacement"],
      treatmentIntroduction: "Complete electrical alternator restoration to original factory benchmarks.",
      approach: "Strict insulation resistance tests (Megger audits) before installation.",
      whenToConsult: "When the generator runs but fails to build voltage, or emits burning smells."
    }
  },
  {
    id: 6,
    name: "Telecom Towers O&M",
    slug: "telecom-maintenance",
    tagline: "Preventive maintenance, fuel filing audit and breakdown response for tower cells.",
    hasDetail: true,
    icon: "Cpu",
    image: towerServImg,
    specs: [
      { icon: "Zap", label: "UPTIME TARGET", value: "99.9% Power SLA" },
      { icon: "Sliders", label: "COVERAGE AREA", value: "14 Districts Karnataka" },
      { icon: "Cpu", label: "MONITORING SYSTEM", value: "Fuel & Alarm Auditing" },
      { icon: "Shield", label: "STAFF TYPE", value: "Ex-Military Engineers" }
    ],
    detail: {
      overview: "We manage telecom tower power infrastructure across 14 districts in Karnataka. Focused on fuel economy audits, preventative maintenance (PM), and immediate breakdown dispatch.",
      conditions: [
        { title: "99.9% Uptime Commitment", desc: "Robust backup coordination to keep remote telecom tower sites active 24/7 without carrier drops." },
        { title: "Fuel Theft Prevention", desc: "Strict logs, digital flow audits, and level sensors installed to prevent diesel fuel leakage and pilferage." },
        { title: "Ex-Military Operations", desc: "Operations managed by highly disciplined ex-military logistics staff, ensuring zero delay in remote dispatches." }
      ],
      treatments: ["Preventative Tower Audits", "Fuel Log Monitoring", "DG Battery Swapping", "Emergency Mobile Power"],
      treatmentIntroduction: "Comprehensive telecom operations framework.",
      approach: "Direct field feedback reporting loops.",
      whenToConsult: "When planning regional cellular coverage expansion or tower power management outsourcing."
    }
  },
  {
    id: 7,
    name: "Emergency Support 24x7",
    slug: "emergency-support",
    tagline: "Ex-military managed rapid deployment team for critical emergency power issues.",
    hasDetail: true,
    icon: "Phone",
    image: realVehicleImg || emergencyImg,
    specs: [
      { icon: "Clock", label: "RESPONSE TIME", value: "Immediate Dispatch" },
      { icon: "Zap", label: "SUPPORT WINDOW", value: "24/7/365 Available" },
      { icon: "Settings", label: "TOOLS CARRIED", value: "Advanced Diagnostic Scan" },
      { icon: "ShieldCheck", label: "PARTS STOCK", value: "Vans carry common spares" }
    ],
    detail: {
      overview: "Hospital backup failure? Factory load stall? Cold storage power cut? We dispatch emergency service vehicles carrying tools, sensors, filters, and diagnostic kits immediately.",
      conditions: [
        { title: "Continuous Hotline Support", desc: "Direct priority phone line to Capt. Arun's emergency dispatch center active every day of the year." },
        { title: "Mobile Repair Vehicles", desc: "Vans pre-loaded with critical sensors, filters, lubricants, and test meters ready to roll instantly." },
        { title: "Rapid Fault Scans", desc: "On-site electrical and mechanical scans to find fuel locks, starter failures, or AVR shorts within minutes." }
      ],
      treatments: ["Emergency Generator Repair", "Radiator Overheating Repairs", "AMF Panel Bypass tuning", "Critical Part Replacement"],
      treatmentIntroduction: "Rapid response operations for critical infrastructure emergencies.",
      approach: "Priority triage guidelines.",
      whenToConsult: "Whenever a critical power failure threatens lives, cargo, or manufacturing lines."
    }
  },
  {
    id: 8,
    name: "Spare Parts Supply",
    slug: "spare-parts-supply",
    tagline: "Authorized stock depot in Hubli for Eicher, TMTL and Pinnacle generator parts.",
    hasDetail: true,
    icon: "Package",
    image: realSparesDepotImg || sparesImg,
    specs: [
      { icon: "Package", label: "DEPOT HUB", value: "Hubli central depot" },
      { icon: "ShieldCheck", label: "PARTS COMPLIANCE", value: "100% Genuine Certified" },
      { icon: "Clock", label: "FULFILLMENT SPEED", value: "Same-day Dispatch" },
      { icon: "FileText", label: "QUALITY CERTIFIED", value: "Anti-Counterfeit Hologram" }
    ],
    detail: {
      overview: "Avoid counterfeit parts. We supply official filters, belts, head gaskets, piston rings, injectors, AVR cards, and complete engine overhaul kits at certified rates.",
      conditions: [
        { title: "OEM Hologram Security", desc: "All supplied parts carry original manufacturer holographic labels to guarantee 100% genuine component performance." },
        { title: "Central Depot Logistics", desc: "Massive inventory maintained in Hubli to guarantee same-day delivery to local repair sites across Karnataka." },
        { title: "Overhaul Rebuild Packs", desc: "Pre-assembled rebuild packs containing gaskets, sleeves, rings, and valves needed for complete engine restorations." }
      ],
      treatments: ["Periodic Maintenance Supply", "Emergency Spare Dispatch", "Overhaul Kit Fulfilment", "Bulk Filter Sales"],
      treatmentIntroduction: "Authorized supply of verified parts to extend the lifespan of your prime assets.",
      approach: "OEM-approved catalog numbering matching.",
      whenToConsult: "During routine generator servicing, oil changes, engine overhaul rebuilds, or urgent repair needs."
    }
  }
];
