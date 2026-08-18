import type {
  DnsZone,
  DnsRecord,
  FtpAccount,
  MailDomain,
  MailAccount,
  MailAlias,
  MailQueueItem,
  MailSettings,
  HostingPlan,
  HostingUser,
  WebsiteExpiration,
  SuspensionPageConfig,
  PanelSettings,
  UpdateInfo,
} from '~/types/modules'
import { daysAgo, hoursAgo, daysFromNow, minutesAgo } from './helpers'

/* ----------------------------------- DNS ----------------------------------- */

export const dnsZones: DnsZone[] = [
  {
    id: 'zone-1',
    domain: 'example.com',
    serial: 2026081701,
    recordCount: 8,
    nameservers: ['ns1.vendora.io', 'ns2.vendora.io'],
    provider: 'internal',
    propagationStatus: 'propagated',
    createdAt: daysAgo(214),
    updatedAt: hoursAgo(6),
  },
  {
    id: 'zone-2',
    domain: 'acme.io',
    serial: 2026081503,
    recordCount: 5,
    nameservers: ['ns1.vendora.io', 'ns2.vendora.io'],
    provider: 'internal',
    propagationStatus: 'propagated',
    createdAt: daysAgo(410),
    updatedAt: daysAgo(2),
  },
  {
    id: 'zone-3',
    domain: 'myapp.dev',
    serial: 2026081601,
    recordCount: 4,
    nameservers: ['ns1.vendora.io', 'ns2.vendora.io'],
    provider: 'internal',
    propagationStatus: 'propagating',
    createdAt: daysAgo(60),
    updatedAt: minutesAgo(40),
  },
]

