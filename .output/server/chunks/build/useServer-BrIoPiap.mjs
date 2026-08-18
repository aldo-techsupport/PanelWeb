import { s as serverService } from './server-BpZ3RTHE.mjs';
import { ref, watch } from 'vue';

//#region app/composables/useServer.ts
/**
* Dashboard server composable.
* Wraps the server service; swap the service internals for Flask calls later.
*/
function useServer(range) {
	const info = ref(null);
	const stats = ref(null);
	const activity = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const cpuSeries = ref(null);
	const memorySeries = ref(null);
	const diskSeries = ref(null);
	const networkInSeries = ref(null);
	const networkOutSeries = ref(null);
	const metricsLoading = ref(false);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			const [infoData, statsData, activityData] = await Promise.all([
				serverService.getInfo(),
				serverService.getStats(),
				serverService.getActivity()
			]);
			info.value = infoData;
			stats.value = statsData;
			activity.value = activityData;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load server data";
		} finally {
			loading.value = false;
		}
	}
	async function loadMetrics(selected) {
		metricsLoading.value = true;
		try {
			const [cpu, memory, disk, netIn, netOut] = await Promise.all([
				serverService.getMetrics("cpu", selected),
				serverService.getMetrics("memory", selected),
				serverService.getMetrics("disk", selected),
				serverService.getMetrics("network-in", selected),
				serverService.getMetrics("network-out", selected)
			]);
			cpuSeries.value = cpu;
			memorySeries.value = memory;
			diskSeries.value = disk;
			networkInSeries.value = netIn;
			networkOutSeries.value = netOut;
		} catch {} finally {
			metricsLoading.value = false;
		}
	}
	watch(range, (value) => loadMetrics(value), { immediate: false });
	return {
		info,
		stats,
		activity,
		loading,
		error,
		reload: load,
		cpuSeries,
		memorySeries,
		diskSeries,
		networkInSeries,
		networkOutSeries,
		metricsLoading,
		reloadMetrics: () => loadMetrics(range.value)
	};
}

export { useServer as u };
//# sourceMappingURL=useServer-BrIoPiap.mjs.map
