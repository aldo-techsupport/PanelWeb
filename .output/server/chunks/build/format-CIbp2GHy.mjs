//#region app/lib/format.ts
/**
* Shared formatting utilities used across the panel.
*/
/** Format a byte count into a human readable string. */
function formatBytes(bytes, decimals = 1) {
	if (bytes === 0) return "0 B";
	if (!Number.isFinite(bytes) || bytes < 0) return "—";
	const units = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB",
		"PB"
	];
	const k = 1024;
	let value = bytes;
	let unitIndex = 0;
	while (value >= k && unitIndex < units.length - 1) {
		value /= k;
		unitIndex++;
	}
	return `${value.toFixed(unitIndex === 0 ? 0 : decimals)} ${units[unitIndex]}`;
}
/** Format a duration in seconds to "3d 4h 12m" style. */
function formatUptime(seconds) {
	if (!Number.isFinite(seconds) || seconds < 0) return "—";
	const days = Math.floor(seconds / 86400);
	const hours = Math.floor(seconds % 86400 / 3600);
	const minutes = Math.floor(seconds % 3600 / 60);
	const parts = [];
	if (days > 0) parts.push(`${days}d`);
	if (hours > 0) parts.push(`${hours}h`);
	if (minutes > 0 || parts.length === 0) parts.push(`${minutes}m`);
	return parts.join(" ");
}
/** Format an ISO timestamp to a relative time string. */
function timeAgo(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	const diff = Date.now() - date.getTime();
	const seconds = Math.floor(diff / 1e3);
	if (seconds < 60) return "just now";
	const minutes = Math.floor(seconds / 60);
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours}h ago`;
	const days = Math.floor(hours / 24);
	if (days < 30) return `${days}d ago`;
	const months = Math.floor(days / 30);
	if (months < 12) return `${months}mo ago`;
	return `${Math.floor(months / 12)}y ago`;
}

export { formatUptime as a, formatBytes as f, timeAgo as t };
//# sourceMappingURL=format-CIbp2GHy.mjs.map
