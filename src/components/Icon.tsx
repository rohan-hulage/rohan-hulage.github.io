import {
  AppWindow, Bell, Bot, BriefcaseBusiness, Building2, Check, ClipboardList, Cloud, Database, Download,
  ExternalLink, GraduationCap, KeyRound, Mail, MapPin, MessageSquareText, Moon, Plug, Rocket, RotateCw,
  Scale, Search, ShieldCheck, Sparkles, Sun, Ticket, UserCheck, Users, Workflow,
} from 'lucide-react'

const icons = {
  app: AppWindow, bell: Bell, bot: Bot, briefcase: BriefcaseBusiness, building: Building2, check: Check,
  cloud: Cloud, database: Database, degree: GraduationCap, download: Download, external: ExternalLink,
  form: ClipboardList, key: KeyRound, mail: Mail, message: MessageSquareText, moon: Moon, pin: MapPin,
  plug: Plug, rerun: RotateCw, rocket: Rocket, scale: Scale, search: Search, shield: ShieldCheck,
  sparkles: Sparkles, sun: Sun, ticket: Ticket, 'user-check': UserCheck, users: Users, workflow: Workflow,
}

export type IconName = keyof typeof icons

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const Glyph = icons[name]
  return <Glyph size={size} strokeWidth={1.9} aria-hidden="true" />
}