export const dnsRecords: DnsRecord[] = [
  { id: 'rec-1', zoneId: 'zone-1', type: 'A', name: '@', content: '103.28.54.17', ttl: 3600, priority: null, updatedAt: daysAgo(30) },
  { id: 'rec-2', zoneId: 'zone-1', type: 'A', name: 'www', content: '103.28.54.17', ttl: 3600, priority: null, updatedAt: daysAgo(30) },
  { id: 'rec-3', zoneId: 'zone-1', type: 'AAAA', name: '@', content: '2400:6180:0:d0::91:1001', ttl: 3600, priority: null, updatedAt: daysAgo(30) },
  { id: 'rec-4', zoneId: 'zone-1', type: 'CNAME', name: 'blog', content: 'example.com.', ttl: 1800, priority: null, updatedAt: daysAgo(12) },
  { id: 'rec-5', zoneId: 'zone-1', type: 'MX', name: '@', content: 'mail.example.com.', ttl: 3600, priority: 10, updatedAt: daysAgo(90) },
  { id: 'rec-6', zoneId: 'zone-1', type: 'TXT', name: '@', content: 'v=spf1 mx a:mail.example.com ~all', ttl: 3600, priority: null, updatedAt: daysAgo(90) },
  { id: 'rec-7', zoneId: 'zone-1', type: 'NS', name: '@', content: 'ns1.vendora.io.', ttl: 86400, priority: null, updatedAt: daysAgo(214) },
  { id: 'rec-8', zoneId: 'zone-1', type: 'CAA', name: '@', content: 'letsencrypt.org', ttl: 3600, priority: null, caaFlags: 0, caaTag: 'issue', updatedAt: daysAgo(15) },
  { id: 'rec-9', zoneId: 'zone-2', type: 'A', name: '@', content: '103.28.54.17', ttl: 3600, priority: null, updatedAt: daysAgo(20) },
  { id: 'rec-10', zoneId: 'zone-2', type: 'A', name: 'blog', content: '103.28.54.17', ttl: 3600, priority: null, updatedAt: daysAgo(20) },
  { id: 'rec-11', zoneId: 'zone-2', type: 'MX', name: '@', content: 'mail.acme.io.', ttl: 3600, priority: 10, updatedAt: daysAgo(60) },
  { id: 'rec-12', zoneId: 'zone-2', type: 'TXT', name: '_dmarc', content: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@acme.io', ttl: 3600, priority: null, updatedAt: daysAgo(45) },
  { id: 'rec-13', zoneId: 'zone-2', type: 'NS', name: '@', content: 'ns1.vendora.io.', ttl: 86400, priority: null, updatedAt: daysAgo(410) },
  { id: 'rec-14', zoneId: 'zone-3', type: 'A', name: '@', content: '103.28.54.17', ttl: 300, priority: null, updatedAt: minutesAgo(40) },
  { id: 'rec-15', zoneId: 'zone-3', type: 'A', name: 'api', content: '103.28.54.17', ttl: 300, priority: null, updatedAt: minutesAgo(40) },
  { id: 'rec-16', zoneId: 'zone-3', type: 'CNAME', name: 'staging', content: 'myapp.dev.', ttl: 300, priority: null, updatedAt: hoursAgo(5) },
  { id: 'rec-17', zoneId: 'zone-3', type: 'SRV', name: '_sip._tcp', content: 'sip.myapp.dev.', ttl: 3600, priority: 10, weight: 60, srvPort: 5060, updatedAt: daysAgo(10) },
]

/* ----------------------------------- FTP ----------------------------------- */

export const ftpAccounts: FtpAccount[] = [
  {
    id: 'ftp-1',
    username: 'ftp_example_com',
    rootPath: '/www/wwwroot/example.com',
    quotaMB: 5120,
    usedMB: 1228,
    status: 'active',
    websiteId: 'site-1',
    createdAt: daysAgo(200),
    lastLoginAt: hoursAgo(8),
  },
  {
    id: 'ftp-2',
    username: 'ftp_blog_acme_io',
    rootPath: '/www/wwwroot/blog.acme.io',
    quotaMB: 2048,
    usedMB: 1930,
    status: 'active',
    websiteId: 'site-3',
    createdAt: daysAgo(380),
    lastLoginAt: daysAgo(1),
  },
  {
    id: 'ftp-3',
    username: 'deploy_static',
    rootPath: '/www/wwwroot/static.company.com',
    quotaMB: 0,
    usedMB: 2150,
    status: 'disabled',
    websiteId: 'site-6',
    createdAt: daysAgo(100),
    lastLoginAt: daysAgo(30),
  },
]

/* ----------------------------------- MAIL ---------------------------------- */

export const mailDomains: MailDomain[] = [
  {
    id: 'mdom-1',
    domain: 'example.com',
    accountCount: 3,
    aliasCount: 2,
    quotaMB: 10240,
    dkimEnabled: true,
    spfEnabled: true,
    dmarcEnabled: true,
    status: 'active',
    createdAt: daysAgo(200),
  },
  {
    id: 'mdom-2',
    domain: 'acme.io',
    accountCount: 2,
    aliasCount: 1,
    quotaMB: 5120,
    dkimEnabled: true,
    spfEnabled: true,
    dmarcEnabled: false,
    status: 'active',
    createdAt: daysAgo(350),
  },
]

export const mailAccounts: MailAccount[] = [
  { id: 'macc-1', domainId: 'mdom-1', address: 'admin', quotaMB: 2048, usedMB: 640, status: 'active', createdAt: daysAgo(200), lastLoginAt: hoursAgo(2) },
  { id: 'macc-2', domainId: 'mdom-1', address: 'info', quotaMB: 1024, usedMB: 310, status: 'active', createdAt: daysAgo(190), lastLoginAt: daysAgo(1) },
  { id: 'macc-3', domainId: 'mdom-1', address: 'noreply', quotaMB: 512, usedMB: 42, status: 'active', createdAt: daysAgo(180), lastLoginAt: daysAgo(6) },
  { id: 'macc-4', domainId: 'mdom-2', address: 'hello', quotaMB: 2048, usedMB: 1210, status: 'active', createdAt: daysAgo(340), lastLoginAt: hoursAgo(12) },
  { id: 'macc-5', domainId: 'mdom-2', address: 'support', quotaMB: 2048, usedMB: 890, status: 'disabled', createdAt: daysAgo(300), lastLoginAt: daysAgo(45) },
]

export const mailAliases: MailAlias[] = [
  { id: 'mal-1', domainId: 'mdom-1', source: 'contact', destination: 'admin@example.com', active: true },
  { id: 'mal-2', domainId: 'mdom-1', source: 'webmaster', destination: 'admin@example.com', active: true },
  { id: 'mal-3', domainId: 'mdom-2', source: 'sales', destination: 'hello@acme.io', active: false },
]

export const mailQueue: MailQueueItem[] = [
  { id: 'mq-1', from: 'noreply@example.com', to: 'user@gmail.com', subject: 'Welcome to example.com', size: 4096, status: 'queued', attempts: 0, queuedAt: minutesAgo(4) },
  { id: 'mq-2', from: 'admin@example.com', to: 'team@acme.io', subject: 'Monthly report', size: 182_300, status: 'sending', attempts: 1, queuedAt: minutesAgo(9) },
  { id: 'mq-3', from: 'info@example.com', to: 'bounce@invalid-host.xyz', subject: 'Re: Invoice #2041', size: 22_040, status: 'deferred', attempts: 3, queuedAt: hoursAgo(2) },
  { id: 'mq-4', from: 'hello@acme.io', to: 'client@corp.example', subject: 'Contract draft', size: 96_500, status: 'bounced', attempts: 5, queuedAt: hoursAgo(7) },
]

export const mailSettings: MailSettings = {
  smtpEnabled: true,
  smtpPort: 25,
  smtpsPort: 465,
  imapEnabled: true,
  imapPort: 143,
  imapsPort: 993,
  pop3Enabled: false,
  pop3Port: 110,
  pop3sPort: 995,
  tlsEnabled: true,
  antiSpamEnabled: true,
  maxMessageSizeMB: 25,
}

/* ------------------------------- HOSTING PLANS ------------------------------ */

export const hostingPlans: HostingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter',
    description: 'Single website, ideal for personal projects',
    storageGB: 5,
    bandwidthGB: 50,
    websiteLimit: 1,
    databaseLimit: 1,
    ftpLimit: 1,
    mailLimit: 5,
    cpuPercent: 25,
    ramMB: 512,
    priceMonthly: 3.5,
    features: ['Let\'s Encrypt SSL', 'Daily backups', 'Email support'],
    active: true,
  },
  {
    id: 'plan-business',
    name: 'Business',
    description: 'Multiple websites with more resources',
    storageGB: 25,
    bandwidthGB: 250,
    websiteLimit: 10,
    databaseLimit: 10,
    ftpLimit: 10,
    mailLimit: 50,
    cpuPercent: 50,
    ramMB: 2048,
    priceMonthly: 12,
    features: ['Let\'s Encrypt SSL', 'Daily backups', 'Staging environment', 'Priority support'],
    active: true,
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    description: 'Unlimited hosting with dedicated resources',
    storageGB: 0,
    bandwidthGB: 0,
    websiteLimit: 0,
    databaseLimit: 0,
    ftpLimit: 0,
    mailLimit: 0,
    cpuPercent: 100,
    ramMB: 8192,
    priceMonthly: 49,
    features: ['Wildcard SSL', 'Hourly backups', 'Staging environment', '24/7 phone support', 'Dedicated IP'],
    active: true,
  },
]

