import type { ActivityItem } from '~/types'
import { daysAgo, hoursAgo, minutesAgo } from './helpers'

export const activity: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'service',
    message: 'Nginx restarted',
    level: 'success',
    time: minutesAgo(14),
  },
  {
    id: 'act-2',
    type: 'backup',
    message: 'Backup completed — example.com (1.4 GB)',
    level: 'success',
    time: hoursAgo(6),
  },
  {
    id: 'act-3',
    type: 'ssl',
    message: 'SSL certificate renewed for example.com',
    level: 'success',
    time: hoursAgo(11),
  },
  {
    id: 'act-4',
    type: 'database',
    message: 'Database created — analytics (PostgreSQL)',
    level: 'info',
    time: hoursAgo(26),
  },
  {
    id: 'act-5',
    type: 'security',
    message: 'Fail2ban banned 203.0.113.42 after 6 failed SSH attempts',
    level: 'warning',
    time: hoursAgo(29),
  },
  {
    id: 'act-6',
    type: 'service',
    message: 'PHP 8.3 installed',
    level: 'success',
    time: daysAgo(2),
  },
  {
    id: 'act-7',
    type: 'website',
    message: 'Website created — staging.acme.io',
    level: 'info',
    time: daysAgo(33),
  },
  {
    id: 'act-8',
    type: 'system',
    message: 'Kernel updated to 6.8.0-51-generic',
    level: 'info',
    time: daysAgo(3),
  },
]
