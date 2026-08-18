/**
 * Shared domain types for MyPanel.
 * These mirror the shapes the future Flask API is expected to return.
 */

/* ---------------------------------- Common --------------------------------- */

export type ResourceRange = '1h' | '6h' | '24h' | '7d'

export interface MetricPoint {
  /** epoch milliseconds */
  time: number
  value: number
}

export interface MetricSeries {
  label: string
  unit: string
  points: MetricPoint[]
}

export type GenericStatus = 'success' | 'error' | 'info' | 'warning'

/* ---------------------------------- Server --------------------------------- */

export interface CpuInfo {
  usage: number
  cores: number
  threads?: number
  model: string
  loadAverage: [number, number, number]
}

export interface ServerStats {
  cpu: CpuInfo
  memory: { used: number; total: number; percent?: number }
  swap: { used: number; total: number }
  disk: { used: number; total: number; mount: string; percent?: number; inodeUsed?: number; inodeTotal?: number }
  network: { rxBytes: number; txBytes: number; rxRate: number; txRate: number }
  uptime: number // seconds
}

export interface ServerMetrics {
  cpu: MetricSeries
  memory: MetricSeries
  disk: MetricSeries
  network: { upload: MetricSeries; download: MetricSeries }
}

export interface ServerInfo {
  hostname: string
  os: string
  distribution?: string
  version?: string
  kernel: string
  arch: string
  ip: string
  ipv6?: string
  gateway?: string
  dns?: string[]
  panelVersion: string
  pythonVersion: string
  timezone?: string
  bootTime?: string
  gpu?: string
}

/* --------------------------------- Websites -------------------------------- */

export type WebsiteStatus = 'running' | 'stopped' | 'error'
export type SslState = 'active' | 'expiring' | 'expired' | 'none'
export type WebServerKind = 'nginx' | 'apache'

export interface Website {
  id: string
  domain: string
  aliases: string[]
  rootPath: string
  status: WebsiteStatus
  phpVersion: string | null
  ssl: SslState
  webServer: WebServerKind
  diskUsage: number // bytes
  databaseName: string | null
  createdAt: string
  monthlyTraffic: number // bytes
  ip: string
}

export interface CreateWebsiteInput {
  domain: string
  aliases?: string[]
  webServer: WebServerKind
  phpVersion: string
  createDatabase: boolean
  ssl: boolean
}

/* -------------------------------- Databases -------------------------------- */

export type DatabaseEngine = 'mysql' | 'mariadb' | 'postgresql' | 'redis' | 'mongodb'

export interface Database {
  id: string
  name: string
  engine: DatabaseEngine
  user: string
  host: string
  port: number
  size: number // bytes
  status: 'online' | 'offline'
  createdAt: string
}

export interface DatabaseUser {
  id: string
  username: string
  host: string
  permissions: ('all' | 'read' | 'write' | string[])
}

export interface CreateDatabaseInput {
  engine: DatabaseEngine
  name: string
  user: string
  password: string
  host: string
  port: number
}

/* -------------------------------- Domains -------------------------------- */

export type DomainType = 'domain' | 'subdomain' | 'alias'

export interface Domain {
  id: string
  type: DomainType
  name: string
  aliasOf?: string
  websiteId?: string
  ssl: SslState
  createdAt: string
}

export interface RedirectRule {
  from: string
  to: string
  type: '301' | '302'
}

/* -------------------------------- App Store -------------------------------- */

export type AppCategory =
  | 'web-server'
  | 'database'
  | 'runtime'
  | 'cache'
  | 'dev-tools'
  | 'cms'
  | 'docker'
  | 'monitoring'
  | 'security'

export interface StoreApp {
  id: string
  name: string
  description: string
  icon: string
  category: AppCategory
  version: string
  size: string
  installed: boolean
  installedVersion?: string
  updateAvailable: boolean
  running: boolean
  downloads: string
  rating: number
  requirements: string[]
}

