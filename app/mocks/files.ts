import type { FileEntry } from '~/types'
import { daysAgo, hoursAgo, minutesAgo } from './helpers'

let counter = 0
function id(): string {
  counter += 1
  return `fs-${counter}`
}

function dir(name: string, children: FileEntry[], modified: string, permissions = 'drwxr-xr-x', owner = 'root'): FileEntry {
  return { id: id(), name, type: 'directory', size: 0, modified, permissions, owner, children }
}

function file(name: string, size: number, modified: string, permissions = '-rw-r--r--', owner = 'www'): FileEntry {
  return { id: id(), name, type: 'file', size, modified, permissions, owner }
}

/**
 * Mock filesystem. The root entry represents `/`; panel-managed content
 * lives under /www as specified.
 */
export const filesystem: FileEntry = dir(
  '/',
  [
    dir('www', [
      dir('wwwroot', [
        dir('example.com', [
          file('index.php', 412, hoursAgo(3)),
          file('wp-config.php', 3189, daysAgo(21)),
          file('.htaccess', 418, daysAgo(90)),
          dir('wp-content', [
            dir('uploads', [
              file('hero-banner.jpg', 812 * 1024, daysAgo(12)),
              file('team-photo.png', 2.4 * 1024 ** 2, daysAgo(12)),
            ], hoursAgo(20)),
            dir('plugins', [file('index.php', 28, daysAgo(200))], daysAgo(200)),
            dir('themes', [file('index.php', 28, daysAgo(200))], daysAgo(200)),
          ], daysAgo(12)),
          dir('wp-admin', [file('index.php', 364, daysAgo(200))], daysAgo(200)),
        ], hoursAgo(3)),
        dir('test.com', [
          file('index.html', 1024, daysAgo(8)),
          file('robots.txt', 118, daysAgo(60)),
          dir('assets', [
            file('app.js', 214 * 1024, daysAgo(8)),
            file('styles.css', 48 * 1024, daysAgo(8)),
          ], daysAgo(8)),
        ], daysAgo(8)),
      ], hoursAgo(3)),
      dir('server', [
        dir('nginx', [
          file('nginx.conf', 2847, daysAgo(4)),
          dir('conf.d', [file('example.com.conf', 1204, daysAgo(4)), file('test.com.conf', 986, daysAgo(9))], daysAgo(4)),
        ], daysAgo(4)),
        dir('php', [file('php.ini', 71 * 1024, daysAgo(30))], daysAgo(30)),
      ], daysAgo(4)),
      dir('backup', [
        file('example_com-2024.sql.gz', 402 * 1024 ** 2, hoursAgo(6)),
        file('full-snapshot-2024.tar.gz', 38.6 * 1024 ** 3, daysAgo(2)),
      ], hoursAgo(6)),
      dir('logs', [
        file('nginx-access.log', 214 * 1024 ** 2, minutesAgo(2)),
        file('nginx-error.log', 8 * 1024 ** 2, minutesAgo(31)),
        file('syslog', 54 * 1024 ** 2, minutesAgo(1)),
      ], minutesAgo(1)),
    ], hoursAgo(1)),
    dir('etc', [
      file('hostname', 14, daysAgo(400)),
      file('hosts', 221, daysAgo(41)),
      dir('ssl', [file('example.com.pem', 3402, hoursAgo(11)), file('example.com.key', 1704, hoursAgo(11))], hoursAgo(11)),
    ], daysAgo(41)),
    dir('home', [dir('deploy', [file('.bashrc', 3771, daysAgo(500))], daysAgo(500), 'drwxr-x---', 'deploy')], daysAgo(500)),
    file('README.txt', 812, daysAgo(400), '-rw-r--r--', 'root'),
  ],
  minutesAgo(1),
  'drwxr-xr-x',
  'root',
)
