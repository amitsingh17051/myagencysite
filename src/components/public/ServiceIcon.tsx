import {
  Globe,
  Smartphone,
  Server,
  ShieldCheck,
  SearchCheck,
  Monitor,
  Printer,
  Code2,
  Cpu,
  Lock,
  Layers,
  Zap,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Server,
  ShieldCheck,
  SearchCheck,
  Monitor,
  Printer,
  Code2,
  Cpu,
  Lock,
  Layers,
  Zap,
};

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} />;
}
