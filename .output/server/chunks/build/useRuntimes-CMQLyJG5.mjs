import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { ref } from 'vue';

//#region app/services/runtimes.ts
var state = {
	nodeVersions: [],
	pythonVersions: []};
var nodeService = {
	getVersions() {
		return mockResult(() => clone(state.nodeVersions));
	},
	install(version) {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 1500));
		}, 2e3);
	},
	uninstall(id) {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 800));
		}, 1e3);
	},
	restart() {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 1200));
		}, 1400);
	}
};
var pythonService = {
	getVersions() {
		return mockResult(() => clone(state.pythonVersions));
	},
	install(version) {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 1500));
		}, 2e3);
	},
	uninstall(id) {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 800));
		}, 1e3);
	},
	activateVirtualEnv(venvName) {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 1e3));
		}, 1200);
	}
};
var apacheService = {
	getStatus() {
		return mockResult(() => ({
			status: "running",
			version: "2.4.54"
		}));
	},
	restart() {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 1400));
		}, 1600);
	},
	reload() {
		return mockMutation(async () => {
			await new Promise((r) => setTimeout(r, 800));
		}, 1e3);
	}
};
//#endregion
//#region app/composables/useRuntimes.ts
function useNode() {
	const versions = ref([]);
	const loading = ref(true);
	async function load() {
		loading.value = true;
		versions.value = await nodeService.getVersions();
		loading.value = false;
	}
	return {
		versions,
		loading,
		reload: load
	};
}
function usePython() {
	const versions = ref([]);
	const loading = ref(true);
	async function load() {
		loading.value = true;
		versions.value = await pythonService.getVersions();
		loading.value = false;
	}
	return {
		versions,
		loading,
		reload: load
	};
}
function useApache() {
	const status = ref(null);
	const loading = ref(true);
	async function load() {
		loading.value = true;
		status.value = await apacheService.getStatus();
		loading.value = false;
	}
	return {
		status,
		loading,
		reload: load
	};
}

export { useNode as a, usePython as b, useApache as u };
//# sourceMappingURL=useRuntimes-CMQLyJG5.mjs.map
