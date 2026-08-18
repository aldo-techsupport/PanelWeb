import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { g as defaultSuspensionPage, w as websiteExpirations, h as ftpAccounts, i as hostingUsers, j as hostingPlans, u as updateInfo, p as panelSettings } from './modules-zpi8hKhr.mjs';
import { ref, computed } from 'vue';

//#region app/services/ftp.ts
/**
* FTP Accounts service.
*
* API CONTRACT (future backend):
*   GET    /api/ftp                    -> list()
*   POST   /api/ftp                    -> create()
*   PUT    /api/ftp/:id                -> update()
*   DELETE /api/ftp/:id                -> remove()
*   POST   /api/ftp/:id/reset-password -> resetPassword()
*   PUT    /api/ftp/:id/status         -> setStatus()
*/
var state$3 = { accounts: clone(ftpAccounts) };
var ftpService = {
	list() {
		return mockResult(() => clone(state$3.accounts));
	},
	create(input) {
		return mockMutation(() => {
			const account = {
				id: `ftp-${Date.now()}`,
				username: input.username,
				rootPath: input.rootPath,
				quotaMB: input.quotaMB,
				usedMB: 0,
				status: "active",
				websiteId: input.websiteId,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state$3.accounts.unshift(account);
			return clone(account);
		}, 800);
	},
	update(id, patch) {
		return mockMutation(() => {
			const account = state$3.accounts.find((a) => a.id === id);
			if (!account) throw new Error("FTP account not found");
			Object.assign(account, patch);
			return clone(account);
		}, 500);
	},
	remove(id) {
		return mockMutation(() => {
			state$3.accounts = state$3.accounts.filter((a) => a.id !== id);
		}, 600);
	},
	resetPassword(id, newPassword) {
		return mockMutation(() => {
			if (!state$3.accounts.find((a) => a.id === id)) throw new Error("FTP account not found");
		}, 700);
	},
	setStatus(id, status) {
		return mockMutation(() => {
			const account = state$3.accounts.find((a) => a.id === id);
			if (!account) throw new Error("FTP account not found");
			account.status = status;
			return clone(account);
		}, 500);
	}
};
//#endregion
//#region app/services/plans.ts
/**
* Users & Hosting Plans service.
*
* API CONTRACT (future backend):
*   GET/POST        /api/plans
*   PUT/DELETE      /api/plans/:id
*   GET/POST        /api/users
*   PUT/DELETE      /api/users/:id
*   POST            /api/users/:id/suspend
*   POST            /api/users/:id/activate
*/
var state$2 = {
	plans: clone(hostingPlans),
	users: clone(hostingUsers)
};
var plansService = {
	listPlans() {
		return mockResult(() => clone(state$2.plans));
	},
	createPlan(plan) {
		return mockMutation(() => {
			const created = {
				...plan,
				id: `plan-${Date.now()}`
			};
			state$2.plans.push(created);
			return clone(created);
		}, 700);
	},
	updatePlan(id, patch) {
		return mockMutation(() => {
			const plan = state$2.plans.find((p) => p.id === id);
			if (!plan) throw new Error("Plan not found");
			Object.assign(plan, patch);
			return clone(plan);
		}, 600);
	},
	deletePlan(id) {
		return mockMutation(() => {
			if (state$2.users.some((u) => u.planId === id)) throw new Error("Plan is in use by one or more users");
			state$2.plans = state$2.plans.filter((p) => p.id !== id);
		}, 500);
	},
	listUsers() {
		return mockResult(() => clone(state$2.users));
	},
	createUser(user) {
		return mockMutation(() => {
			const created = {
				...user,
				id: `usr-${Date.now()}`,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state$2.users.unshift(created);
			return clone(created);
		}, 800);
	},
	updateUser(id, patch) {
		return mockMutation(() => {
			const user = state$2.users.find((u) => u.id === id);
			if (!user) throw new Error("User not found");
			Object.assign(user, patch);
			return clone(user);
		}, 600);
	},
	deleteUser(id) {
		return mockMutation(() => {
			state$2.users = state$2.users.filter((u) => u.id !== id);
		}, 600);
	},
	suspendUser(id) {
		return mockMutation(() => {
			const user = state$2.users.find((u) => u.id === id);
			if (!user) throw new Error("User not found");
			user.status = "suspended";
			return clone(user);
		}, 600);
	},
	activateUser(id) {
		return mockMutation(() => {
			const user = state$2.users.find((u) => u.id === id);
			if (!user) throw new Error("User not found");
			user.status = "active";
			return clone(user);
		}, 600);
	}
};
//#endregion
//#region app/services/panelSettings.ts
/**
* Panel Access Security service.
*
* API CONTRACT (future backend):
*   GET  /api/panel/settings           -> getSettings()
*   PUT  /api/panel/settings           -> updateSettings()
*   POST /api/panel/regenerate-path    -> regenerateAccessPath()
*   POST /api/panel/port/validate      -> validatePort()
*   PUT  /api/panel/port               -> changePort()
*
* IMPORTANT: The panel port and access path are NEVER hardcoded in the UI.
* Components always read them from panelSettings state obtained here.
* All changes are API operations executed by the server agent.
*/
var state$1 = {
	settings: clone(panelSettings),
	updates: clone(updateInfo)
};
var SECURE_PATH_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789";
function generateSecurePath(length = 8) {
	let path = "";
	for (let i = 0; i < length; i++) path += SECURE_PATH_CHARS[Math.floor(Math.random() * 36)];
	return `/${path}`;
}
var RESERVED_PORTS = [
	20,
	21,
	22,
	25,
	53,
	80,
	110,
	143,
	443,
	465,
	587,
	993,
	995,
	3306,
	5432,
	6379,
	27017
];
var panelSettingsService = {
	getSettings() {
		return mockResult(() => clone(state$1.settings));
	},
	updateSettings(patch) {
		return mockMutation(() => {
			Object.assign(state$1.settings, patch);
			return clone(state$1.settings);
		}, 800);
	},
	/** Validate a candidate panel port (range + known conflicts). */
	validatePort(port) {
		return mockResult(() => {
			if (!Number.isInteger(port) || port < 1024 || port > 65535) return {
				valid: false,
				reason: "Port must be between 1024 and 65535"
			};
			if (RESERVED_PORTS.includes(port)) return {
				valid: false,
				reason: `Port ${port} is reserved for a common service`
			};
			if (port === state$1.settings.panelPort) return {
				valid: false,
				reason: "This is the current panel port"
			};
			return { valid: true };
		}, 350);
	},
	/**
	* Change the panel port. In production the server agent will:
	* 1. Update the panel service configuration
	* 2. Open the new port in the firewall BEFORE closing the old one
	* 3. Restart the panel service
	* 4. Verify the panel answers on the new port
	* 5. Only then remove the old firewall rule
	*/
	changePort(newPort) {
		return mockMutation(() => {
			state$1.settings.panelPort = newPort;
			return clone(state$1.settings);
		}, 1800);
	},
	/** Generate a random secure port in the 10000-60000 range. */
	randomPort() {
		return mockResult(() => {
			let port = 0;
			do
				port = 1e4 + Math.floor(Math.random() * 5e4);
			while (RESERVED_PORTS.includes(port));
			return port;
		}, 150);
	},
	/** Regenerate the secure access path (e.g. /wlasf20 -> /x8k2m9qz). */
	regenerateAccessPath() {
		return mockMutation(() => {
			state$1.settings.accessPath = generateSecurePath();
			return clone(state$1.settings);
		}, 900);
	},
	/** Set a custom access path. Must start with '/', alphanumeric only. */
	setAccessPath(path) {
		return mockMutation(() => {
			const normalized = path.startsWith("/") ? path : `/${path}`;
			if (!/^\/[a-zA-Z0-9_-]{4,32}$/.test(normalized)) return {
				valid: false,
				reason: "Path must be 4-32 characters: letters, numbers, dash, underscore"
			};
			state$1.settings.accessPath = normalized;
			return {
				valid: true,
				settings: clone(state$1.settings)
			};
		}, 900);
	},
	/** Build the full panel URL from settings — never hardcode in components. */
	buildPanelUrl(serverIp) {
		const s = state$1.settings;
		return `https://${serverIp}:${s.panelPort}${s.accessPath}`;
	},
	getUpdateInfo() {
		return mockResult(() => clone(state$1.updates));
	},
	applyUpdate(target) {
		return mockMutation(() => {
			if (target === "panel") state$1.updates.currentPanelVersion = state$1.updates.latestPanelVersion;
			else state$1.updates.currentAgentVersion = state$1.updates.latestAgentVersion;
			state$1.updates.updateAvailable = false;
			return { taskId: `task-update-${Date.now()}` };
		}, 2e3);
	}
};
//#endregion
//#region app/services/expiration.ts
/**
* Website Expiration & Suspension service.
*
* API CONTRACT (future backend):
*   GET    /api/websites/:id/expiration     -> getExpiration()
*   PUT    /api/websites/:id/expiration     -> setExpiration()
*   POST   /api/websites/:id/extend         -> extend()
*   POST   /api/websites/:id/suspend        -> suspend()
*   POST   /api/websites/:id/reactivate     -> reactivate()
*   GET    /api/expirations                 -> listAll()
*   GET/PUT /api/suspension-page            -> suspension page config
*   POST   /api/suspension-page/preview     -> render preview
*
* Automatic suspension is enforced by the server agent via a scheduled
* timer (systemd timer / cron). The agent NEVER deletes website files
* or databases on expiration — it only swaps the web server config to
* serve the suspension page. Files and databases remain intact.
*/
var state = {
	expirations: clone(websiteExpirations),
	suspensionPage: clone(defaultSuspensionPage)
};
function computeStatus(exp) {
	if (exp.status === "suspended") return "suspended";
	if (!exp.expirationDate) return "active";
	const daysLeft = Math.ceil((new Date(exp.expirationDate).getTime() - Date.now()) / 864e5);
	if (daysLeft < 0) {
		const graceEnd = new Date(exp.expirationDate).getTime() + exp.gracePeriodDays * 864e5;
		return Date.now() <= graceEnd ? "grace-period" : "expired";
	}
	if (daysLeft <= 30) return "expiring-soon";
	return "active";
}
function daysUntilExpiration(exp) {
	if (!exp.expirationDate) return null;
	return Math.ceil((new Date(exp.expirationDate).getTime() - Date.now()) / 864e5);
}
var expirationService = {
	listAll() {
		return mockResult(() => {
			for (const exp of state.expirations) if (exp.status !== "suspended") exp.status = computeStatus(exp);
			return clone(state.expirations);
		});
	},
	getExpiration(websiteId) {
		return mockResult(() => {
			const exp = state.expirations.find((e) => e.websiteId === websiteId);
			return exp ? clone(exp) : null;
		});
	},
	/**
	* Set expiration config. durationDays = null means unlimited.
	*/
	setExpiration(websiteId, config) {
		return mockMutation(() => {
			let exp = state.expirations.find((e) => e.websiteId === websiteId);
			const startDate = config.startDate ?? (/* @__PURE__ */ new Date()).toISOString();
			const expirationDate = config.durationDays === null ? null : new Date(new Date(startDate).getTime() + config.durationDays * 864e5).toISOString();
			if (!exp) {
				exp = {
					websiteId,
					startDate,
					expirationDate,
					durationDays: config.durationDays,
					gracePeriodDays: config.gracePeriodDays,
					autoSuspend: config.autoSuspend,
					autoDelete: config.autoDelete,
					status: "active"
				};
				state.expirations.push(exp);
			} else Object.assign(exp, {
				startDate,
				expirationDate,
				durationDays: config.durationDays,
				gracePeriodDays: config.gracePeriodDays,
				autoSuspend: config.autoSuspend,
				autoDelete: config.autoDelete
			});
			exp.status = computeStatus(exp);
			return clone(exp);
		}, 700);
	},
	/** Extend a website by N days from now (or from current expiration if future). */
	extend(websiteId, days) {
		return mockMutation(() => {
			const exp = state.expirations.find((e) => e.websiteId === websiteId);
			if (!exp) throw new Error("Expiration record not found");
			const base = exp.expirationDate && new Date(exp.expirationDate).getTime() > Date.now() ? new Date(exp.expirationDate).getTime() : Date.now();
			exp.expirationDate = new Date(base + days * 864e5).toISOString();
			exp.durationDays = (exp.durationDays ?? 0) + days;
			exp.status = computeStatus(exp);
			return clone(exp);
		}, 700);
	},
	/**
	* Manual suspension. The agent will:
	* 1. Mark website SUSPENDED
	* 2. Update web server config to serve the suspension page
	* 3. Keep files and databases intact
	* 4. Log the operation to Tasks/Activity
	*/
	suspend(websiteId) {
		return mockMutation(() => {
			const exp = state.expirations.find((e) => e.websiteId === websiteId);
			if (!exp) throw new Error("Expiration record not found");
			exp.status = "suspended";
			return clone(exp);
		}, 1e3);
	},
	/** Reactivate a suspended website — restores original web server config. */
	reactivate(websiteId) {
		return mockMutation(() => {
			const exp = state.expirations.find((e) => e.websiteId === websiteId);
			if (!exp) throw new Error("Expiration record not found");
			if (exp.expirationDate && new Date(exp.expirationDate).getTime() < Date.now()) exp.expirationDate = new Date(Date.now() + exp.gracePeriodDays * 864e5).toISOString();
			exp.status = computeStatus(exp);
			return clone(exp);
		}, 1e3);
	},
	getSuspensionPage() {
		return mockResult(() => clone(state.suspensionPage));
	},
	updateSuspensionPage(config) {
		return mockMutation(() => {
			Object.assign(state.suspensionPage, config, { updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
			return clone(state.suspensionPage);
		}, 700);
	},
	resetSuspensionPage() {
		return mockMutation(() => {
			state.suspensionPage = {
				...clone(defaultSuspensionPage),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			return clone(state.suspensionPage);
		}, 500);
	},
	/**
	* Render preview HTML for the suspension page.
	* In production this endpoint renders via the backend so the preview
	* matches exactly what the web server will serve.
	*/
	renderPreview(config) {
		return mockResult(() => buildSuspensionHtml(config), 300);
	}
};
/** Shared renderer used by preview UI (production: backend renders this). */
function buildSuspensionHtml(config) {
	const customCss = config.customCss ? `<style>${config.customCss}</style>` : "";
	const logo = config.logoUrl ? `<img src="${config.logoUrl}" alt="logo" class="logo" />` : "";
	const contact = [config.contactEmail ? `<a href="mailto:${config.contactEmail}">${config.contactEmail}</a>` : "", config.contactPhone ? `<span>${config.contactPhone}</span>` : ""].filter(Boolean).join(" &middot; ");
	if (config.customHtml) return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(config.title)}</title>${config.faviconUrl ? `<link rel="icon" href="${config.faviconUrl}">` : ""}${customCss}</head><body>${config.customHtml}</body></html>`;
	return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(config.title)}</title>
${config.faviconUrl ? `<link rel="icon" href="${config.faviconUrl}">` : ""}
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
         background: ${config.backgroundColor}; color: #e2e8f0; min-height: 100vh;
         display: flex; align-items: center; justify-content: center; padding: 24px; }
  .card { max-width: 520px; text-align: center; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 48px 40px; }
  .logo { max-height: 48px; margin-bottom: 24px; }
  .icon { font-size: 48px; margin-bottom: 16px; }
  h1 { font-size: 24px; font-weight: 600; margin-bottom: 12px; color: #f8fafc; }
  p { font-size: 15px; line-height: 1.6; color: #94a3b8; margin-bottom: 24px; }
  .contact { font-size: 13px; color: #64748b; }
  .contact a { color: #60a5fa; text-decoration: none; }
</style>
${customCss}
</head>
<body>
  <div class="card">
    ${logo || "<div class=\"icon\">&#128274;</div>"}
    <h1>${escapeHtml(config.title)}</h1>
    <p>${escapeHtml(config.message)}</p>
    ${contact ? `<div class="contact">${contact}</div>` : ""}
  </div>
</body>
</html>`;
}
function escapeHtml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
//#endregion
//#region app/composables/useModules.ts
function useFtp() {
	const accounts = ref([]);
	const loading = ref(true);
	const error = ref(null);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			accounts.value = await ftpService.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load FTP accounts";
		} finally {
			loading.value = false;
		}
	}
	async function create(input) {
		try {
			await ftpService.create(input);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to create FTP account";
			return false;
		}
	}
	async function remove(id) {
		try {
			await ftpService.remove(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to delete FTP account";
			return false;
		}
	}
	async function setStatus(id, status) {
		try {
			await ftpService.setStatus(id, status);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update FTP account";
			return false;
		}
	}
	async function resetPassword(id, password) {
		try {
			await ftpService.resetPassword(id, password);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to reset password";
			return false;
		}
	}
	return {
		accounts,
		loading,
		error,
		reload: load,
		create,
		remove,
		setStatus,
		resetPassword
	};
}
function usePlans() {
	const plans = ref([]);
	const users = ref([]);
	const loading = ref(true);
	const error = ref(null);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			const [p, u] = await Promise.all([plansService.listPlans(), plansService.listUsers()]);
			plans.value = p;
			users.value = u;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load plans";
		} finally {
			loading.value = false;
		}
	}
	return {
		plans,
		users,
		loading,
		error,
		reload: load
	};
}
function usePanelSettings() {
	const settings = ref(null);
	const updates = ref(null);
	const loading = ref(true);
	const error = ref(null);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			settings.value = await panelSettingsService.getSettings();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load panel settings";
		} finally {
			loading.value = false;
		}
	}
	async function update(patch) {
		try {
			settings.value = await panelSettingsService.updateSettings(patch);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update settings";
			return false;
		}
	}
	async function changePort(port) {
		try {
			settings.value = await panelSettingsService.changePort(port);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to change port";
			return false;
		}
	}
	async function regeneratePath() {
		try {
			settings.value = await panelSettingsService.regenerateAccessPath();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to regenerate path";
			return false;
		}
	}
	async function setAccessPath(path) {
		try {
			const result = await panelSettingsService.setAccessPath(path);
			if (result.valid && result.settings) settings.value = result.settings;
			return {
				valid: result.valid,
				reason: result.reason
			};
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to set access path";
			return { valid: false };
		}
	}
	return {
		settings,
		updates,
		loading,
		error,
		reload: load,
		update,
		changePort,
		regeneratePath,
		setAccessPath
	};
}
function useExpiration() {
	const expirations = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const summary = computed(() => ({
		total: expirations.value.length,
		active: expirations.value.filter((e) => e.status === "active").length,
		expiringSoon: expirations.value.filter((e) => e.status === "expiring-soon").length,
		gracePeriod: expirations.value.filter((e) => e.status === "grace-period").length,
		expired: expirations.value.filter((e) => e.status === "expired").length,
		suspended: expirations.value.filter((e) => e.status === "suspended").length
	}));
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			expirations.value = await expirationService.listAll();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load expirations";
		} finally {
			loading.value = false;
		}
	}
	async function extend(websiteId, days) {
		try {
			await expirationService.extend(websiteId, days);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to extend";
			return false;
		}
	}
	async function suspend(websiteId) {
		try {
			await expirationService.suspend(websiteId);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to suspend";
			return false;
		}
	}
	async function reactivate(websiteId) {
		try {
			await expirationService.reactivate(websiteId);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to reactivate";
			return false;
		}
	}
	return {
		expirations,
		summary,
		loading,
		error,
		reload: load,
		extend,
		suspend,
		reactivate,
		daysUntil: daysUntilExpiration
	};
}

export { useFtp as a, usePanelSettings as b, usePlans as c, plansService as d, panelSettingsService as p, useExpiration as u };
//# sourceMappingURL=useModules-BRVIweGk.mjs.map
