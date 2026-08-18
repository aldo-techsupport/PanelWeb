/* ----------------------------------- DNS ----------------------------------- */

export type DnsRecordType = 'A' | 'AAAA' | 'CNAME' | 'MX' | 'TXT' | 'NS' | 'SRV' | 'CAA'

export interface DnsRecord {
  id: string
  zoneId: string
  type: DnsRecordType
  name: string // relative name, '@' for zone apex
  content: string // target value (IP, hostname, text...)
  ttl: number
  priority: number | null // MX / SRV
  /** SRV-specific */
  weight?: number
  srvPort?: number
  /** CAA-specific */
  caaFlags?: number
  caaTag?: 'issue' | 'issuewild' | 'iodef'
  updatedAt: string
}

export interface DnsZone {
  id: string
  domain: string
  serial: number
  recordCount: number
  nameservers: string[]
  provider: 'powerdns' | 'cloudflare' | 'bind' | 'internal'
  propagationStatus: 'propagated' | 'propagating' | 'unknown'
  createdAt: string
  updatedAt: string
}

export interface CreateDnsRecordInput {
  zoneId: string
  type: DnsRecordType
  name: string
  content: string
  ttl: number
  priority?: number
}

/* ----------------------------------- FTP ----------------------------------- */

export type FtpAccountStatus = 'active' | 'disabled'

export interface FtpAccount {
  id: string
  username: string
  rootPath: string
  quotaMB: number // 0 = unlimited
  usedMB: number
  status: FtpAccountStatus
  websiteId?: string
  createdAt: string
  lastLoginAt?: string
}

export interface CreateFtpAccountInput {
  username: string
  password: string
  rootPath: string
  quotaMB: number
  websiteId?: string
}

/* ----------------------------------- MAIL ---------------------------------- */

export interface MailDomain {
  id: string
  domain: string
  accountCount: number
  aliasCount: number
  quotaMB: number
  dkimEnabled: boolean
  spfEnabled: boolean
  dmarcEnabled: boolean
  status: 'active' | 'disabled'
  createdAt: string
}

export interface MailAccount {
  id: string
  domainId: string
  address: string // local part
  quotaMB: number
  usedMB: number
  status: 'active' | 'disabled'
  forwardTo?: string
  createdAt: string
  lastLoginAt?: string
}

export interface MailAlias {
  id: string
  domainId: string
  source: string
  destination: string
  active: boolean
}

export interface MailQueueItem {
  id: string
  from: string
  to: string
  subject: string
  size: number
  status: 'queued' | 'sending' | 'deferred' | 'bounced'
  attempts: number
  queuedAt: string
}

export interface MailSettings {
  smtpEnabled: boolean
  smtpPort: number
  smtpsPort: number
  imapEnabled: boolean
  imapPort: number
  imapsPort: number
  pop3Enabled: boolean
  pop3Port: number
  pop3sPort: number
  tlsEnabled: boolean
  antiSpamEnabled: boolean
  maxMessageSizeMB: number
}

/* ------------------------------- HOSTING PLANS ------------------------------ */

export interface HostingPlan {
  id: string
  name: string
  description: string
  storageGB: number // 0 = unlimited
  bandwidthGB: number // 0 = unlimited
  websiteLimit: number // 0 = unlimited
  databaseLimit: number
  ftpLimit: number
  mailLimit: number
  cpuPercent: number
  ramMB: number
  priceMonthly: number
  features: string[]
  active: boolean
}

export interface HostingUser {
  id: string
  username: string
  email: string
  planId: string
  status: 'active' | 'suspended' | 'inactive'
  websites: number
  databases: number
  storageUsedMB: number
  bandwidthUsedGB: number
  createdAt: string
  expiresAt?: string
}

/* ---------------------------- WEBSITE EXPIRATION ---------------------------- */

export type WebsiteLifecycleStatus = 'active' | 'expiring-soon' | 'expired' | 'grace-period' | 'suspended'

export interface WebsiteExpiration {
  websiteId: string
  startDate: string
  expirationDate: string | null // null = unlimited
  durationDays: number | null // null = unlimited
  gracePeriodDays: number
  autoSuspend: boolean
  autoDelete: boolean
  status: WebsiteLifecycleStatus
}

export interface SuspensionPageConfig {
  title: string
  message: string
  contactEmail?: string
  contactPhone?: string
  logoUrl?: string
  faviconUrl?: string
  backgroundColor: string
  customHtml?: string
  customCss?: string
  updatedAt: string
}

export const EXPIRATION_PRESETS = [
  { label: '7 days', days: 7 },
  { label: '30 days', days: 30 },
  { label: '90 days', days: 90 },
  { label: '180 days', days: 180 },
  { label: '365 days', days: 365 },
] as const

/* ------------------------------ PANEL SETTINGS ------------------------------ */

export interface PanelSettings {
  panelPort: number
  accessPath: string // e.g. /wlasf20 — NEVER hardcode in UI
  forceHttps: boolean
  sessionTimeoutMinutes: number
  maxSessions: number
  loginRateLimit: number // attempts per window
  loginRateWindowMinutes: number
  failedLoginLockoutMinutes: number
  ipWhitelist: string[]
  ipBlacklist: string[]
  trustedIps: string[]
  twoFactorEnabled: boolean
  panelVersion: string
  agentVersion: string
}

/* --------------------------------- UPDATES ---------------------------------- */

export interface UpdateInfo {
  currentPanelVersion: string
  currentAgentVersion: string
  latestPanelVersion: string
  latestAgentVersion: string
  updateAvailable: boolean
  changelog: { version: string; date: string; notes: string[] }[]
}

/* ------------------------------ NOTIFICATIONS ------------------------------- */

export type NotificationKind =
  | 'ssl-expiration'
  | 'website-expiration'
  | 'backup-failure'
  | 'disk-full'
  | 'service-down'
  | 'security-alert'
  | 'update-available'
  | 'task-completed'
