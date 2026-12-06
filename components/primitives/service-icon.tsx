import {
  ClipboardList,
  Cpu,
  Globe,
  LifeBuoy,
  PhoneCall,
  ScanEye,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { ServiceIcon as ServiceIconName } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<ServiceIconName, LucideIcon> = {
  clipboard: ClipboardList,
  globe: Globe,
  phone: PhoneCall,
  workflow: Workflow,
  scan: ScanEye,
  cpu: Cpu,
  lifebuoy: LifeBuoy,
};

/** One stroke weight and one size for every icon on the site. */
export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={cn("size-5", className)} />;
}
