export type TanningBed = {
  id: string;
  brand: string;
  name: string;
  tagline: string;
  type: "ligbank" | "standcabine" | "facial" | "collarium";
  specs: string[];
  image?: string;
};

export const defaultTanningBedImage = "/zonnebank/zonnebanktest.png";

export const tanningBeds: TanningBed[] = [
  {
    id: "ergoline-sun-pure-vision",
    brand: "Ergoline",
    name: "Sun Pure Vision 600",
    tagline: "Premium ligbank met gelaatsverlichting en aromatherapie",
    type: "ligbank",
    specs: ["48 Smart Sun lamps", "Facial tanner", "Aroma"],
  },
  {
    id: "luxura-x10",
    brand: "Hapro",
    name: "Luxura X10",
    tagline: "High-pressure standcabine voor een diepe, langdurige kleur",
    type: "standcabine",
    specs: ["High pressure", "360° exposure", "0,3 norm"],
  },
  {
    id: "megasun-pure-energy",
    brand: "KBL",
    name: "MegaSun Pure Energy",
    tagline: "Krachtige full-body cabine met optimale UV-verdeling",
    type: "standcabine",
    specs: ["52 lampen", "Full body", "Smart cooling"],
  },
  {
    id: "lightspeed-800",
    brand: "Ergoline",
    name: "LightSpeed 800",
    tagline: "Snelle sessies met maximale efficiëntie en comfort",
    type: "ligbank",
    specs: ["12 min sessie", "Speed tanning", "Clima control"],
  },
  {
    id: "sunvision-24s",
    brand: "UWE",
    name: "SunVision 24S",
    tagline: "Compacte cabine, ideaal voor gezicht en bovenlichaam",
    type: "facial",
    specs: ["Facial focus", "Compact", "Hygiënisch"],
  },
  {
    id: "excellence-900",
    brand: "Ergoline",
    name: "Excellence 900",
    tagline: "Ons topmodel — luxe ligbank met premium afwerking",
    type: "ligbank",
    specs: ["56 lampen", "Premium audio", "Wellness"],
  },
  {
    id: "sunangel",
    brand: "KBL",
    name: "SunAngel",
    tagline: "Collageen-boost en zachte kleur in één sessie",
    type: "collarium",
    specs: ["Collageen light", "Anti-age", "Zacht UV"],
  },
  {
    id: "black-magic",
    brand: "Iso Italia",
    name: "Black Magic",
    tagline: "High-pressure facial voor een natuurlijke, egale teint",
    type: "facial",
    specs: ["High pressure", "Facial only", "Express"],
  },
];

export const tanningBedTypeLabels: Record<TanningBed["type"], string> = {
  ligbank: "Ligbank",
  standcabine: "Standcabine",
  facial: "Facial",
  collarium: "Collarium",
};
