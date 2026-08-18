import type { NginxStatus } from '~/types'

export const nginxStatus: NginxStatus = {
  version: '1.27.4',
  status: 'running',
  workers: 4,
  connections: { active: 291, reading: 4, writing: 38, waiting: 249 },
  requestsPerSecond: 142,
  totalRequests: 48_211_730,
  modules: [
    { name: 'http_ssl_module', enabled: true },
    { name: 'http_v2_module', enabled: true },
    { name: 'http_v3_module', enabled: false },
    { name: 'http_realip_module', enabled: true },
    { name: 'http_gzip_module', enabled: true },
    { name: 'http_stub_status_module', enabled: true },
    { name: 'http_image_filter_module', enabled: false },
    { name: 'stream_module', enabled: true },
  ],
}

export const nginxMainConfig = `user  www www;
worker_processes  auto;

error_log  /www/server/nginx/logs/error.log warn;
pid        /var/run/nginx.pid;

events {
    worker_connections  1024;
    use epoll;
}

http {
    include       /www/server/nginx/conf/mime.types;
    default_type  application/octet-stream;

    sendfile           on;
    tcp_nopush         on;
    keepalive_timeout  65;

    gzip  on;
    gzip_types text/plain text/css application/json application/javascript;

    include /www/server/nginx/conf.d/*.conf;
}
`

export const nginxVirtualHosts = [
  {
    domain: 'example.com',
    listen: '443 ssl http2',
    root: '/www/wwwroot/example.com',
    config: `server {
    listen 80;
    listen 443 ssl http2;
    server_name example.com www.example.com;

    root /www/wwwroot/example.com;
    index index.php index.html;

    ssl_certificate     /etc/ssl/example.com.pem;
    ssl_certificate_key /etc/ssl/example.com.key;

    location ~ \\.php$ {
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        include fastcgi_params;
    }

    access_log /www/logs/example.com.access.log;
    error_log  /www/logs/example.com.error.log;
}`,
  },
  {
    domain: 'test.com',
    listen: '80',
    root: '/www/wwwroot/test.com',
    config: `server {
    listen 80;
    server_name test.com;

    root /www/wwwroot/test.com;
    index index.html;

    access_log /www/logs/test.com.access.log;
}`,
  },
]

export const nginxAccessLog = [
  '192.168.1.24 - - [12/Jan/2026:09:14:02 +0000] "GET / HTTP/2.0" 200 6124 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"',
  '192.168.1.24 - - [12/Jan/2026:09:14:03 +0000] "GET /assets/app.js HTTP/2.0" 200 219136 "https://example.com/" "Mozilla/5.0"',
  '203.0.113.7 - - [12/Jan/2026:09:14:22 +0000] "GET /wp-login.php HTTP/1.1" 404 162 "-" "curl/8.5.0"',
  '198.51.100.33 - - [12/Jan/2026:09:15:10 +0000] "GET /blog/hello-world HTTP/2.0" 200 14388 "-" "Googlebot/2.1"',
  '192.168.1.24 - - [12/Jan/2026:09:15:41 +0000] "POST /api/contact HTTP/2.0" 201 42 "https://example.com/contact" "Mozilla/5.0"',
]

export const nginxErrorLog = [
  '2026/01/12 08:02:11 [warn] 1042#1042: *8812 an upstream response is buffered',
  '2026/01/12 08:41:56 [error] 1042#1042: *9031 open() "/www/wwwroot/test.com/favicon.ico" failed (2: No such file or directory)',
  '2026/01/12 09:14:22 [error] 1042#1042: *9118 FastCGI sent in stderr: "Primary script unknown"',
]