export const hostingUsers: HostingUser[] = [
  {
    id: 'usr-1',
    username: 'admin',
    email: 'admin@vendora.io',
    planId: 'plan-enterprise',
    status: 'active',
    websites: 6,
    databases: 4,
    storageUsedMB: 7340,
    bandwidthUsedGB: 232.6,
    createdAt: daysAgo(410),
  },
  {
    id: 'usr-2',
    username: 'jdoe',
    email: 'john.doe@example.com',
    planId: 'plan-business',
    status: 'active',
    websites: 4,
    databases: 3,
    storageUsedMB: 12_800,
    bandwidthUsedGB: 84.1,
    createdAt: daysAgo(220),
    expiresAt: daysFromNow(140),
  },
  {
    id: 'usr-3',
    username: 'acme_dev',
    email: 'dev@acme.io',
    planId: 'plan-starter',
    status: 'suspended',
    websites: 1,
    databases: 1,
    storageUsedMB: 940,
    bandwidthUsedGB: 4.8,
    createdAt: daysAgo(96),
    expiresAt: daysAgo(3),
  },
]

/* ---------------------------- WEBSITE EXPIRATION ---------------------------- */

export const websiteExpirations: WebsiteExpiration[] = [
  {
    websiteId: 'site-1',
    startDate: daysAgo(214),
    expirationDate: daysFromNow(151),
    durationDays: 365,
    gracePeriodDays: 7,
    autoSuspend: true,
    autoDelete: false,
    status: 'active',
  },
  {
    websiteId: 'site-2',
    startDate: daysAgo(96),
    expirationDate: daysFromNow(12),
    durationDays: 180,
    gracePeriodDays: 7,
    autoSuspend: true,
    autoDelete: false,
    status: 'expiring-soon',
  },
  {
    websiteId: 'site-3',
    startDate: daysAgo(410),
    expirationDate: null,
    durationDays: null,
    gracePeriodDays: 7,
    autoSuspend: false,
    autoDelete: false,
    status: 'active',
  },
  {
    websiteId: 'site-4',
    startDate: daysAgo(33),
    expirationDate: daysAgo(3),
    durationDays: 30,
    gracePeriodDays: 7,
    autoSuspend: true,
    autoDelete: false,
    status: 'grace-period',
  },
  {
    websiteId: 'site-5',
    startDate: daysAgo(60),
    expirationDate: daysFromNow(305),
    durationDays: 365,
    gracePeriodDays: 14,
    autoSuspend: true,
    autoDelete: false,
    status: 'active',
  },
  {
    websiteId: 'site-6',
    startDate: daysAgo(120),
    expirationDate: daysAgo(20),
    durationDays: 90,
    gracePeriodDays: 7,
    autoSuspend: true,
    autoDelete: false,
    status: 'suspended',
  },
]

