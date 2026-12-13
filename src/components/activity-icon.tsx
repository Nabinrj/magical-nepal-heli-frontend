import {
  Baby,
  Briefcase,
  Camera,
  Compass,
  Flower2,
  GraduationCap,
  HandHeart,
  Heart,
  Helicopter,
  Landmark,
  Mountain,
  MountainSnow,
  PartyPopper,
  PawPrint,
  Sparkles,
  Sun,
  TentTree,
  Users,
} from "lucide-react";
import type { GwActivity } from "@/data/gw";

const icons = {
  trek: Mountain,
  peak: MountainSnow,
  culture: Landmark,
  spiritual: Sparkles,
  safari: PawPrint,
  day: Sun,
  yoga: Flower2,
  festival: PartyPopper,
  village: TentTree,
  heli: Helicopter,
  adventure: Compass,
  family: Baby,
  honeymoon: Heart,
  corporate: Briefcase,
  photo: Camera,
  education: GraduationCap,
  volunteer: HandHeart,
  holiday: Users,
} as const;

export default function ActivityIcon({ icon, size = 20 }: { icon: GwActivity["icon"]; size?: number }) {
  const Icon = icons[icon] ?? Compass;
  return <Icon size={size} strokeWidth={1.7} />;
}
