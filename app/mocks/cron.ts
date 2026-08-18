import type { CronJob } from '~/types'
import { hoursAgo, minutesAgo } from './helpers'

function inMinutes(minutes: number): string {
  return new Date(Date.now() + minutes * 60_000).toISOString()
}

export const cronJobs: CronJob[] = [
  {
    id: 'cron-1',
    name: 'WordPress scheduled tasks',
    schedule: '*/15 * * * *',
    scheduleLabel: 'Every 15 minutes',
    command: 'php /www/wwwroot/example.com/wp-cron.php',
    user: 'www',
    enabled: true,
    lastRun: minutesAgo(9),
    nextRun: inMinutes(6),
    lastStatus: 'success',
  },
  {
    id: 'cron-2',
    name: 'Nightly database backup',
    schedule: '0 2 * * *',
    scheduleLabel: 'Daily at 02:00',
    command: '/www/server/backup.sh --databases',
    user: 'root',
    enabled: true,
    lastRun: hoursAgo(19),
    nextRun: inMinutes(7 * 60 + 42),
    lastStatus: 'success',
  },
  {
    id: 'cron-3',
    name: 'Renew SSL certificates',
    schedule: '30 3 * * 0',
    scheduleLabel: 'Weekly on Sunday at 03:30',
    command: 'certbot renew --quiet',
    user: 'root',
    enabled: true,
    lastRun: hoursAgo(24 * 2 + 8),
    nextRun: inMinutes(24 * 60 * 3 + 120),
    lastStatus: 'success',
  },
  {
    id: 'cron-4',
    name: 'Queue worker keepalive',
    schedule: '* * * * *',
    scheduleLabel: 'Every minute',
    command: 'php /www/wwwroot/test.com/artisan schedule:run',
    user: 'www',
    enabled: false,
    lastRun: hoursAgo(50),
    nextRun: '—',
    lastStatus: 'error',
  },
]
