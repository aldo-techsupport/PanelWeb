import type { PhpVersion } from '~/types'

const defaultSettings = {
  upload_max_filesize: '64M',
  post_max_size: '64M',
  max_execution_time: '300',
  memory_limit: '256M',
  'date.timezone': 'UTC',
}

export const phpVersions: PhpVersion[] = [
  {
    version: '8.1',
    status: 'stopped',
    sites: 1,
    extensions: [
      { name: 'mysqli', enabled: true },
      { name: 'pdo_mysql', enabled: true },
      { name: 'curl', enabled: true },
      { name: 'gd', enabled: true },
      { name: 'mbstring', enabled: true },
      { name: 'opcache', enabled: true },
      { name: 'redis', enabled: false },
      { name: 'imagick', enabled: false },
    ],
    settings: { ...defaultSettings },
  },
  {
    version: '8.2',
    status: 'running',
    sites: 1,
    extensions: [
      { name: 'mysqli', enabled: true },
      { name: 'pdo_mysql', enabled: true },
      { name: 'curl', enabled: true },
      { name: 'gd', enabled: true },
      { name: 'mbstring', enabled: true },
      { name: 'opcache', enabled: true },
      { name: 'redis', enabled: true },
      { name: 'imagick', enabled: false },
    ],
    settings: { ...defaultSettings },
  },
  {
    version: '8.3',
    status: 'running',
    sites: 2,
    extensions: [
      { name: 'mysqli', enabled: true },
      { name: 'pdo_mysql', enabled: true },
      { name: 'curl', enabled: true },
      { name: 'gd', enabled: true },
      { name: 'mbstring', enabled: true },
      { name: 'opcache', enabled: true },
      { name: 'redis', enabled: true },
      { name: 'imagick', enabled: true },
    ],
    settings: { ...defaultSettings, upload_max_filesize: '128M', post_max_size: '128M' },
  },
  {
    version: '8.4',
    status: 'not-installed',
    sites: 0,
    extensions: [],
    settings: { ...defaultSettings },
  },
]
