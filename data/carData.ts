export interface SpecItem {
  id: string;
  label: string;
  value: string;
  unit?: string;
  description: string;
  highlight?: boolean;
}

export interface FeatureBlock {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: { label: string; value: string }[];
}

export const carData = {
  hero: {
    brand: "LAMBORGHINI",
    model: "REVUELTO",
    eyebrow: "BEYOND PERFORMANCE",
    description: "The first V12 hybrid super sports car from Lamborghini.",
    price: "€500,000",
    priceDisclaimer: "Illustrative estimated value, final specification may vary",
    ctaPrimary: "DISCOVER REVUELTO",
    ctaSecondary: "INQUIRE NOW",
    telemetry: [
      { label: "CHASSIS", value: "MONOFUSELAGE CFRP" },
      { label: "POWER-TO-WEIGHT", value: "1.75 KG/CV" },
      { label: "WEIGHT DIST.", value: "44% FRONT / 56% REAR" },
      { label: "TOP SPEED", value: "> 350 KM/H" },
    ],
  },
  aerodynamics: {
    title: "AERODYNAMICS",
    eyebrow: "ENGINEERED FOR EXTREMES",
    highlight: "Carbon Fiber Monocoque",
    description:
      "Sculpted aerodynamic surfaces, advanced carbon-fiber construction, and an uncompromising focus on downforce and performance.",
    technicalLabels: [
      { key: "DOWNFORCE EFFICIENCY", val: "+61% VS AVENTADOR ULTIMAE" },
      { key: "LIGHTWEIGHT ARCHITECTURE", val: "FORGED COMPOSITES" },
      { key: "ACTIVE AERO SPOILER", val: "3 DYNAMIC POSITIONS" },
      { key: "BRAKE COOLING DUCTS", val: "OPTIMIZED CFD FLOW" },
    ],
  },
  powertrain: {
    title: "POWERTRAIN",
    eyebrow: "THE HEART OF A LEGEND",
    engine: "6.5L Naturally Aspirated V12",
    power: "1,015 CV",
    hybridTech: "Three electric motors (350 Bar Direct Injection)",
    acceleration: "0–100 km/h in approximately 2.5s",
    specs: [
      { label: "ICE POWER", value: "825 CV @ 9,250 RPM" },
      { label: "FRONT E-MOTORS", value: "2x 110 kW (Torque Vectoring)" },
      { label: "REAR E-MOTOR", value: "110 kW (Integrated Gearbox)" },
      { label: "TRANSMISSION", value: "8-Speed Dual-Clutch Transverse" },
    ],
  },
  specsGrid: [
    {
      id: "engine",
      label: "INTERNAL COMBUSTION ENGINE",
      value: "6.5L V12",
      unit: "NATURALLY ASPIRATED",
      description: "Mid-mounted naturally aspirated 65° V12 engine revving up to 9,500 RPM.",
      highlight: true,
    },
    {
      id: "power",
      label: "COMBINED MAXIMUM POWER",
      value: "1,015",
      unit: "CV / 1,001 HP",
      description: "Synergy of the mid-engine V12 plus three high-density axial-flux electric motors.",
      highlight: true,
    },
    {
      id: "acceleration",
      label: "ACCELERATION 0–100 KM/H",
      value: "2.5",
      unit: "SECONDS",
      description: "Explosive torque delivery with integrated electronic launch control.",
      highlight: true,
    },
    {
      id: "motors",
      label: "ELECTRIC MOTORS",
      value: "3",
      unit: "AXIAL FLUX UNITS",
      description: "Two driving the front axle with torque vectoring; one integrated into the gearbox.",
      highlight: false,
    },
    {
      id: "transmission",
      label: "TRANSMISSION",
      value: "8-SPEED",
      unit: "DUAL-CLUTCH DCT",
      description: "Transverse rear-mounted dual clutch gearbox without reverse gear (driven by e-motors).",
      highlight: false,
    },
    {
      id: "chassis",
      label: "CHASSIS ARCHITECTURE",
      value: "MONOFUSELAGE",
      unit: "CARBON-FIBER CFRP",
      description: "Aeronautics-inspired carbon monocoque with Forged Composites front crash structures.",
      highlight: false,
    },
  ] as SpecItem[],
  features: [
    {
      id: "heritage",
      tag: "01 // PURITY OF COMBUSTION",
      title: "V12 HERITAGE",
      subtitle: "NATURALLY ASPIRATED V12 ENGINEERING",
      description:
        "The heartbeat of Sant'Agata Bolognese lives on. Redesigned from the ground up, the 6.5-liter atmospheric V12 is rotated 180 degrees, producing an unmistakable spine-tingling acoustic soundtrack that crests at 9,500 RPM.",
      image: "/images/lamborghini-sequence/210.jpg",
      imageAlt: "Lamborghini Revuelto V12 powertrain detail",
      stats: [
        { label: "Displacement", value: "6,498 cm³" },
        { label: "Specific Output", value: "128 CV/L" },
        { label: "Max RPM", value: "9,500 RPM" },
      ],
    },
    {
      id: "revolution",
      tag: "02 // ELECTRIFIED SUPREMACY",
      title: "HYBRID REVOLUTION",
      subtitle: "HIGH PERFORMANCE ELECTRIFIED VEHICLE (HPEV)",
      description:
        "Three compact electric motors powered by a high-power lithium-ion pouch cell battery pack located within the central tunnel. Provides immediate throttle response, electric four-wheel drive, and surgical torque vectoring.",
      image: "/images/lamborghini-sequence/120.jpg",
      imageAlt: "Lamborghini Revuelto hybrid architecture angle",
      stats: [
        { label: "E-Motors", value: "3 Motors" },
        { label: "Torque Vectoring", value: "Active Dynamic" },
        { label: "Battery Tunnel", value: "3.8 kWh Pack" },
      ],
    },
    {
      id: "dominance",
      tag: "03 // KINETIC SCULPTURE",
      title: "AERODYNAMIC DOMINANCE",
      subtitle: "SCULPTED AERODYNAMICS & LIGHTWEIGHT MONOCOQUE",
      description:
        "Every dihedral crease, hexagonal intake, and active wing surface is designed to conquer air resistance while channelling massive cooling flows to the radiators, achieving unprecedented high-speed downforce stability.",
      image: "/images/lamborghini-sequence/60.jpg",
      imageAlt: "Lamborghini Revuelto sculpted aerodynamic bodywork",
      stats: [
        { label: "Aero Load Increase", value: "+61%" },
        { label: "Torsional Rigidity", value: "40,000 Nm/°" },
        { label: "Braking Distance", value: "100-0 km/h in 32m" },
      ],
    },
  ] as FeatureBlock[],
  footer: {
    wordmark: "LAMBORGHINI",
    division: "AUTOMOBILI LAMBORGHINI S.P.A.",
    location: "Sant'Agata Bolognese, Bologna, Italy",
    tagline: "Dare to be different. Expect the unexpected.",
    email: "thekingbejies@gmail.com",
    nav: [
      { label: "MODELS", href: "#models" },
      { label: "AERODYNAMICS", href: "#aerodynamics" },
      { label: "POWERTRAIN", href: "#powertrain" },
      { label: "SPECIFICATIONS", href: "#specifications" },
    ],
    legal: "© 2026 Automobili Lamborghini S.p.A. A single-member company within the Audi Group. All rights reserved.",
  },
};
