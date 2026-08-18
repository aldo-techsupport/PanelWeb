/** Mock data helpers */
import { daysAgo, hoursAgo } from './helpers'

/** System uptime in seconds */
const UPTIME_SECONDS = 432000 // 5 days

/** Processes mock data */
export const processes = (): any[] => [
  { pid: 1, name: 'systemd', user: 'root', cpu: 0.1, memory: 12 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS, command: '/sbin/init' },
  { pid: 123, name: 'nginx', user: 'www-data', cpu: 0.3, memory: 24 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 600, command: 'nginx: master process /usr/sbin/nginx' },
  { pid: 124, name: 'nginx', user: 'www-data', cpu: 0.0, memory: 8 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 600, command: 'nginx: worker process' },
  { pid: 456, name: 'php-fpm', user: 'www-data', cpu: 0.5, memory: 120 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 700, command: '/usr/sbin/php-fpm8.3' },
  { pid: 789, name: 'mysqld', user: 'mysql', cpu: 2.1, memory: 512 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 1000, command: '/usr/sbin/mysqld' },
  { pid: 1024, name: 'redis-server', user: 'redis', cpu: 0.8, memory: 180 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 1200, command: 'redis-server *:6379' },
  { pid: 2048, name: 'node', user: 'app', cpu: 1.2, memory: 320 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 3600, command: 'node /var/www/myapp/server.js' },
  { pid: 4096, name: 'python', user: 'app', cpu: 0.4, memory: 80 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 5000, command: 'python3 manage.py runserver 0.0.0.0:8000' },
  { pid: 8192, name: 'cron', user: 'root', cpu: 0.0, memory: 4 * 1024 ** 2, status: 'sleeping', uptime: UPTIME_SECONDS - 50000, command: '/usr/sbin/cron -f' },
  { pid: 16384, name: 'sshd', user: 'root', cpu: 0.1, memory: 6 * 1024 ** 2, status: 'running', uptime: UPTIME_SECONDS - 50000, command: '/usr/sbin/sshd -D' },
]

/** Domains mock data */
export const domains = (): any[] => [
  { id: 'dom_01', type: 'domain', name: 'example.com', ssl: 'active', createdAt: daysAgo(180) },
  { id: 'dom_02', type: 'domain', name: 'myshop.local', ssl: 'expiring', createdAt: daysAgo(45) },
  { id: 'dom_03', type: 'subdomain', name: 'blog.example.com', ssl: 'active', createdAt: daysAgo(90) },
  { id: 'dom_04', type: 'subdomain', name: 'api.myshop.local', ssl: 'none', createdAt: daysAgo(30) },
  { id: 'dom_05', type: 'alias', name: 'www.oldsite.com', aliasOf: 'example.com', ssl: 'active', createdAt: daysAgo(200) },
  { id: 'dom_06', type: 'domain', name: 'newproject.dev', ssl: 'none', createdAt: hoursAgo(12) },
]

/** Databases mock data */
export const databases = (): any[] => [
  { id: 'db_01', name: 'wordpress_db', engine: 'mysql', user: 'wp_user', host: 'localhost', port: 3306, size: 150 * 1024 ** 2, status: 'online', createdAt: daysAgo(120) },
  { id: 'db_02', name: 'laravel_app', engine: 'mysql', user: 'laravel_usr', host: 'localhost', port: 3306, size: 85 * 1024 ** 2, status: 'online', createdAt: daysAgo(60) },
  { id: 'db_03', name: 'mariadb_db', engine: 'mariadb', user: 'mariadb_user', host: 'localhost', port: 3306, size: 220 * 1024 ** 2, status: 'online', createdAt: daysAgo(200) },
  { id: 'db_04', name: 'postgres_main', engine: 'postgresql', user: 'pg_admin', host: 'localhost', port: 5432, size: 340 * 1024 ** 2, status: 'online', createdAt: daysAgo(90) },
  { id: 'db_05', name: 'cache_redis', engine: 'redis', user: '', host: 'localhost', port: 6379, size: 45 * 1024 ** 2, status: 'online', createdAt: daysAgo(150) },
  { id: 'db_06', name: 'mongo_analytics', engine: 'mongodb', user: 'mongo_user', host: 'localhost', port: 27017, size: 1200 * 1024 ** 2, status: 'offline', createdAt: daysAgo(30) },
]

