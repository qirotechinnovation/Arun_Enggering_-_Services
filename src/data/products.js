import pinnacleImg from '../assets/Services/DG Sales.png';
import eicherEngineImg from '../assets/Services/Eicher Engine.png';
import agroEngineImg from '../assets/Services/Agro Engine.png';
import sparesImg from '../assets/Services/Genuine Spares.png';

export const products = [
  {
    id: 1,
    name: "Pinnacle Silent Gensets (5 – 125 kVA)",
    slug: "pinnacle-gensets",
    tagline: "Premium silent generators powered by robust Eicher & TMTL engines.",
    image: pinnacleImg,
    category: "Silent Gensets",
    range: "5 kVA to 125 kVA Capacity",
    highlight: "24x7 SLA support contracts available",
    specs: [
      { icon: "Zap", label: "CAPACITY RANGE", value: "5 – 125 kVA" },
      { icon: "Volume2", label: "NOISE LEVEL", value: "Super Silent Canopy" },
      { icon: "Cpu", label: "CONTROL SYSTEM", value: "Automatic AMF Panels" },
      { icon: "Shield", label: "SLA SUPPORT", value: "24x7 Contracts Available" }
    ],
    detail: {
      overview: "Manufactured by Pinnacle Generators, these silent gensets are built for peak performance, extreme durability, and super quiet operation. They feature advanced soundproof acoustic canopies, smart auto-start AMF panels, and vibration isolation mounts.",
      conditions: [
        { title: "Advanced ECU Integration", desc: "State-of-the-art electronic control unit offering precise fuel injection timing, optimizing performance and reducing emissions under varying load conditions." },
        { title: "Robust Block Design", desc: "Cast iron cylinder block engineered for maximum structural rigidity, ensuring durability and minimizing vibration during high-output operations." },
        { title: "CPCB Norms Compliance", desc: "Fully compliant with Central Pollution Control Board (CPCB) noise and emission regulations for green and legal operations." }
      ],
      treatments: ["Industrial Power Backup", "Telecom Infrastructure Support", "Hospitals & Healthcare Sizing", "Commercial Complexes & Offices"],
      treatmentIntroduction: "Engineered to deliver uninterrupted power under heavy workloads.",
      approach: "Fully compliant with Central Pollution Control Board (CPCB) noise and emission norms.",
      whenToConsult: "When looking for dependable and silent backup power for your commercial enterprise or factory."
    }
  },
  {
    id: 2,
    name: "Eicher & TMTL Engines (17 HP – 80 HP)",
    slug: "eicher-engines",
    tagline: "Well known for economy of performance and extreme mechanical reliability.",
    image: eicherEngineImg,
    category: "Industrial Engines",
    range: "17 HP to 80 HP Capacity",
    highlight: "Super Air Cooled & Water Cooled Options",
    specs: [
      { icon: "Cpu", label: "POWER CAPACITY", value: "17 HP – 80 HP" },
      { icon: "Settings", label: "COOLING SYSTEM", value: "Air & Water Cooled" },
      { icon: "Sliders", label: "CYLINDERS", value: "2, 3 & 4 Cylinders" },
      { icon: "TrendingDown", label: "RUNNING COST", value: "Highly Economical" }
    ],
    detail: {
      overview: "Eicher and TMTL diesel engines are the gold standard for agricultural and industrial power. Known globally for low running costs, simple maintenance, and extreme durability, they are perfect for pump sets, construction machinery, and other prime mover applications.",
      conditions: [
        { title: "Advanced Fuel Injection", desc: "State-of-the-art mechanical fuel injection system offering precise fuel delivery, optimizing performance and fuel economy under heavy load cycles." },
        { title: "Robust Block Design", desc: "Heavy-duty cast iron block designed for maximum structural strength, ensuring structural integrity and minimizing mechanical vibrations." },
        { title: "Compliance Framework", desc: "Compliant with stringent emission standards such as CPCB IV+, backed by an installed base of over 175,000 engines." }
      ],
      treatments: ["Agricultural Water Pumping", "Construction Machinery Drive", "Industrial Prime Movers", "Custom OEM Applications"],
      treatmentIntroduction: "Designed for continuous operation under harsh climates and heavy duty cycles.",
      approach: "Built with premium grade components to minimize friction and wear.",
      whenToConsult: "When you require a long-lasting, fuel-efficient prime mover engine for heavy machinery."
    }
  },
  {
    id: 3,
    name: "Agro Industrial Engines (22 – 46 HP)",
    slug: "agro-engines",
    tagline: "Heavy-duty agricultural engines designed for the toughest farming workloads.",
    image: agroEngineImg,
    category: "Agro Engines",
    range: "Rice Mills, Threshers & Chakki Applications",
    highlight: "Engineered for low fuel consumption focus",
    specs: [
      { icon: "Cpu", label: "POWER CAPACITY", value: "22 HP – 46 HP" },
      { icon: "Settings", label: "APPLICATIONS", value: "Mills & Threshers" },
      { icon: "Zap", label: "TORQUE OUTPUT", value: "High Low-RPM Torque" },
      { icon: "Shield", label: "BLOCK MATERIAL", value: "Heavy Cast Iron" }
    ],
    detail: {
      overview: "AES supplies heavy-duty Eicher agro engines specially customized for local farming, milling, and grinding requirements. Built with reinforced housings and designed to operate on minimal fuel, these engines offer peak torque at low RPMs.",
      conditions: [
        { title: "Heavy Duty Air Filtration", desc: "Dual-stage high-efficiency air filters designed for extremely dusty agro-industrial environments, preventing engine wear." },
        { title: "Robust Shaft Alignment", desc: "Reinforced crankshaft and bearings to support side-loads from flat-belts commonly used in rice mills and flour mills." },
        { title: "Agricultural Fuel Tuning", desc: "Specially calibrated fuel governors to prevent engine stalling during sudden load surges during harvesting operations." }
      ],
      treatments: ["Rice Mills & Flour Mills (Chakki)", "Heavy Threshers & Harvesters", "Crusher & Pulverizer Applications", "Large Bore Water Pumps"],
      treatmentIntroduction: "Engineered specifically to handle the high dust and high load environments of Indian agriculture.",
      approach: "Simple overhead valve layout for easy on-field maintenance.",
      whenToConsult: "When upgrading your mill, thresher, or harvester power unit to Eicher fuel-saving technology."
    }
  },
  {
    id: 4,
    name: "Genuine Spare Parts & Overhaul Kits",
    slug: "spare-parts",
    tagline: "Original EICHER, TMTL and Pinnacle spares for guaranteed performance life.",
    image: sparesImg,
    category: "Spare Parts",
    range: "Official Parts Brochure available",
    highlight: "Complete overhaul and filters pricing kits",
    specs: [
      { icon: "ShieldCheck", label: "OEM COMPLIANCE", value: "100% Genuine Parts" },
      { icon: "Clock", label: "AVAILABILITY", value: "Instant Hubli Stocks" },
      { icon: "Package", label: "KIT TYPES", value: "Overhaul & Filters Kits" },
      { icon: "FileText", label: "WARRANTY TYPE", value: "Factory Warranty Parts" }
    ],
    detail: {
      overview: "Keep your power systems running at 100% efficiency. We supply 100% genuine Eicher, TMTL, and Pinnacle replacement parts — including oil/air/fuel filters, belts, head gaskets, piston rings, injectors, and complete engine rebuild kits.",
      conditions: [
        { title: "Anti-Counterfeit Protection", desc: "Every spare part features official OEM security holograms and serial numbers to guarantee genuine component quality." },
        { title: "Exact Dimensional Matching", desc: "CNC-ground factory dimensions ensure zero gap tolerance, protecting cylinder liners and maintaining compression ratios." },
        { title: "Full System Rebuild Kits", desc: "Pre-packed engine overhaul kits with gaskets, piston rings, valves, and sleeve seals inside a single certified package." }
      ],
      treatments: ["Periodic Maintenance Services", "Major Engine Overhauls", "Emergency Filter Replaced", "Preventative Maintenance Upgrades"],
      treatmentIntroduction: "Ensure maximum lifecycle and warranty compliance of your prime assets.",
      approach: "Tested in demanding environments to meet high compliance benchmarks.",
      whenToConsult: "During scheduled oil changes, servicing, engine overhauls, or priority repair maintenance."
    }
  }
];
