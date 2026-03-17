declare module "lucide-react" {
  import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

  export type LucideProps = SVGProps<SVGSVGElement> & {
    size?: string | number;
    absoluteStrokeWidth?: boolean;
  };

  export type LucideIcon = ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;

  export const ArrowRight: LucideIcon;
  export const BadgeCheck: LucideIcon;
  export const BedDouble: LucideIcon;
  export const Building2: LucideIcon;
  export const CheckCircle2: LucideIcon;
  export const Clock3: LucideIcon;
  export const Facebook: LucideIcon;
  export const Flower2: LucideIcon;
  export const MapPin: LucideIcon;
  export const MessageCircle: LucideIcon;
  export const Phone: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Shirt: LucideIcon;
  export const Sparkles: LucideIcon;
  export const Truck: LucideIcon;
  export const WashingMachine: LucideIcon;
}