/** Database users mock */
export const dbUsers = (): any[] => [
  { id: 'u_01', username: 'wp_user', host: '%', permissions: ['read', 'write'] },
  { id: 'u_02', username: 'laravel_usr', host: 'localhost', permissions: ['all'] },
  { id: 'u_03', username: 'monitoring', host: 'localhost', permissions: ['read'] },
]

/** File manager mock filesystem */
export const fileSystem = (): any => ({
  id: '/',
  name: '/',
  type: 'directory' as const,
  size: 0,
  modified: new Date().toISOString(),
  permissions: 'drwxr-xr-x',
  owner: 'root',
  group: 'root',
  path: '/',
  children: [
    {
      id: 'www',
      name: 'www',
      type: 'directory' as const,
      size: 0,
      modified: new Date().toISOString(),
      permissions: 'drwxr-xr-x',
      owner: 'www-data',
      group: 'www-data',
      path: '/www',
      children: [
        {
          id: 'example-com',
          name: 'example.com',
          type: 'directory' as const,
          size: 0,
          modified: new Date().toISOString(),
          permissions: 'drwxr-xr-x',
          owner: 'www-data',
          group: 'www-data',
          path: '/www/example.com',
          children: [
            { id: 'index.php', name: 'index.php', type: 'file' as const, size: 412, modified: hoursAgo(2), permissions: '-rw-r--r--', owner: 'www-data', group: 'www-data', path: '/www/example.com/index.php' },
            { id: 'wp-config.php', name: 'wp-config.php', type: 'file' as const, size: 3189, modified: hoursAgo(10), permissions: '-rw-r--r--', owner: 'www-data', group: 'www-data', path: '/www/example.com/wp-config.php' },
            { id: '.htaccess', name: '.htaccess', type: 'file' as const, size: 418, modified: daysAgo(30), permissions: '-rw-r--r--', owner: 'www-data', group: 'www-data', path: '/www/example.com/.htaccess' },
            { id: 'wp-content', name: 'wp-content', type: 'directory' as const, size: 0, modified: hoursAgo(5), permissions: 'drwxr-xr-x', owner: 'www-data', group: 'www-data', path: '/www/example.com/wp-content' },
          ],
        },
        {
          id: 'myshop',
          name: 'myshop.local',
          type: 'directory' as const,
          size: 0,
          modified: new Date().toISOString(),
          permissions: 'drwxr-xr-x',
          owner: 'www-data',
          group: 'www-data',
          path: '/www/myshop.local',
          children: [
            { id: 'index.html', name: 'index.html', type: 'file' as const, size: 2048, modified: daysAgo(5), permissions: '-rw-r--r--', owner: 'www-data', group: 'www-data', path: '/www/myshop.local/index.html' },
            { id: 'assets', name: 'assets', type: 'directory' as const, size: 0, modified: daysAgo(3), permissions: 'drwxr-xr-x', owner: 'www-data', group: 'www-data', path: '/www/myshop.local/assets' },
          ],
        },
      ],
    },
    {
      id: 'var',
      name: 'var',
      type: 'directory' as const,
      size: 0,
      modified: new Date().toISOString(),
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      path: '/var',
    },
  ],
})

