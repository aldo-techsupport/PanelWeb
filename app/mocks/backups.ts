import type { Backup } from '~/types'
import { daysAgo, hoursAgo, minutesAgo } from './helpers'

export const backups: Backup[] = [
  {
    id: 'bk-1',
    name: 'example.com — full site',
    type: 'website',
    target: 'example.com',
    size: 1.4 * 1024 ** 3,
    createdAt: hoursAgo(6),
    status: 'completed',
  },
  {
    id: 'bk-2',
    name: 'example_com database dump',
    type: 'database',
    target: 'example_com',
    size: 402 * 1024 ** 2,
    createdAt: hoursAgo(6),
    status: 'completed',
  },
  {
    id: 'bk-3',
    name: 'Full server snapshot',
    type: 'full',
    target: 'mypanel-srv-01',
    size: 38.6 * 1024 ** 3,
    createdAt: daysAgo(2),
    status: 'completed',
  },
  {
    id: 'bk-4',
    name: 'acme_blog database dump',
    type: 'database',
    target: 'acme_blog',
    size: 1.28 * 1024 ** 3,
    createdAt: daysAgo(3),
    status: 'failed',
  },
  {
    id: 'bk-5',
    name: 'blog.acme.io — full site',
    type: 'website',
    target: 'blog.acme.io',
    size: 2.9 * 1024 ** 3,
    createdAt: daysAgo(5),
    status: 'completed',
  },
  {
    id: 'bk-6',
    name: 'Scheduled nightly (running)',
    type: 'full',
    target: 'mypanel-srv-01',
    size: 0,
    createdAt: minutesAgo(12),
    status: 'running',
  },
]
