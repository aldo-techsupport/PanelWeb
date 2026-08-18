/* ------------------------------ Websites ----------------------------------- */

export type WebsiteStatus = 'running' | 'stopped' | 'error' | 'provisioning' | 'disabled'
export type WebServerKind = 'nginx' | 'apache' | 'openlitespeed'
export type SslState = 'active' | 'expiring' | 'expired' | 'none' | 'pending' | 'failed'
export type SiteCategory = 'default' | 'wordpress' | 'laravel' | 'nodejs' | 'nuxt' | 'nextjs' | 'static' | 'api' | 'other'

export interface Website {
  id: string
  domain: string
  subdomains: string[]
  aliases: string[]
  rootPath: string
  status: WebsiteStatus
  webServer: WebServerKind
  phpVersion: string | null
  ssl: SslState
  sslProvider?: 'letsencrypt' | 'zerossl' | 'custom'
  sslDomains: string[]
  sslExpireAt?: string
  databaseId?: string
  ftpAccount?: string
  createdAt: string
  updatedAt: string
  lastBackupAt?: string
  monthlyTraffic: number // bytes
  diskUsage: number // bytes
  category: SiteCategory
}

export interface CreateWebsiteInput {
  domains: string[]
  description?: string
  rootPath: string
  webServer: WebServerKind
  phpVersion: string
  category: SiteCategory
  ssl: {
    enabled: boolean
    provider: 'letsencrypt'
    email: string
    autoRenew: boolean
    httpToHttpsRedirect: boolean
    h2: boolean
    hsts: boolean
    ocspStapling: boolean
  }
  database: {
    create: boolean
    engine: 'mysql' | 'mariadb' | 'postgresql'
    name?: string
    user?: string
    password?: string
    host: string
    port: number
  }
  ftp: {
    create: boolean
    username?: string
    password?: string
  }
  advanced?: AdvancedSettings
  resourceLimits?: ResourceLimits
}

export interface SiteDomain {
  primary: string
  subdomains: string[]
  aliases: string[]
}

export interface SiteRuntimeConfig {
  webServer: WebServerKind
  phpVersion: string
  category: SiteCategory
}

export interface SiteSSLConfig {
  enabled: boolean
  provider: 'letsencrypt'
  email: string
  autoRenew: boolean
  httpToHttpsRedirect: boolean
  h2: boolean
  hsts: boolean
  ocspStapling: boolean
}

export interface SiteFTPConfig {
  create: boolean
  username?: string
  password?: string
}

export interface SiteDatabaseConfig {
  create: boolean
  engine: 'mysql' | 'mariadb' | 'postgresql'
  name?: string
  user?: string
  password?: string
  host: string
  port: number
  createAutoUser: boolean
}

export interface AdvancedSettings {
  index: string
  directoryListing: boolean
  accessLog: boolean
  errorLog: boolean
  logRetentionDays: number
  gzip: boolean
  brotli: boolean
  websocket: boolean
  http2: boolean
  http3: boolean
  customHeaders: Record<string, string>
  nginxConfig?: string
  apacheConfig?: string
  basicAuth?: {
    enabled: boolean
    username: string
    password: string
  }
  antiHotlink: boolean
}

export interface ResourceLimits {
  cpuPercent: number
  memoryMB: number
  bandwidthGB: number
  storageGB: number
}

export interface GitDeployConfig {
  repository: string
  branch: string
  deployPath: string
  runtime: 'node' | 'php'
  nodeVersion: string
  phpVersion: string
  installCommand: string
  buildCommand: string
  startCommand: string
  environmentVariables: Record<string, string>
  autoDeploy: boolean
  deployOnPush: boolean
}

export interface BatchSiteConfig {
  count: number
  template: Partial<CreateWebsiteInput>
  domainPattern: string
  incrementStart: number
}

/* --------------------------------- SSL ------------------------------------- */

export type CertificateStatus = 'active' | 'expiring' | 'expired' | 'not-installed' | 'pending' | 'failed'

export interface SslCertificate {
  id: string
  commonName: string
  domains: string[]
  issuer: string
  serialNumber: string
  validFrom: string
  validUntil: string
  signatureAlgorithm: string
  keyType: string
  keySize: number
  fingerprint: string
  status: CertificateStatus
  provider: 'letsencrypt' | 'zerossl' | 'custom'
  email: string
  challengeType: 'http-01' | 'dns-01'
  autoRenew: boolean
  renewalDaysBeforeExpiration: number
  nextRenewalAt?: string
  httpsRedirect: boolean
  websiteId?: string
  createdAt: string
  installedAt?: string
}