/** Tasks mock data */
export const tasks = (): any[] => [
  { id: 'task_01', name: 'WordPress Backup', type: 'backup', progress: 100, startedAt: hoursAgo(30), completedAt: hoursAgo(28), status: 'completed', logs: ['Preparing backup...', 'Creating database dump...', 'Compressing files...', 'Uploading to storage...', 'Backup complete!'], error: undefined },
  { id: 'task_02', name: 'Install PHP 8.4', type: 'install', progress: 65, startedAt: hoursAgo(2), completedAt: undefined, status: 'running', logs: ['Downloading PHP 8.4 package...', 'Extracting archive...', 'Compiling modules...', 'Configuring PHP-FPM...'], error: undefined },
  { id: 'task_03', name: 'Clear Nginx Cache', type: 'maintenance', progress: 100, startedAt: hoursAgo(1), completedAt: hoursAgo(0.9), status: 'completed', logs: ['Stopping cache...', 'Deleting cache files...', 'Starting cache...'], error: undefined },
  { id: 'task_04', name: 'Update Packages', type: 'update', progress: 0, startedAt: new Date().toISOString(), completedAt: undefined, status: 'queued', logs: [], error: undefined },
]

/** Log entries mock */
export const logEntries = (): any[] => [
  { id: 'log_01', timestamp: new Date(Date.now() - 1000 * 30).toISOString(), level: 'INFO', category: 'nginx', message: 'GET / HTTP/1.1 200' },
  { id: 'log_02', timestamp: new Date(Date.now() - 1000 * 60).toISOString(), level: 'INFO', category: 'nginx', message: 'GET /assets/app.js HTTP/1.1 200' },
  { id: 'log_03', timestamp: new Date(Date.now() - 1000 * 120).toISOString(), level: 'WARNING', category: 'php', message: 'PHP Warning: Undefined variable $data in /www/example.com/index.php on line 42' },
  { id: 'log_04', timestamp: new Date(Date.now() - 1000 * 300).toISOString(), level: 'ERROR', category: 'mysql', message: 'MySQL Error: Too many connections' },
  { id: 'log_05', timestamp: new Date(Date.now() - 1000 * 600).toISOString(), level: 'INFO', category: 'system', message: 'Service nginx restarted successfully' },
  { id: 'log_06', timestamp: new Date(Date.now() - 1000 * 1800).toISOString(), level: 'DEBUG', category: 'panel', message: 'Cache cleared for domain example.com' },
  { id: 'log_07', timestamp: new Date(Date.now() - 1000 * 3600).toISOString(), level: 'WARNING', category: 'security', message: 'Multiple failed login attempts detected from IP 203.0.113.42' },
]

/** SSH config */
export const sshConfig = (): any => ({
  port: 22,
  rootLogin: false,
  passwordAuth: true,
  publicKeyAuth: true,
  sessions: 3,
})

/** Fail2Ban mock */
export const fail2banStatus = (): any => ({
  enabled: true,
  jails: [
    { id: 'jail_01', name: 'sshd', enabled: true, banned: 2, maxRetry: 5, findTime: 600, banTime: 3600 },
    { id: 'jail_02', name: 'nginx-http-auth', enabled: true, banned: 0, maxRetry: 3, findTime: 300, banTime: 7200 },
    { id: 'jail_03', name: 'fail2ban-panel', enabled: false, banned: 0, maxRetry: 5, findTime: 600, banTime: 86400 },
  ],
  bannedIPs: 2,
})

/** Security checks */
export const securityChecks = (): any[] => [
  { id: 'chk_01', name: 'Firewall Status', status: 'passed', description: 'Firewall is active and running' },
  { id: 'chk_02', name: 'SSH Root Login', status: 'passed', description: 'Root login disabled via SSH' },
  { id: 'chk_03', name: 'Password Authentication', status: 'warning', description: 'Password authentication enabled (recommend using key-based auth)' },
  { id: 'chk_04', name: 'Fail2Ban Protection', status: 'passed', description: 'Fail2Ban is protecting against brute force attacks' },
  { id: 'chk_05', name: 'Panel HTTPS', status: 'critical', description: 'Panel is not served over HTTPS' },
  { id: 'chk_06', name: 'Automatic Updates', status: 'warning', description: 'System updates are not configured automatically' },
]
