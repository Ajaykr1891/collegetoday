import {
  Briefcase,
  Cpu,
  FlaskConical,
  Landmark,
  Palette,
  Plane,
  Scale,
  Stethoscope,
  type LucideProps,
} from "lucide-react";
import type { Course } from "@/types";

const map = {
  cpu: Cpu,
  briefcase: Briefcase,
  stethoscope: Stethoscope,
  scale: Scale,
  palette: Palette,
  flask: FlaskConical,
  landmark: Landmark,
  plane: Plane,
} as const;

export function CourseIcon({ name, ...props }: { name: Course["icon"] } & LucideProps) {
  const Icon = map[name];
  return <Icon {...props} />;
}