export interface CertificateDomain {
  domain: string
  san: boolean
}

export interface SSLChallenge {
  type: 'http-01' | 'dns-01'
  recordName?: string
  recordValue?: string
}

export interface IssueCertificateInput {
  domains: string[]
  email: string
  provider: 'letsencrypt'
  challengeType: 'http-01' | 'dns-01'
  autoRenew: boolean
  renewalDaysBeforeExpiration: number
  httpToHttpsRedirect: boolean
}

export interface RenewCertificateInput {
  certificateId: string
}

export interface RevokeCertificateInput {
  certificateId: string
  reason: string
}

/* ----------------------------- Deployments --------------------------------- */

export type DeploymentStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled'

export interface Deployment {
  id: string
  websiteId: string
  type: 'create' | 'update' | 'deploy' | 'rollback'
  status: DeploymentStatus
  progress: number
  steps: DeploymentStep[]
  startedAt: string
  completedAt?: string
  error?: string
}

export interface DeploymentStep {
  id: string
  title: string
  command: string
  status: 'pending' | 'running' | 'done' | 'error'
  output: string[]
}

export interface OneClickDeployInput {
  type: 'wordpress' | 'laravel' | 'nodejs' | 'nuxt' | 'nextjs' | 'static'
  websiteId?: string
  config: Record<string, any>
}

export interface WordPressDeployConfig {
  domain: string
  phpVersion: string
  database: CreateDatabaseInput
  adminUsername: string
  adminPassword: string
  siteTitle: string
  ssl: boolean
}

export interface LaravelDeployConfig {
  domain: string
  phpVersion: string
  repository: string
  branch: string
  documentRoot: string
  database?: CreateDatabaseInput
  composerInstall: boolean
  generateAppKey: boolean
  ssl: boolean
}

export interface NodeJsDeployConfig {
  domain: string
  repository: string
  branch: string
  nodeVersion: string
  installCommand: string
  buildCommand: string
  startCommand: string
  port: number
  ssl: boolean
}

export interface NuxtDeployConfig extends NodeJsDeployConfig {
  ssr: boolean
}

export interface NextDeployConfig extends NodeJsDeployConfig {
  output: 'standalone' | 'export'
}

export interface CreateDatabaseInput {
  engine: 'mysql' | 'mariadb' | 'postgresql'
  name: string
  user: string
  password: string
  host: string
  port: number
}

/* ------------------------------- Mock Data --------------------------------- */

export interface OneClickTemplate {
  id: string
  name: string
  description: string
  icon: string
  requirements: string[]
  defaultConfig: Record<string, any>
}

export const ONE_CLICK_TEMPLATES: OneClickTemplate[] = [
  {
    id: 'wordpress',
    name: 'WordPress',
    description: 'CMS deployment with optimized PHP stack',
    icon: 'M4',
    requirements: ['PHP 7.4+', 'MySQL/MariaDB', 'Web Server'],
    defaultConfig: {
      phpVersion: '8.1',
      ssl: true,
    },
  },
  {
    id: 'laravel',
    name: 'Laravel',
    description: 'Modern PHP framework with artisan support',
    icon: 'Λ',
    requirements: ['PHP 8.0+', 'Composer', 'MySQL/PostgreSQL'],
    defaultConfig: {
      phpVersion: '8.2',
      ssl: true,
      composerInstall: true,
      generateAppKey: true,
    },
  },
  {
    id: 'nodejs',
    name: 'Node.js App',
    description: 'General purpose Node.js application',
    icon: 'N',
    requirements: ['Node.js 16+', 'npm/yarn/pnpm'],
    defaultConfig: {
      nodeVersion: '20',
      installCommand: 'npm install',
      buildCommand: '',
      startCommand: 'npm start',
    },
  },
  {
    id: 'nuxt',
    name: 'Nuxt.js',
    description: 'Vue.js meta-framework for SSR applications',
    icon: 'N',
    requirements: ['Node.js 18+', 'npm/yarn/pnpm'],
    defaultConfig: {
      nodeVersion: '20',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      startCommand: 'npm run start',
      ssr: true,
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'React framework with server-side rendering',
    icon: 'N',
    requirements: ['Node.js 18+', 'npm/yarn/pnpm'],
    defaultConfig: {
      nodeVersion: '20',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      startCommand: 'npm start',
      output: 'standalone',
    },
  },
  {
    id: 'static',
    name: 'Static HTML',
    description: 'Simple static website hosting',
    icon: 'H',
    requirements: ['Web Server'],
    defaultConfig: {},
  },
]
