import type { ApiCredential, NotificationItem, PanelUser } from '~/types'
import { daysAgo, hoursAgo, minutesAgo } from './helpers'

export const notifications: NotificationItem[] = [
  {
    id: 'ntf-1',
    title: 'SSL certificate expiring soon',
    description: 'The certificate for test.com expires in 12 days.',
    level: 'warning',
    time: minutesAgo(42),
    read: false,
  },
  {
    id: 'ntf-2',
    title: 'Backup completed',
    description: 'example.com full site backup finished successfully (1.4 GB).',
    level: 'success',
    time: hoursAgo(6),
    read: false,
  },
  {
    id: 'ntf-3',
    title: 'Suspicious SSH activity blocked',
    description: 'Fail2ban banned 203.0.113.42 after repeated failed logins.',
    level: 'error',
    time: hoursAgo(29),
    read: true,
  },
  {
    id: 'ntf-4',
    title: 'Update available',
    description: 'Apache 2.4.62 and MongoDB 8.0.4 updates are available in the App Store.',
    level: 'info',
    time: daysAgo(1),
    read: true,
  },
]

export const currentUser: PanelUser = {
  id: 'user-1',
  name: 'Admin',
  email: 'admin@mypanel.local',
  role: 'admin',
  lastLogin: hoursAgo(3),
}

export const panelUsers: PanelUser[] = [
  currentUser,
  {
    id: 'user-2',
    name: 'Budi Santoso',
    email: 'budi@mypanel.local',
    role: 'operator',
    lastLogin: daysAgo(2),
  },
]

export const apiCredentials: ApiCredential[] = [
  {
    id: 'key-1',
    label: 'CI/CD deploy key',
    prefix: 'mp_live_7f3a…',
    createdAt: daysAgo(90),
    lastUsed: hoursAgo(4),
  },
  {
    id: 'key-2',
    label: 'Monitoring integration',
    prefix: 'mp_live_c91d…',
    createdAt: daysAgo(30),
    lastUsed: null,
  },
]
