import { a as mockResult, m as mockMutation, c as clone } from './api-0DQVgFcn.mjs';
import { d as dnsRecords, a as dnsZones } from './modules-zpi8hKhr.mjs';
import { ref } from 'vue';

//#region app/services/dns.ts
/**
* DNS Manager service.
*
* API CONTRACT (future backend):
*   GET    /api/dns/zones                 -> listZones()
*   GET    /api/dns/zones/:id             -> getZone()
*   GET    /api/dns/zones/:id/records     -> listRecords()
*   POST   /api/dns/zones/:id/records     -> createRecord()
*   PUT    /api/dns/records/:id           -> updateRecord()
*   DELETE /api/dns/records/:id           -> deleteRecord()
*   POST   /api/dns/records/bulk-delete   -> bulkDelete()
*   GET    /api/dns/zones/:id/propagation -> propagationStatus()
*
* Provider-agnostic: the backend/server agent maps these operations to
* PowerDNS, Cloudflare, BIND or any external DNS provider.
*/
var state = {
	zones: clone(dnsZones),
	records: clone(dnsRecords)
};
var dnsService = {
	listZones() {
		return mockResult(() => clone(state.zones));
	},
	getZone(id) {
		return mockResult(() => {
			const zone = state.zones.find((z) => z.id === id || z.domain === id);
			return zone ? clone(zone) : null;
		});
	},
	listRecords(zoneId) {
		return mockResult(() => clone(state.records.filter((r) => r.zoneId === zoneId)));
	},
	createRecord(input) {
		return mockMutation(() => {
			const record = {
				id: `rec-${Date.now()}`,
				zoneId: input.zoneId,
				type: input.type,
				name: input.name || "@",
				content: input.content,
				ttl: input.ttl,
				priority: input.priority ?? (input.type === "MX" ? 10 : null),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.records.push(record);
			const zone = state.zones.find((z) => z.id === input.zoneId);
			if (zone) {
				zone.recordCount += 1;
				zone.serial += 1;
				zone.updatedAt = record.updatedAt;
				zone.propagationStatus = "propagating";
			}
			return clone(record);
		}, 700);
	},
	updateRecord(id, patch) {
		return mockMutation(() => {
			const record = state.records.find((r) => r.id === id);
			if (!record) throw new Error("DNS record not found");
			Object.assign(record, patch, { updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
			const zone = state.zones.find((z) => z.id === record.zoneId);
			if (zone) {
				zone.serial += 1;
				zone.updatedAt = record.updatedAt;
				zone.propagationStatus = "propagating";
			}
			return clone(record);
		}, 600);
	},
	deleteRecord(id) {
		return mockMutation(() => {
			const record = state.records.find((r) => r.id === id);
			if (record) {
				const zone = state.zones.find((z) => z.id === record.zoneId);
				if (zone) zone.recordCount = Math.max(0, zone.recordCount - 1);
			}
			state.records = state.records.filter((r) => r.id !== id);
		}, 500);
	},
	bulkDelete(ids) {
		return mockMutation(() => {
			const before = state.records.length;
			state.records = state.records.filter((r) => !ids.includes(r.id));
			return before - state.records.length;
		}, 700);
	},
	/** Simulated propagation check — real implementation queries nameservers via agent. */
	checkPropagation(zoneId) {
		return mockMutation(() => {
			const zone = state.zones.find((z) => z.id === zoneId);
			if (zone) zone.propagationStatus = "propagated";
			return {
				status: "propagated",
				checkedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
		}, 1400);
	},
	exportZone(zoneId) {
		return mockResult(() => {
			const zone = state.zones.find((z) => z.id === zoneId);
			const records = state.records.filter((r) => r.zoneId === zoneId);
			if (!zone) throw new Error("Zone not found");
			return [
				`; Zone file for ${zone.domain}`,
				`; Serial: ${zone.serial}`,
				`$TTL 3600`,
				...records.map((r) => `${r.name === "@" ? zone.domain + "." : r.name + "." + zone.domain + "."} ${r.ttl} IN ${r.type} ${r.priority !== null ? r.priority + " " : ""}${r.content}`)
			].join("\n");
		});
	}
};
//#endregion
//#region app/composables/useDns.ts
function useDns() {
	const zones = ref([]);
	const records = ref([]);
	const loading = ref(true);
	const recordsLoading = ref(false);
	const error = ref(null);
	const activeZone = ref(null);
	async function loadZones() {
		loading.value = true;
		error.value = null;
		try {
			zones.value = await dnsService.listZones();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load DNS zones";
		} finally {
			loading.value = false;
		}
	}
	async function loadRecords(zoneId) {
		recordsLoading.value = true;
		error.value = null;
		try {
			activeZone.value = zones.value.find((z) => z.id === zoneId) ?? await dnsService.getZone(zoneId);
			records.value = await dnsService.listRecords(zoneId);
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load records";
		} finally {
			recordsLoading.value = false;
		}
	}
	async function createRecord(input) {
		try {
			await dnsService.createRecord(input);
			await loadRecords(input.zoneId);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to create record";
			return false;
		}
	}
	async function updateRecord(id, patch, zoneId) {
		try {
			await dnsService.updateRecord(id, patch);
			await loadRecords(zoneId);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update record";
			return false;
		}
	}
	async function deleteRecord(id, zoneId) {
		try {
			await dnsService.deleteRecord(id);
			await loadRecords(zoneId);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to delete record";
			return false;
		}
	}
	async function bulkDelete(ids, zoneId) {
		try {
			await dnsService.bulkDelete(ids);
			await loadRecords(zoneId);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Bulk delete failed";
			return false;
		}
	}
	async function checkPropagation(zoneId) {
		await dnsService.checkPropagation(zoneId);
		await loadZones();
	}
	return {
		zones,
		records,
		activeZone,
		loading,
		recordsLoading,
		error,
		loadZones,
		loadRecords,
		createRecord,
		updateRecord,
		deleteRecord,
		bulkDelete,
		checkPropagation
	};
}

export { dnsService as d, useDns as u };
//# sourceMappingURL=useDns-HaK7nZD1.mjs.map
