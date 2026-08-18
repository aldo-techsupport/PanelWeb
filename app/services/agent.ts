import type { AgentStep } from '~/types'

/**
 * Mock AI agent engine.
 * Later this will call the Flask backend, which in turn calls the configured
 * LLM provider. API keys live server-side only — never in this frontend.
 */

export interface AgentReply {
  content: string
  plan?: {
    title: string
    steps: Pick<AgentStep, 'title' | 'command' | 'output'>[]
  }
}

function step(id: string, title: string, command: string, output: string[]): Pick<AgentStep, 'title' | 'command' | 'output'> {
  return { title, command, output }
}

const LARAVEL_PLAN = {
  title: 'Install Laravel dengan PHP 8.3',
  steps: [
    step('s1', 'Verify PHP 8.3 is installed', 'php8.3 -v', [
      'PHP 8.3.14 (fpm-fcgi) (built: Dec 20 2025 14:11:22)',
      'Zend Engine v4.3.14',
    ]),
    step('s2', 'Install Composer', 'curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer', [
      'Composer (version 2.8.4) successfully installed to: /usr/local/bin/composer',
    ]),
    step('s3', 'Create Laravel project', 'composer create-project laravel/laravel /www/wwwroot/app', [
      'Creating a "laravel/laravel" project...',
      'Installing laravel/laravel (v11.6.1)',
      '> Application ready! Build something amazing.',
    ]),
    step('s4', 'Create MySQL database', 'mysql -e "CREATE DATABASE app CHARACTER SET utf8mb4"', [
      'Query OK, 1 row affected (0.01 sec)',
    ]),
    step('s5', 'Configure Nginx virtual host', 'systemctl reload nginx', [
      'server_name app.example.com; root /www/wwwroot/app/public;',
      'nginx: configuration test successful — reloaded',
    ]),
    step('s6', 'Register website in MyPanel', 'mypanel site create --domain app.example.com --php 8.3', [
      'Website app.example.com created and linked to PHP 8.3-FPM',
    ]),
  ],
}

const WORDPRESS_PLAN = {
  title: 'Deploy WordPress site',
  steps: [
    step('s1', 'Download WordPress core', 'wp core download --path=/www/wwwroot/blog --locale=en_US', [
      'Downloading WordPress 6.7.1 (en_US)...',
      'Success: WordPress downloaded.',
    ]),
    step('s2', 'Create database and user', 'wp db create', [
      'Query OK, 1 row affected',
      "Success: Database 'blog_wp' created.",
    ]),
    step('s3', 'Generate wp-config.php', 'wp config create', [
      'Success: Generated wp-config.php.',
    ]),
    step('s4', 'Run installer', 'wp core install --url=blog.example.com', [
      'Success: WordPress installed successfully.',
    ]),
    step('s5', 'Enable SSL and reload Nginx', 'certbot --nginx -d blog.example.com && systemctl reload nginx', [
      'Successfully received certificate.',
      'nginx reloaded.',
    ]),
  ],
}

const SSL_PLAN = {
  title: 'Issue & install SSL certificate',
  steps: [
    step('s1', 'Validate domain DNS', 'dig +short example.com A', [
      '103.28.54.17',
      'DNS points to this server — OK',
    ]),
    step('s2', 'Request certificate from Let\'s Encrypt', 'certbot certonly --nginx -d example.com', [
      'Challenge passed (http-01).',
      'Certificate issued, valid 90 days.',
    ]),
    step('s3', 'Install certificate into Nginx vhost', 'systemctl reload nginx', [
      'ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem',
      'nginx reloaded.',
    ]),
    step('s4', 'Schedule auto-renewal', 'certbot renew --dry-run', [
      'The dry run was successful.',
    ]),
  ],
}

const BACKUP_PLAN = {
  title: 'Create full server backup',
  steps: [
    step('s1', 'Snapshot databases', 'mysqldump --all-databases | gzip > /www/backup/all-db.sql.gz', [
      'Dumped 6 databases (4.1 GB → 610 MB compressed)',
    ]),
    step('s2', 'Archive website files', 'tar -czf /www/backup/wwwroot.tar.gz /www/wwwroot', [
      'Archived 4 sites (6.2 GB → 2.9 GB)',
    ]),
    step('s3', 'Verify archive integrity', 'gzip -t /www/backup/wwwroot.tar.gz', [
      'Integrity check passed.',
    ]),
  ],
}

const DIAGNOSTIC_REPLIES = [
  `I checked the live metrics. CPU is currently around 24% across 4 cores and memory usage is 40% (3.2 GB / 8 GB), so the server is healthy.\n\nThe top consumers are:\n• mysqld — 612 MB RAM\n• docker — 214 MB RAM\n• php8.3-fpm — 132 MB RAM\n\nNo action is required right now. Want me to set up an alert for when CPU stays above 80% for 5 minutes?`,
  `I inspected the recent logs and found nothing critical. There were 3 slow queries in the MySQL slow log (> 2s) coming from the acme_blog database.\n\nSuggestions:\n1. Add indexes on wp_postmeta.meta_key\n2. Enable the query cache in Redis for hot endpoints\n\nShall I prepare a plan to apply these optimizations?`,
]

export function buildAgentReply(input: string): AgentReply {
  const text = input.toLowerCase()

  if (/(laravel|composer)/.test(text) && /(install|pasang|setup|deploy)/.test(text)) {
    return {
      content: 'Here is the plan I will execute. Nothing runs until you approve it.',
      plan: LARAVEL_PLAN,
    }
  }

  if (/(wordpress|wp)/.test(text) && /(install|pasang|setup|deploy|create)/.test(text)) {
    return {
      content: 'I can deploy WordPress for you. Review the plan below.',
      plan: WORDPRESS_PLAN,
    }
  }

  if (/(ssl|certificate|https|certbot)/.test(text)) {
    return {
      content: 'I will issue a Let\'s Encrypt certificate and install it. Here is the plan:',
      plan: SSL_PLAN,
    }
  }

  if (/(backup|snapshot|restore point)/.test(text)) {
    return {
      content: 'Here is how I would create a full backup of this server:',
      plan: BACKUP_PLAN,
    }
  }

  if (/(cpu|slow|high load|memory|ram|performance|lag)/.test(text)) {
    return { content: DIAGNOSTIC_REPLIES[Math.floor(Math.random() * DIAGNOSTIC_REPLIES.length)] }
  }

  if (/(help|what can|bisa apa|kemampuan)/.test(text)) {
    return {
      content: 'I am the MyPanel server agent. I can help you with:\n\n• Installing and configuring software (try "Install Laravel dengan PHP 8.3")\n• Deploying websites and WordPress\n• Issuing SSL certificates\n• Creating backups\n• Diagnosing performance problems\n\nEvery action is shown as a plan first — nothing runs without your approval.',
    }
  }

  return {
    content: 'I understand your request. Based on the current server state (Ubuntu 24.04, Nginx 1.27, PHP 8.3, 4 websites online), I can help you implement that.\n\nCould you confirm the target domain or service name? If you prefer, ask me to prepare a step-by-step plan — for example: "Install WordPress for blog.example.com".',
  }
}
