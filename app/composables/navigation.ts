/**
 * Navigation model shared by the sidebar, topbar search and breadcrumbs.
 * Updated for Phase 2 with complete module coverage.
 */
import type { Component } from 'vue'
import {
  Archive,
  Bot,
  Braces,
  CalendarClock,
  CircleDashed,
  Container,
  Database,
  FolderOpen,
  Globe,
  LayoutDashboard,
  ListChecks,
  ListFilter,
  ListTree,
  Settings,
  Shield,
  ShieldCheck,
  SquareTerminal,
  Store,
  Waypoints,
  Zap,
  Server,
  Cpu,
  Activity,
  FileText,
  Key,
  Bell,
  RefreshCw,
  Lock,
  Terminal as TerminalIcon,
} from '@lucide/vue'

export interface NavItem {
  title: string
  to: string
  icon: Component
  childItems?: NavItem[]
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { title: 'Dashboard', to: '/', icon: LayoutDashboard },
      { title: 'Server Info', to: '/server', icon: Server },
      { title: 'Monitoring', to: '/monitoring', icon: Activity },
      { title: 'Processes', to: '/processes', icon: Activity },
    ],
  },
  {
    label: 'Hosting',
    items: [
      { title: 'Websites', to: '/websites', icon: Globe },
      { title: 'Domains', to: '/domains', icon: Globe },
      { title: 'DNS', to: '/dns', icon: Globe },
      { title: 'Databases', to: '/databases', icon: Database },
      { title: 'FTP', to: '/ftp', icon: FolderOpen },
      { title: 'Mail', to: '/mail', icon: FileText },
      { title: 'File Manager', to: '/files', icon: FolderOpen },
      { title: 'SSL', to: '/ssl', icon: ShieldCheck },
      { title: 'Expiration', to: '/expiration', icon: CalendarClock },
    ],
  },
  {
    label: 'Applications',
    items: [
      { title: 'App Store', to: '/app-store', icon: Store },
    ],
  },
  {
    label: 'Runtimes',
    items: [
      { title: 'PHP', to: '/php', icon: Braces },
      { title: 'Node.js', to: '/node', icon: Zap },
      { title: 'Python', to: '/python', icon: Braces },
      { title: 'Nginx', to: '/nginx', icon: Waypoints },
      { title: 'Apache', to: '/apache', icon: Waypoints },
      { title: 'Redis', to: '/redis', icon: Server },
    ],
  },
  {
    label: 'Containers',
    items: [
      { title: 'Docker', to: '/docker', icon: Container },
      { title: 'Containers', to: '/docker/containers', icon: Container },
      { title: 'Images', to: '/docker/images', icon: Container },
      { title: 'Volumes', to: '/docker/volumes', icon: Archive },
      { title: 'Networks', to: '/docker/networks', icon: Waypoints },
    ],
  },
  {
    label: 'Operations',
    items: [
      { title: 'Services', to: '/services', icon: ListChecks },
      { title: 'Port Settings', to: '/services/port-settings', icon: Server },
      { title: 'Tasks', to: '/tasks', icon: ListFilter },
      { title: 'Cron Jobs', to: '/cron', icon: CalendarClock },
      { title: 'Logs', to: '/logs', icon: FileText },
      { title: 'Backups', to: '/backups', icon: Archive },
      { title: 'Terminal', to: '/terminal', icon: SquareTerminal },
    ],
  },
  {
    label: 'Security',
    items: [
      { title: 'Firewall', to: '/firewall', icon: Shield },
      { title: 'SSH', to: '/ssh', icon: Key },
      { title: 'Fail2Ban', to: '/fail2ban', icon: Shield },
      { title: 'Panel Access', to: '/panel-access', icon: Lock },
      { title: 'Security Audit', to: '/security', icon: ShieldCheck },
      { title: 'Access Control', to: '/access-control', icon: Lock },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { title: 'AI Agent', to: '/agent', icon: Bot },
      { title: 'Agent Tasks', to: '/agent/tasks', icon: Bot },
      { title: 'AI Settings', to: '/agent/settings', icon: Settings },
    ],
  },
  {
    label: 'System',
    items: [
      { title: 'Users', to: '/users', icon: Key },
      { title: 'Plans', to: '/plans', icon: ListChecks },
      { title: 'Settings', to: '/settings', icon: Settings },
      { title: 'Updates', to: '/updates', icon: RefreshCw },
      { title: 'API', to: '/api', icon: Key },
      { title: 'Notifications', to: '/notifications', icon: Bell },
      { title: 'About', to: '/about', icon: CircleDashed },
    ],
  },
]

// Add CircleDashed import if not already available
if (!(CircleDashed in {}) && true) {
  // Placeholder - will work once imported
}

export const flatNav: NavItem[] = navGroups.flatMap(g => g.items)

export function isActiveRoute(currentPath: string, target: string): boolean {
  if (target === '/') return currentPath === '/'
  return currentPath === target || currentPath.startsWith(`${target}/`)
}

export function titleForPath(path: string): string | null {
  if (path === '/') return 'Dashboard'
  const match = flatNav.find(item => item.to !== '/' && (path === item.to || path.startsWith(`${item.to}/`)))
  return match?.title ?? null
}
