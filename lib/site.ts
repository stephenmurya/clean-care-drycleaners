import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BedDouble,
  Building2,
  Clock3,
  Flower2,
  ShieldCheck,
  Shirt,
  Sparkles,
  Truck,
  WashingMachine,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const siteConfig = {
  name: "Cleancare Dry Cleaners",
  alternateName: "Cleancare Dry Cleaning & Laundry",
  tagline: "Premium Clean, Professional Care",
  description:
    "Professional dry cleaning, laundry, pressing, pickup, delivery, and express garment care for homes and offices in Prince and Princess Estate, Kaura, Abuja.",
  fullAddress:
    "First Gate, Drive 1, Plot C53, Shop CS70, Prince and Princess Estate, Kaura, Abuja, FCT, Nigeria",
  address: {
    streetAddress: "First Gate, Drive 1, Plot C53, Shop CS70, Prince and Princess Estate, Kaura",
    addressLocality: "Abuja",
    addressRegion: "FCT",
    addressCountry: "Nigeria",
  },
  phonePrimaryDisplay: "0906 777 5007",
  phonePrimaryIntl: "+2349067775007",
  phoneSecondaryDisplay: "0812 111 3337",
  phoneSecondaryIntl: "+2348121113337",
  whatsappPrimary:
    "https://wa.me/2349067775007?text=Hello%20Cleancare%20Dry%20Cleaners%2C%20I%E2%80%99d%20like%20to%20schedule%20a%20pickup.",
  whatsappSecondary:
    "https://wa.me/2348121113337?text=Hello%20Cleancare%20Dry%20Cleaners%2C%20I%E2%80%99d%20like%20to%20make%20an%20inquiry.",
  hours: [
    { day: "Monday - Saturday", value: "8:00 AM - 6:00 PM" },
    { day: "Sunday", value: "Closed" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps?q=Prince%20and%20Princess%20Estate%2C%20Kaura%2C%20Abuja&output=embed",
  socialLinks: {
    facebook: "https://facebook.com/cleancaredrycleaning",
  },
  serviceArea: "Kaura, Prince and Princess Estate, nearby estates, and selected parts of Abuja",
  heroImage:
    "https://images.pexels.com/photos/7269482/pexels-photo-7269482.jpeg?cs=srgb&dl=pexels-anete-lusina-7269482.jpg&fm=jpg",
  aboutImage:
    "https://images.pexels.com/photos/34249452/pexels-photo-34249452.jpeg?cs=srgb&dl=pexels-ab-pixels-ng-34249452.jpg&fm=jpg",
  formAction: "https://formspree.io/f/your-form-id",
} as const;

export const navItems: NavItem[] = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export const heroHighlights = [
  "Premium garment care for workwear, special occasion outfits, and household items",
  "Pickup and delivery available for homes and offices in Kaura and nearby estates",
  "Trusted handling for aso-ebi, George, wrappers, suits, and delicate fabrics",
];

export const services: FeatureItem[] = [
  {
    title: "Expert Dry Cleaning",
    description:
      "Premium stain treatment and finishing for suits, gowns, uniforms, and delicate garments that need careful handling.",
    icon: Shirt,
  },
  {
    title: "Laundry & Wash",
    description:
      "Fresh, neatly cleaned everyday wear, casuals, native wear, and family laundry with consistent, polished results.",
    icon: WashingMachine,
  },
  {
    title: "Pressing & Ironing",
    description:
      "Sharp finishing for office wear, school uniforms, and special event outfits when presentation matters most.",
    icon: Sparkles,
  },
  {
    title: "Pickup & Delivery",
    description:
      "Convenient home and office pickup with free delivery in select Kaura and estate areas for easier weekly laundry.",
    icon: Truck,
  },
  {
    title: "Express Wait & Pick",
    description:
      "Fast turnaround options for urgent jobs, quick refreshes, and busy schedules when you need garments ready sooner.",
    icon: Clock3,
  },
  {
    title: "Special Fabric Care",
    description:
      "Gentle care for aso-ebi, George, wrappers, lace, silk, and other delicate or ceremonial fabrics.",
    icon: Flower2,
  },
  {
    title: "Bedding & Household Items",
    description:
      "Professional care for duvets, bedsheets, curtains, towels, and other home essentials that need a proper finish.",
    icon: BedDouble,
  },
  {
    title: "Bulk & Office Cleaning",
    description:
      "Reliable recurring support for offices, households, events, and uniforms with clean batching and organized handling.",
    icon: Building2,
  },
];

export const benefits: FeatureItem[] = [
  {
    title: "Premium Quality Finish",
    description:
      "Every item is cleaned and finished with a boutique-level touch, from everyday shirts to ceremonial wear.",
    icon: BadgeCheck,
  },
  {
    title: "Careful Fabric Handling",
    description:
      "We sort, inspect, and treat garments with fabric-appropriate care to protect texture, shape, and color.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Turnaround",
    description:
      "Express service is available for urgent jobs, while standard processing stays dependable and clearly communicated.",
    icon: Clock3,
  },
  {
    title: "Trusted Around Kaura",
    description:
      "Designed for estate living and busy Abuja routines, with pickup convenience and dependable communication.",
    icon: Truck,
  },
];

export const stats = [
  { label: "Pickup-friendly", value: "Home & office scheduling" },
  { label: "Special garments", value: "Aso-ebi, George, wrappers" },
  { label: "Household items", value: "Duvets, curtains, bedding" },
];
