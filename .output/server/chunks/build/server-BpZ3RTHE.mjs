import { m as minutesAgo, h as hoursAgo, d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { a as mockResult } from './api-0DQVgFcn.mjs';

//#region app/mocks/server.ts
var serverInfo = {
	hostname: "mypanel-srv-01",
	os: "Ubuntu 24.04.2 LTS",
	distribution: "Ubuntu",
	version: "24.04.2 LTS (Noble Numbat)",
	kernel: "6.8.0-51-generic",
	arch: "x86_64",
	ip: "103.28.54.17",
	ipv6: "2001:db8:85a3::8a2e:370:7334",
	gateway: "103.28.54.1",
	dns: ["1.1.1.1", "8.8.8.8"],
	panelVersion: "0.9.2",
	pythonVersion: "3.12.4",
	timezone: "Asia/Jakarta (UTC+07:00)",
	bootTime: (/* @__PURE__ */ new Date(Date.now() - 105312e4)).toISOString()
};
var filesystems = [
	{
		filesystem: "/dev/vda1",
		mount: "/",
		type: "ext4",
		total: 100 * 1024 ** 3,
		used: 42 * 1024 ** 3,
		available: 58 * 1024 ** 3,
		percent: 42
	},
	{
		filesystem: "/dev/vdb1",
		mount: "/www",
		type: "ext4",
		total: 200 * 1024 ** 3,
		used: 118 * 1024 ** 3,
		available: 82 * 1024 ** 3,
		percent: 59
	},
	{
		filesystem: "tmpfs",
		mount: "/run",
		type: "tmpfs",
		total: 800 * 1024 ** 2,
		used: 12 * 1024 ** 2,
		available: 788 * 1024 ** 2,
		percent: 2
	}
];
var networkInterfaces = [
	{
		name: "eth0",
		ip: "103.28.54.17",
		mac: "52:54:00:1a:2b:3c",
		rxBytes: 182.4 * 1024 ** 3,
		txBytes: 96.7 * 1024 ** 3,
		state: "up"
	},
	{
		name: "lo",
		ip: "127.0.0.1",
		mac: "00:00:00:00:00:00",
		rxBytes: 4.1 * 1024 ** 3,
		txBytes: 4.1 * 1024 ** 3,
		state: "up"
	},
	{
		name: "docker0",
		ip: "172.17.0.1",
		mac: "02:42:ac:11:00:01",
		rxBytes: 312 * 1024 ** 2,
		txBytes: 280 * 1024 ** 2,
		state: "up"
	}
];
var serverStats = {
	cpu: {
		usage: 24,
		cores: 4,
		model: "Intel(R) Xeon(R) Platinum 8375C @ 2.90GHz",
		loadAverage: [
			.52,
			.68,
			.74
		]
	},
	memory: {
		used: 3.2 * 1024 ** 3,
		total: 8 * 1024 ** 3
	},
	swap: {
		used: .2 * 1024 ** 3,
		total: 2 * 1024 ** 3
	},
	disk: {
		used: 42 * 1024 ** 3,
		total: 100 * 1024 ** 3,
		mount: "/"
	},
	network: {
		rxBytes: 182.4 * 1024 ** 3,
		txBytes: 96.7 * 1024 ** 3,
		rxRate: 1.24 * 1024 ** 2,
		txRate: .46 * 1024 ** 2
	},
	uptime: 1053120
};
var RANGE_CONFIG = {
	"1h": {
		points: 60,
		stepMs: 6e4
	},
	"6h": {
		points: 72,
		stepMs: 3e5
	},
	"24h": {
		points: 96,
		stepMs: 9e5
	},
	"7d": {
		points: 84,
		stepMs: 72e5
	}
};
var BASELINES = {
	cpu: {
		base: 26,
		amplitude: 16,
		noise: 7,
		min: 2,
		max: 96
	},
	memory: {
		base: 41,
		amplitude: 8,
		noise: 3,
		min: 20,
		max: 88
	},
	disk: {
		base: 42,
		amplitude: 1.2,
		noise: .2,
		min: 38,
		max: 46
	},
	"network-in": {
		base: 1.4,
		amplitude: 1.1,
		noise: .9,
		min: .02,
		max: 12
	},
	"network-out": {
		base: .5,
		amplitude: .45,
		noise: .35,
		min: .01,
		max: 6
	}
};
/**
* Deterministic pseudo-random generator so the chart shape is stable
* between SSR and client hydration.
*/
function seeded(seed) {
	let s = seed % 2147483647;
	if (s <= 0) s += 2147483646;
	return () => {
		s = s * 16807 % 2147483647;
		return (s - 1) / 2147483646;
	};
}
function hashCode(value) {
	let hash = 0;
	for (let i = 0; i < value.length; i++) hash = hash * 31 + value.charCodeAt(i) | 0;
	return Math.abs(hash) + 7;
}
function metricSeries(kind, range) {
	const { points, stepMs } = RANGE_CONFIG[range];
	const cfg = BASELINES[kind];
	const rand = seeded(hashCode(`${kind}:${range}`));
	const now = Date.now();
	const data = [];
	let drift = 0;
	for (let i = points - 1; i >= 0; i--) {
		const time = now - i * stepMs;
		const wave = Math.sin((points - i) / (points / 9)) * cfg.amplitude;
		const daily = Math.cos((points - i) / (points / 2.5)) * (cfg.amplitude / 3);
		drift += (rand() - .5) * cfg.noise;
		drift *= .92;
		let value = cfg.base + wave + daily + drift + (rand() - .5) * cfg.noise;
		value = Math.min(cfg.max, Math.max(cfg.min, value));
		data.push({
			time,
			value: Math.round(value * 100) / 100
		});
	}
	return {
		label: {
			cpu: "CPU usage",
			memory: "Memory usage",
			disk: "Disk usage",
			"network-in": "Inbound",
			"network-out": "Outbound"
		}[kind],
		unit: {
			cpu: "%",
			memory: "%",
			disk: "%",
			"network-in": "MB/s",
			"network-out": "MB/s"
		}[kind],
		points: data
	};
}
//#endregion
//#region app/mocks/activity.ts
var activity = [
	{
		id: "act-1",
		type: "service",
		message: "Nginx restarted",
		level: "success",
		time: minutesAgo(14)
	},
	{
		id: "act-2",
		type: "backup",
		message: "Backup completed — example.com (1.4 GB)",
		level: "success",
		time: hoursAgo(6)
	},
	{
		id: "act-3",
		type: "ssl",
		message: "SSL certificate renewed for example.com",
		level: "success",
		time: hoursAgo(11)
	},
	{
		id: "act-4",
		type: "database",
		message: "Database created — analytics (PostgreSQL)",
		level: "info",
		time: hoursAgo(26)
	},
	{
		id: "act-5",
		type: "security",
		message: "Fail2ban banned 203.0.113.42 after 6 failed SSH attempts",
		level: "warning",
		time: hoursAgo(29)
	},
	{
		id: "act-6",
		type: "service",
		message: "PHP 8.3 installed",
		level: "success",
		time: daysAgo(2)
	},
	{
		id: "act-7",
		type: "website",
		message: "Website created — staging.acme.io",
		level: "info",
		time: daysAgo(33)
	},
	{
		id: "act-8",
		type: "system",
		message: "Kernel updated to 6.8.0-51-generic",
		level: "info",
		time: daysAgo(3)
	}
];
//#endregion
//#region app/services/server.ts
/**
* Server statistics & metrics service.
* Flask mapping later: GET /api/server, GET /api/server/metrics?kind=&range=
*/
var serverService = {
	getInfo() {
		return mockResult(() => ({ ...serverInfo }));
	},
	getStats() {
		return mockResult(() => ({
			...serverStats,
			cpu: {
				...serverStats.cpu,
				usage: Math.min(96, Math.max(4, serverStats.cpu.usage + Math.round((Math.random() - .5) * 10)))
			}
		}));
	},
	getMetrics(kind, range) {
		return mockResult(() => metricSeries(kind, range), 180);
	},
	getActivity() {
		return mockResult(() => [...activity]);
	},
	getFilesystems() {
		return mockResult(() => filesystems.map((fs) => ({ ...fs })));
	},
	getNetworkInterfaces() {
		return mockResult(() => networkInterfaces.map((ni) => ({ ...ni })));
	}
};

export { serverService as s };
//# sourceMappingURL=server-BpZ3RTHE.mjs.map
