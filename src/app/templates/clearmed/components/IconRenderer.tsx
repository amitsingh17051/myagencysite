import {
  Baby,
  BellRing,
  Bone,
  Brain,
  CalendarCheck,
  CalendarClock,
  ClipboardList,
  Clock,
  Eye,
  FileText,
  Globe,
  HeartPulse,
  Hospital,
  Microscope,
  PhoneCall,
  PhoneMissed,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";

const ICONS = {
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Stethoscope,
  Eye,
  Microscope,
  BellRing,
  PhoneCall,
  Globe,
  FileText,
  CalendarCheck,
  PhoneMissed,
  CalendarClock,
  Video,
  Hospital,
  Clock,
  ShieldCheck,
  ClipboardList,
};

export type IconName = keyof typeof ICONS;

export function HospitalIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[name] ?? Stethoscope;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
