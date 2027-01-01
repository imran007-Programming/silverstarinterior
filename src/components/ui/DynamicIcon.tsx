import {
  Armchair,
  Award,
  BedDouble,
  Blinds,
  CheckCircle2,
  Clock,
  Crown,
  FileCheck,
  Hammer,
  Landmark,
  Layers,
  LayoutGrid,
  Paintbrush,
  PanelTop,
  PhoneCall,
  Ruler,
  ShieldCheck,
  Sofa,
  Sparkles,
  Sprout,
  Tv,
  Wallet,
  Wallpaper,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/service";

const iconMap = {
  Armchair,
  Award,
  BedDouble,
  Blinds,
  CheckCircle2,
  Clock,
  Crown,
  FileCheck,
  Hammer,
  Landmark,
  Layers,
  LayoutGrid,
  Paintbrush,
  PanelTop,
  PhoneCall,
  Ruler,
  ShieldCheck,
  Sofa,
  Sparkles,
  Sprout,
  Tv,
  Wallet,
  Wallpaper,
} as const;

interface DynamicIconProps extends LucideProps {
  name: IconName;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] ?? Sparkles;
  return <IconComponent {...props} />;
}