/* ------------------------------- File manager ------------------------------ */

export interface FileEntry {
  id: string
  name: string
  type: 'file' | 'directory'
  size: number
  modified: string
  permissions: string // e.g. "drwxr-xr-x"
  owner: string
  group: string
  children?: FileEntry[]
  path: string
}

/* ----------------------------------- SSL ----------------------------------- */

export type CertificateStatus = 'active' | 'expiring' | 'expired' | 'not-installed'

export interface SslCertificate {
  id: string
  domain: string
  certificate: string // e.g. "Let's Encrypt R11"
  privateKey: string
  issuer: string
  expiresAt: string | null
  san: string[]
  fingerprint: string
  status: CertificateStatus
  autoRenew: boolean
}

export interface CreateCertificateInput {
  domain: string
  provider: string
  email: string
  autoRenew: boolean
}

/* ---------------------------------- Docker --------------------------------- */

export type ContainerStatus = 'running' | 'stopped' | 'restarting' | 'paused' | 'exited'

export interface DockerContainer {
  id: string
  name: string
  image: string
  status: ContainerStatus
  cpu: number // percent
  memory: number // bytes
  memoryLimit: number // bytes
  ports: string[]
  createdAt: string
  uptime?: number
}

export interface DockerImage {
  id: string
  repository: string
  tag: string
  size: number
  createdAt: string
}

export interface DockerVolume {
  name: string
  driver: string
  mountpoint: string
  createdAt: string
}

export interface DockerNetwork {
  name: string
  driver: string
  subnet: string
  gateway: string
  containers: number
}

/* --------------------------------- Cron jobs ------------------------------- */

export interface CronJob {
  id: string
  name: string
  schedule: string // cron expression
  scheduleLabel: string
  command: string
  user: string
  enabled: boolean
  lastRun: string | null
  nextRun: string
  lastStatus: 'success' | 'error' | 'running' | null
}

export interface CreateCronInput {
  name: string
  schedule: string
  scheduleLabel: string
  command: string
  user: string
  enabled: boolean
}

/* ---------------------------------- Backups -------------------------------- */

export type BackupType = 'website' | 'database' | 'full'
export type BackupStatus = 'completed' | 'failed' | 'running'

export interface Backup {
  id: string
  name: string
  type: BackupType
  target: string
  size: number
  createdAt: string
  status: BackupStatus
}

/* --------------------------------- Firewall -------------------------------- */

export type FirewallRuleAction = 'allow' | 'deny'
export type FirewallDirection = 'inbound' | 'outbound'

export interface FirewallRule {
  id: string
  direction: FirewallDirection
  port: string
  protocol: 'tcp' | 'udp' | 'any'
  source: string
  action: FirewallRuleAction
  status: 'active' | 'disabled'
  description?: string
}

export interface FirewallStatus {
  enabled: boolean
  inboundRules: number
  outboundRules: number
  blockedToday: number
}

/* --------------------------------- Services -------------------------------- */

export type ServiceStatus = 'running' | 'stopped' | 'error' | 'restarting' | 'installing'

export interface ServerService {
  id: string
  name: string
  displayName: string
  version: string
  status: ServiceStatus
  startup: boolean
  memory: number
  uptime: number // seconds
  description: string
}

/* ------------------------------------ PHP ---------------------------------- */

export type PhpStatus = 'running' | 'stopped' | 'not-installed' | 'installing'

export interface PhpVersion {
  version: string
  status: PhpStatus
  sites: number
  extensions: { name: string; enabled: boolean }[]
  settings: Record<string, string>
}

/* ----------------------------------- Nginx --------------------------------- */

export interface NginxStatus {
  version: string
  status: ServiceStatus
  workers: number
  connections: { active: number; reading: number; writing: number; waiting: number }
  requestsPerSecond: number
  totalRequests: number
  modules: { name: string; enabled: boolean }[]
}

/* ---------------------------------- Processes ------------------------------ */

