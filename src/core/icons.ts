import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileJson,
  Flame,
  Layers,
  MessageCircle,
  Moon,
  Pause,
  Pencil,
  Phone,
  PhoneCall,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Star,
  Sun,
  Target,
  Timer,
  Trash2,
  Truck,
  Upload,
  Users,
  WifiOff,
  Wrench,
  X,
  Zap,
  createIcons,
} from 'lucide';

export const APP_ICONS = {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileJson,
  Flame,
  Layers,
  MessageCircle,
  Moon,
  Pause,
  Pencil,
  Phone,
  PhoneCall,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Star,
  Sun,
  Target,
  Timer,
  Trash2,
  Truck,
  Upload,
  Users,
  WifiOff,
  Wrench,
  X,
  Zap,
};

export type IconName = keyof typeof APP_ICONS;

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

export function icon(name: IconName, className = 'h-4 w-4'): string {
  return `<i data-lucide="${toKebabCase(name)}" class="${className}" aria-hidden="true"></i>`;
}

export function hydrateIcons(root: Document | Element = document): void {
  const target = root instanceof Document ? document : (root as HTMLElement);
  createIcons({
    icons: APP_ICONS,
    root: target,
    attrs: {
      'stroke-width': '2',
    },
  });
}
