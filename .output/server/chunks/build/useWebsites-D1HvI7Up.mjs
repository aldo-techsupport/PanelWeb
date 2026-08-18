import { h as hoursAgo, d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { ref, computed } from 'vue';

//#region app/mocks/websites.ts
var websites = [
	{
		id: "site-1",
		domain: "example.com",
		subdomains: ["www.example.com"],
		aliases: [],
		rootPath: "/www/wwwroot/example.com",
		status: "running",
		webServer: "nginx",
		phpVersion: "8.3",
		ssl: "active",
		sslDomains: ["example.com", "www.example.com"],
		sslExpireAt: new Date(Date.now() + 7776e6).toISOString(),
		databaseId: "db-1",
		ftpAccount: "ftp_example_com",
		createdAt: daysAgo(214),
		updatedAt: hoursAgo(2),
		lastBackupAt: hoursAgo(24),
		monthlyTraffic: 58.2 * 1024 ** 3,
		diskUsage: 1.2 * 1024 ** 3,
		category: "default",
		ip: "103.28.54.17"
	},
	{
		id: "site-2",
		domain: "test.com",
		subdomains: [],
		aliases: ["www.test.com"],
		rootPath: "/www/wwwroot/test.com",
		status: "running",
		webServer: "nginx",
		phpVersion: "8.2",
		ssl: "expiring",
		sslDomains: ["test.com"],
		sslExpireAt: new Date(Date.now() + 1296e6).toISOString(),
		databaseId: "db-2",
		ftpAccount: null,
		createdAt: daysAgo(96),
		updatedAt: hoursAgo(12),
		lastBackupAt: hoursAgo(48),
		monthlyTraffic: 6.1 * 1024 ** 3,
		diskUsage: 348 * 1024 ** 2,
		category: "wordpress",
		ip: "103.28.54.17"
	},
	{
		id: "site-3",
		domain: "blog.acme.io",
		subdomains: [],
		aliases: [],
		rootPath: "/www/wwwroot/blog.acme.io",
		status: "running",
		webServer: "apache",
		phpVersion: "8.3",
		ssl: "active",
		sslDomains: ["blog.acme.io"],
		sslExpireAt: new Date(Date.now() + 10368e6).toISOString(),
		databaseId: "db-3",
		ftpAccount: "ftp_blog_acme_io",
		createdAt: daysAgo(410),
		updatedAt: hoursAgo(6),
		lastBackupAt: daysAgo(1),
		monthlyTraffic: 21.9 * 1024 ** 3,
		diskUsage: 2.7 * 1024 ** 3,
		category: "wordpress",
		ip: "103.28.54.17"
	},
	{
		id: "site-4",
		domain: "staging.acme.io",
		subdomains: [],
		aliases: [],
		rootPath: "/www/wwwroot/staging.acme.io",
		status: "stopped",
		webServer: "nginx",
		phpVersion: "8.1",
		ssl: "none",
		sslDomains: [],
		databaseId: null,
		ftpAccount: null,
		createdAt: daysAgo(33),
		updatedAt: hoursAgo(72),
		monthlyTraffic: .4 * 1024 ** 3,
		diskUsage: 128 * 1024 ** 2,
		category: "laravel",
		ip: "103.28.54.17"
	},
	{
		id: "site-5",
		domain: "api.myapp.dev",
		subdomains: [],
		aliases: [],
		rootPath: "/www/wwwroot/api.myapp.dev",
		status: "running",
		webServer: "nginx",
		phpVersion: "8.2",
		ssl: "active",
		sslDomains: ["api.myapp.dev"],
		sslExpireAt: new Date(Date.now() + 3888e6).toISOString(),
		databaseId: "db-4",
		ftpAccount: null,
		createdAt: daysAgo(60),
		updatedAt: hoursAgo(1),
		lastBackupAt: hoursAgo(12),
		monthlyTraffic: 3.2 * 1024 ** 3,
		diskUsage: 890 * 1024 ** 2,
		category: "api",
		ip: "103.28.54.17"
	},
	{
		id: "site-6",
		domain: "static.company.com",
		subdomains: [],
		aliases: [],
		rootPath: "/www/wwwroot/static.company.com",
		status: "running",
		webServer: "nginx",
		phpVersion: null,
		ssl: "active",
		sslDomains: ["static.company.com"],
		sslExpireAt: new Date(Date.now() + 1728e7).toISOString(),
		databaseId: null,
		ftpAccount: null,
		createdAt: daysAgo(120),
		updatedAt: daysAgo(2),
		lastBackupAt: daysAgo(7),
		monthlyTraffic: 142.8 * 1024 ** 3,
		diskUsage: 2.1 * 1024 ** 3,
		category: "static",
		ip: "103.28.54.17"
	}
];
//#endregion
//#region app/services/websites.ts
var state = { websites: clone(websites) };
/**
* Websites service.
* Flask mapping later: GET/POST /api/websites, GET/PATCH/DELETE /api/websites/:id
*/
var websitesService = {
	list() {
		return mockResult(() => clone(state.websites));
	},
	get(id) {
		return mockResult(() => {
			const site = state.websites.find((w) => w.id === id);
			if (!site) throw new Error("Website not found");
			return clone(site);
		});
	},
	create(input) {
		return mockMutation(() => {
			input.database.create && (input.database.name || input.domains[0].replace(/\./g, "_"));
			const site = {
				id: `site-${Math.random().toString(36).slice(2, 8)}`,
				domain: input.domains[0],
				subdomains: [],
				aliases: [],
				rootPath: input.rootPath,
				status: "running",
				webServer: input.webServer,
				phpVersion: input.phpVersion,
				ssl: input.ssl.enabled ? "active" : "none",
				sslDomains: input.ssl.enabled ? input.domains : [],
				sslExpireAt: input.ssl.enabled ? new Date(Date.now() + 7776e6).toISOString() : void 0,
				databaseId: input.database.create ? `db-${Date.now()}` : void 0,
				ftpAccount: input.ftp.create ? `ftp_${input.domains[0].replace(/\./g, "_")}` : null,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				lastBackupAt: void 0,
				monthlyTraffic: 0,
				diskUsage: 42 * 1024 ** 2,
				category: input.category,
				ip: "103.28.54.17"
			};
			state.websites.unshift(site);
			return clone(site);
		}, 1400);
	},
	update(id, patch) {
		return mockMutation(() => {
			const site = state.websites.find((w) => w.id === id);
			if (!site) throw new Error("Website not found");
			Object.assign(site, patch);
			return clone(site);
		}, 600);
	},
	remove(id) {
		return mockMutation(() => {
			state.websites = state.websites.filter((w) => w.id !== id);
		}, 900);
	},
	setStatus(id, status) {
		return mockMutation(() => {
			const site = state.websites.find((w) => w.id === id);
			if (!site) throw new Error("Website not found");
			site.status = status;
			return clone(site);
		}, 800);
	},
	restart(id) {
		return mockMutation(() => null, 1200);
	}
};
//#endregion
//#region app/composables/useWebsites.ts
function useWebsites() {
	const websites = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const searchQuery = ref("");
	const filteredWebsites = computed(() => {
		if (!searchQuery.value) return websites.value;
		const q = searchQuery.value.toLowerCase();
		return websites.value.filter((w) => w.domain.toLowerCase().includes(q) || w.rootPath.toLowerCase().includes(q));
	});
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			websites.value = await websitesService.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load websites";
		} finally {
			loading.value = false;
		}
	}
	async function create(input) {
		try {
			await websitesService.create(input);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to create website";
			return false;
		}
	}
	async function remove(id) {
		try {
			await websitesService.remove(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to delete website";
			return false;
		}
	}
	async function restart(id) {
		try {
			await websitesService.restart(id);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to restart website";
			return false;
		}
	}
	return {
		websites,
		filteredWebsites,
		loading,
		error,
		searchQuery,
		reload: load,
		create,
		remove,
		restart
	};
}

export { useWebsites as u, websitesService as w };
//# sourceMappingURL=useWebsites-D1HvI7Up.mjs.map