export const defaultSuspensionPage: SuspensionPageConfig = {
  title: 'Website Suspended',
  message: 'This website has expired or has been suspended. Please contact the site administrator for more information.',
  contactEmail: 'support@vendora.io',
  contactPhone: '+62 21 5555 0100',
  backgroundColor: '#0f172a',
  updatedAt: daysAgo(30),
}

/* ------------------------------ PANEL SETTINGS ------------------------------ */

export const panelSettings: PanelSettings = {
  panelPort: 8888,
  accessPath: '/wlasf20',
  forceHttps: true,
  sessionTimeoutMinutes: 60,
  maxSessions: 3,
  loginRateLimit: 5,
  loginRateWindowMinutes: 15,
  failedLoginLockoutMinutes: 30,
  ipWhitelist: [],
  ipBlacklist: ['45.133.1.102'],
  trustedIps: ['103.28.54.0/24'],
  twoFactorEnabled: false,
  panelVersion: '1.4.2',
  agentVersion: '1.4.1',
}

/* --------------------------------- UPDATES ---------------------------------- */

export const updateInfo: UpdateInfo = {
  currentPanelVersion: '1.4.2',
  currentAgentVersion: '1.4.1',
  latestPanelVersion: '1.5.0',
  latestAgentVersion: '1.5.0',
  updateAvailable: true,
  changelog: [
    {
      version: '1.5.0',
      date: daysAgo(2),
      notes: [
        'New DNS Manager with PowerDNS/Cloudflare provider support',
        'Per-service custom port management',
        'Website expiration and automatic suspension',
        'Improved firewall lockout protection',
      ],
    },
    {
      version: '1.4.2',
      date: daysAgo(21),
      notes: [
        'Let\'s Encrypt HTTP-01 challenge fixes',
        'File manager upload reliability improvements',
      ],
    },
    {
      version: '1.4.1',
      date: daysAgo(45),
      notes: [
        'Initial service port configuration support',
        'Task center retry support',
      ],
    },
  ],
}
