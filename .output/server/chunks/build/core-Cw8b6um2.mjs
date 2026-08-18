import { d as daysAgo, h as hoursAgo } from './helpers-DOEFHo2z.mjs';

//#region app/mocks/core.ts
/** Mock data helpers */
/** System uptime in seconds */
var UPTIME_SECONDS = 432e3;
/** Processes mock data */
var processes = () => [
	{
		pid: 1,
		name: "systemd",
		user: "root",
		cpu: .1,
		memory: 12 * 1024 ** 2,
		status: "running",
		uptime: UPTIME_SECONDS,
		command: "/sbin/init"
	},
	{
		pid: 123,
		name: "nginx",
		user: "www-data",
		cpu: .3,
		memory: 24 * 1024 ** 2,
		status: "running",
		uptime: 431400,
		command: "nginx: master process /usr/sbin/nginx"
	},
	{
		pid: 124,
		name: "nginx",
		user: "www-data",
		cpu: 0,
		memory: 8 * 1024 ** 2,
		status: "running",
		uptime: 431400,
		command: "nginx: worker process"
	},
	{
		pid: 456,
		name: "php-fpm",
		user: "www-data",
		cpu: .5,
		memory: 120 * 1024 ** 2,
		status: "running",
		uptime: 431300,
		command: "/usr/sbin/php-fpm8.3"
	},
	{
		pid: 789,
		name: "mysqld",
		user: "mysql",
		cpu: 2.1,
		memory: 512 * 1024 ** 2,
		status: "running",
		uptime: 431e3,
		command: "/usr/sbin/mysqld"
	},
	{
		pid: 1024,
		name: "redis-server",
		user: "redis",
		cpu: .8,
		memory: 180 * 1024 ** 2,
		status: "running",
		uptime: 430800,
		command: "redis-server *:6379"
	},
	{
		pid: 2048,
		name: "node",
		user: "app",
		cpu: 1.2,
		memory: 320 * 1024 ** 2,
		status: "running",
		uptime: 428400,
		command: "node /var/www/myapp/server.js"
	},
	{
		pid: 4096,
		name: "python",
		user: "app",
		cpu: .4,
		memory: 80 * 1024 ** 2,
		status: "running",
		uptime: 427e3,
		command: "python3 manage.py runserver 0.0.0.0:8000"
	},
	{
		pid: 8192,
		name: "cron",
		user: "root",
		cpu: 0,
		memory: 4 * 1024 ** 2,
		status: "sleeping",
		uptime: 382e3,
		command: "/usr/sbin/cron -f"
	},
	{
		pid: 16384,
		name: "sshd",
		user: "root",
		cpu: .1,
		memory: 6 * 1024 ** 2,
		status: "running",
		uptime: 382e3,
		command: "/usr/sbin/sshd -D"
	}
];
/** Domains mock data */
var domains = () => [
	{
		id: "dom_01",
		type: "domain",
		name: "example.com",
		ssl: "active",
		createdAt: daysAgo(180)
	},
	{
		id: "dom_02",
		type: "domain",
		name: "myshop.local",
		ssl: "expiring",
		createdAt: daysAgo(45)
	},
	{
		id: "dom_03",
		type: "subdomain",
		name: "blog.example.com",
		ssl: "active",
		createdAt: daysAgo(90)
	},
	{
		id: "dom_04",
		type: "subdomain",
		name: "api.myshop.local",
		ssl: "none",
		createdAt: daysAgo(30)
	},
	{
		id: "dom_05",
		type: "alias",
		name: "www.oldsite.com",
		aliasOf: "example.com",
		ssl: "active",
		createdAt: daysAgo(200)
	},
	{
		id: "dom_06",
		type: "domain",
		name: "newproject.dev",
		ssl: "none",
		createdAt: hoursAgo(12)
	}
];
/** Databases mock data */
var databases = () => [
	{
		id: "db_01",
		name: "wordpress_db",
		engine: "mysql",
		user: "wp_user",
		host: "localhost",
		port: 3306,
		size: 150 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(120)
	},
	{
		id: "db_02",
		name: "laravel_app",
		engine: "mysql",
		user: "laravel_usr",
		host: "localhost",
		port: 3306,
		size: 85 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(60)
	},
	{
		id: "db_03",
		name: "mariadb_db",
		engine: "mariadb",
		user: "mariadb_user",
		host: "localhost",
		port: 3306,
		size: 220 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(200)
	},
	{
		id: "db_04",
		name: "postgres_main",
		engine: "postgresql",
		user: "pg_admin",
		host: "localhost",
		port: 5432,
		size: 340 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(90)
	},
	{
		id: "db_05",
		name: "cache_redis",
		engine: "redis",
		user: "",
		host: "localhost",
		port: 6379,
		size: 45 * 1024 ** 2,
		status: "online",
		createdAt: daysAgo(150)
	},
	{
		id: "db_06",
		name: "mongo_analytics",
		engine: "mongodb",
		user: "mongo_user",
		host: "localhost",
		port: 27017,
		size: 1200 * 1024 ** 2,
		status: "offline",
		createdAt: daysAgo(30)
	}
];
/** Tasks mock data */
var tasks = () => [
	{
		id: "task_01",
		name: "WordPress Backup",
		type: "backup",
		progress: 100,
		startedAt: hoursAgo(30),
		completedAt: hoursAgo(28),
		status: "completed",
		logs: [
			"Preparing backup...",
			"Creating database dump...",
			"Compressing files...",
			"Uploading to storage...",
			"Backup complete!"
		],
		error: void 0
	},
	{
		id: "task_02",
		name: "Install PHP 8.4",
		type: "install",
		progress: 65,
		startedAt: hoursAgo(2),
		completedAt: void 0,
		status: "running",
		logs: [
			"Downloading PHP 8.4 package...",
			"Extracting archive...",
			"Compiling modules...",
			"Configuring PHP-FPM..."
		],
		error: void 0
	},
	{
		id: "task_03",
		name: "Clear Nginx Cache",
		type: "maintenance",
		progress: 100,
		startedAt: hoursAgo(1),
		completedAt: hoursAgo(.9),
		status: "completed",
		logs: [
			"Stopping cache...",
			"Deleting cache files...",
			"Starting cache..."
		],
		error: void 0
	},
	{
		id: "task_04",
		name: "Update Packages",
		type: "update",
		progress: 0,
		startedAt: (/* @__PURE__ */ new Date()).toISOString(),
		completedAt: void 0,
		status: "queued",
		logs: [],
		error: void 0
	}
];
/** Log entries mock */
var logEntries = () => [
	{
		id: "log_01",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 3e4)).toISOString(),
		level: "INFO",
		category: "nginx",
		message: "GET / HTTP/1.1 200"
	},
	{
		id: "log_02",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 6e4)).toISOString(),
		level: "INFO",
		category: "nginx",
		message: "GET /assets/app.js HTTP/1.1 200"
	},
	{
		id: "log_03",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 12e4)).toISOString(),
		level: "WARNING",
		category: "php",
		message: "PHP Warning: Undefined variable $data in /www/example.com/index.php on line 42"
	},
	{
		id: "log_04",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 3e5)).toISOString(),
		level: "ERROR",
		category: "mysql",
		message: "MySQL Error: Too many connections"
	},
	{
		id: "log_05",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 6e5)).toISOString(),
		level: "INFO",
		category: "system",
		message: "Service nginx restarted successfully"
	},
	{
		id: "log_06",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 18e5)).toISOString(),
		level: "DEBUG",
		category: "panel",
		message: "Cache cleared for domain example.com"
	},
	{
		id: "log_07",
		timestamp: (/* @__PURE__ */ new Date(Date.now() - 36e5)).toISOString(),
		level: "WARNING",
		category: "security",
		message: "Multiple failed login attempts detected from IP 203.0.113.42"
	}
];
/** SSH config */
var sshConfig = () => ({
	port: 22,
	rootLogin: false,
	passwordAuth: true,
	publicKeyAuth: true,
	sessions: 3
});
/** Fail2Ban mock */
var fail2banStatus = () => ({
	enabled: true,
	jails: [
		{
			id: "jail_01",
			name: "sshd",
			enabled: true,
			banned: 2,
			maxRetry: 5,
			findTime: 600,
			banTime: 3600
		},
		{
			id: "jail_02",
			name: "nginx-http-auth",
			enabled: true,
			banned: 0,
			maxRetry: 3,
			findTime: 300,
			banTime: 7200
		},
		{
			id: "jail_03",
			name: "fail2ban-panel",
			enabled: false,
			banned: 0,
			maxRetry: 5,
			findTime: 600,
			banTime: 86400
		}
	],
	bannedIPs: 2
});

export { databases as a, domains as d, fail2banStatus as f, logEntries as l, processes as p, sshConfig as s, tasks as t };
//# sourceMappingURL=core-Cw8b6um2.mjs.map