export type ProcessStatus = 'running' | 'sleeping' | 'stopped' | 'zombie'

export interface Process {
  pid: number
  name: string
  user: string
  cpu: number // percent
  memory: number // bytes
  status: ProcessStatus
  uptime: number // seconds
  command: string
}

/* --------------------------------- Activity -------------------------------- */

export interface ActivityItem {
  id: string
  type: 'service' | 'website' | 'database' | 'ssl' | 'backup' | 'system' | 'security'
  message: string
  level: GenericStatus
  time: string
}

/* ------------------------------- Notifications ----------------------------- */

export interface NotificationItem {
  id: string
  title: string
  description: string
  level: GenericStatus
  time: string
  read: boolean
}

/* -------------------------------- AI agent --------------------------------- */

export type AgentStepStatus = 'pending' | 'running' | 'done' | 'error'

export interface AgentStep {
  id: string
  title: string
  command: string
  status: AgentStepStatus
  output: string[]
}

export type AgentPlanStatus = 'awaiting-approval' | 'running' | 'completed' | 'cancelled'

export interface AgentPlan {
  title: string
  steps: AgentStep[]
  status: AgentPlanStatus
}

export interface AgentMessage {
  id: string
  role: 'user' | 'agent'
  content: string
  createdAt: number
  plan?: AgentPlan
  thinking?: boolean
}

export interface AgentTask {
  id: string
  title: string
  status: 'completed' | 'failed' | 'running'
  summary: string
  createdAt: number
}

/* -------------------------------- Terminal --------------------------------- */

export type TerminalLineKind = 'command' | 'output' | 'error' | 'system'

export interface TerminalLine {
  id: number
  kind: TerminalLineKind
  text: string
}

export interface TerminalSession {
  id: string
  name: string
  lines: TerminalLine[]
  active: boolean
}

/* ------------------------------- Task Manager ------------------------------ */

export type TaskStatus = 'running' | 'queued' | 'completed' | 'failed' | 'cancelled'

export interface Task {
  id: string
  name: string
  type: string
  progress: number // 0-100
  startedAt: string
  completedAt?: string
  status: TaskStatus
  logs: string[]
  error?: string
}

/* ------------------------------- Log Manager ------------------------------- */

export type LogLevel = 'INFO' | 'WARNING' | 'ERROR' | 'DEBUG'
export type LogCategory = 'system' | 'nginx' | 'apache' | 'php' | 'mysql' | 'docker' | 'security' | 'panel' | 'agent'

export interface LogEntry {
  id: string
  timestamp: string
  level: LogLevel
  category: LogCategory
  message: string
}

/* ------------------------------- Security Audit ---------------------------- */

export type CheckStatus = 'passed' | 'warning' | 'critical'

export interface SecurityCheck {
  id: string
  name: string
  status: CheckStatus
  description: string
  recommendation?: string
}

export interface SecurityScore {
  score: number // 0-100
  checks: SecurityCheck[]
}

/* ------------------------------- Access Control ---------------------------- */

export type UserRole = 'admin' | 'operator' | 'developer' | 'readonly'
export type UserStatus = 'active' | 'suspended' | 'inactive'

export interface PanelUser {
  id: string
  username: string
  email: string
  role: UserRole
  status: UserStatus
  lastLogin: string
  createdAt: string
}

export interface ApiCredential {
  id: string
  label: string
  prefix: string
  createdAt: string
  lastUsed: string | null
}

/* --------------------------------- SSH ------------------------------------- */

export interface SshConfig {
  port: number
  rootLogin: boolean
  passwordAuth: boolean
  publicKeyAuth: boolean
  sessions: number
}

/* ------------------------------- Fail2Ban ---------------------------------- */

export interface Jail {
  id: string
  name: string
  enabled: boolean
  banned: number
  maxRetry: number
  findTime: number
  banTime: number
}

export interface Fail2BanStatus {
  enabled: boolean
  jails: Jail[]
  bannedIPs: number
}
