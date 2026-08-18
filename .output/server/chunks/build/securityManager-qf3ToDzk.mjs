import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { f as fail2banStatus, s as sshConfig } from './core-Cw8b6um2.mjs';

//#region app/services/securityManager.ts
var state = {
	ssh: clone(sshConfig()),
	fail2ban: clone(fail2banStatus())
};
/**
* Security manager service.
*
* API CONTRACT (future backend):
*   GET  /api/security/ssh              -> getSshConfig()
*   PUT  /api/security/ssh              -> updateSshConfig()
*   POST /api/security/ssh/restart      -> restartSsh()
*   GET  /api/security/fail2ban         -> getFail2Ban()
*   PUT  /api/security/fail2ban/jails/:id -> toggleJail()
*   POST /api/security/fail2ban/ban     -> banIp()
*   POST /api/security/fail2ban/unban   -> unbanIp()
*/
var securityManager = {
	getSshConfig() {
		return mockResult(() => clone(state.ssh));
	},
	updateSshConfig(patch) {
		return mockMutation(() => {
			Object.assign(state.ssh, patch);
			return clone(state.ssh);
		}, 700);
	},
	restartSsh() {
		return mockMutation(() => null, 1400);
	},
	getFail2Ban() {
		return mockResult(() => clone(state.fail2ban));
	},
	toggleJail(jailId) {
		return mockMutation(() => {
			const jail = state.fail2ban.jails.find((j) => j.id === jailId);
			if (jail) jail.enabled = !jail.enabled;
			return null;
		}, 300);
	},
	banIp(ip, jailId) {
		return mockMutation(() => {
			const jail = jailId ? state.fail2ban.jails.find((j) => j.id === jailId) : state.fail2ban.jails[0];
			if (jail) {
				jail.banned += 1;
				state.fail2ban.bannedIPs += 1;
			}
			return null;
		}, 500);
	},
	unbanIp(ip, jailId) {
		return mockMutation(() => {
			const jail = jailId ? state.fail2ban.jails.find((j) => j.id === jailId) : state.fail2ban.jails[0];
			if (jail && jail.banned > 0) {
				jail.banned -= 1;
				state.fail2ban.bannedIPs = Math.max(0, state.fail2ban.bannedIPs - 1);
			}
			return null;
		}, 500);
	}
};

export { securityManager as s };
//# sourceMappingURL=securityManager-qf3ToDzk.mjs.map
