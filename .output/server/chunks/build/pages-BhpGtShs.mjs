import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes, a as formatUptime, t as timeAgo } from './format-CIbp2GHy.mjs';
import { m as mockMutation, c as clone, a as mockResult } from './api-0DQVgFcn.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { T as ToggleGroup_default, a as ToggleGroupItem_default } from './ToggleGroupItem-CAzqls5w.mjs';
import { u as useServer } from './useServer-BrIoPiap.mjs';
import { defineComponent, ref, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, resolveDynamicComponent, createCommentVNode, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderVNode, ssrRenderAttr } from 'vue/server-renderer';
import { RefreshCw, Cpu, MemoryStick, HardDrive, Activity, Globe, Database, Layers, Square, Play } from '@lucide/vue';
import '../virtual/entry.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue-router';
import '@vue/shared';
import 'pinia';
import 'unhead/utils';
import './utils-BfrtGQwS.mjs';
import 'clsx';
import 'tailwind-merge';
import 'reka-ui';
import 'class-variance-authority';
import './Badge-C7cG3MYn.mjs';
import './server-BpZ3RTHE.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/components/dashboard/MetricCard.vue?vue&type=script&setup=true&lang.ts
var MetricCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MetricCard",
	__ssrInlineRender: true,
	props: {
		title: {},
		value: {},
		sub: {},
		icon: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Card_default, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-start justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="text-sm font-medium text-muted-foreground"${_scopeId}>${ssrInterpolate(__props.title)}</p><p class="mt-1 truncate text-2xl font-semibold tracking-tight"${_scopeId}>${ssrInterpolate(__props.value)}</p>`);
								if (__props.sub) _push(`<p class="mt-1 truncate text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(__props.sub)}</p>`);
								else _push(`<!---->`);
								_push(`</div><div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10"${_scopeId}>`);
								ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.icon), { class: "h-4 w-4 text-primary" }, null), _parent, _scopeId);
								_push(`</div></div>`);
							} else return [createVNode("div", { class: "flex items-start justify-between" }, [createVNode("div", { class: "min-w-0" }, [
								createVNode("p", { class: "text-sm font-medium text-muted-foreground" }, toDisplayString(__props.title), 1),
								createVNode("p", { class: "mt-1 truncate text-2xl font-semibold tracking-tight" }, toDisplayString(__props.value), 1),
								__props.sub ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mt-1 truncate text-xs text-muted-foreground"
								}, toDisplayString(__props.sub), 1)) : createCommentVNode("", true)
							]), createVNode("div", { class: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10" }, [(openBlock(), createBlock(resolveDynamicComponent(__props.icon), { class: "h-4 w-4 text-primary" }))])])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-start justify-between" }, [createVNode("div", { class: "min-w-0" }, [
							createVNode("p", { class: "text-sm font-medium text-muted-foreground" }, toDisplayString(__props.title), 1),
							createVNode("p", { class: "mt-1 truncate text-2xl font-semibold tracking-tight" }, toDisplayString(__props.value), 1),
							__props.sub ? (openBlock(), createBlock("p", {
								key: 0,
								class: "mt-1 truncate text-xs text-muted-foreground"
							}, toDisplayString(__props.sub), 1)) : createCommentVNode("", true)
						]), createVNode("div", { class: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10" }, [(openBlock(), createBlock(resolveDynamicComponent(__props.icon), { class: "h-4 w-4 text-primary" }))])])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/dashboard/MetricCard.vue
var _sfc_setup$2 = MetricCard_vue_vue_type_script_setup_true_lang_default.setup;
MetricCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dashboard/MetricCard.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var MetricCard_default = Object.assign(MetricCard_vue_vue_type_script_setup_true_lang_default, { __name: "DashboardMetricCard" });
//#endregion
//#region app/components/dashboard/ResourceChart.vue?vue&type=script&setup=true&lang.ts
var width = 720;
var ResourceChart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ResourceChart",
	__ssrInlineRender: true,
	props: {
		cpu: {},
		memory: {},
		loading: { type: Boolean },
		height: { default: 220 }
	},
	setup(__props) {
		const props = __props;
		const padding = {
			top: 12,
			right: 12,
			bottom: 24,
			left: 36
		};
		function toPath(points, max = 100) {
			if (points.length === 0) return "";
			const innerW = width - padding.left - padding.right;
			const innerH = props.height - padding.top - padding.bottom;
			const step = innerW / Math.max(1, points.length - 1);
			return points.map((value, i) => {
				const x = padding.left + i * step;
				const y = padding.top + innerH - Math.min(max, Math.max(0, value)) / max * innerH;
				return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		}
		function toAreaPath(points, max = 100) {
			const line = toPath(points, max);
			if (!line) return "";
			const innerH = props.height - padding.top - padding.bottom;
			const firstX = padding.left;
			const innerW = width - padding.left - padding.right;
			const lastX = padding.left + innerW;
			const baseline = padding.top + innerH;
			return `${line} L${lastX.toFixed(1)},${baseline} L${firstX},${baseline} Z`;
		}
		const cpuPath = computed(() => toPath(props.cpu));
		const cpuArea = computed(() => toAreaPath(props.cpu));
		const memPath = computed(() => toPath(props.memory));
		const memArea = computed(() => toAreaPath(props.memory));
		const gridLines = [
			0,
			25,
			50,
			75,
			100
		];
		const hovered = ref(null);
		function gridY(value) {
			const innerH = props.height - padding.top - padding.bottom;
			return padding.top + innerH - value / 100 * innerH;
		}
		function pointX(index) {
			const step = (width - padding.left - padding.right) / Math.max(1, props.cpu.length - 1);
			return padding.left + index * step;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.loading) _push(ssrRenderComponent(Skeleton_default, {
				class: "w-full",
				style: { height: `${__props.height}px` }
			}, null, _parent));
			else {
				_push(`<div class="relative"><div class="mb-2 flex items-center gap-4 text-xs text-muted-foreground"><span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-primary"></span> CPU % </span><span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-success"></span> Memory % </span>`);
				if (hovered.value !== null) _push(`<span class="ml-auto font-medium text-foreground"> CPU ${ssrInterpolate(__props.cpu[hovered.value] ?? 0)}% · MEM ${ssrInterpolate(__props.memory[hovered.value] ?? 0)}% </span>`);
				else _push(`<!---->`);
				_push(`</div><svg${ssrRenderAttr("viewBox", `0 0 ${width} ${__props.height}`)} class="w-full" role="img" aria-label="Resource usage chart"><g><!--[-->`);
				ssrRenderList(gridLines, (line) => {
					_push(`<!--[--><line${ssrRenderAttr("x1", padding.left)}${ssrRenderAttr("x2", width - padding.right)}${ssrRenderAttr("y1", gridY(line))}${ssrRenderAttr("y2", gridY(line))} class="stroke-muted" stroke-width="1" stroke-dasharray="3 3"></line><text${ssrRenderAttr("x", padding.left - 8)}${ssrRenderAttr("y", gridY(line) + 3)} text-anchor="end" class="fill-muted-foreground text-[10px]">${ssrInterpolate(line)}</text><!--]-->`);
				});
				_push(`<!--]--></g><path${ssrRenderAttr("d", memArea.value)} class="fill-success/10"></path><path${ssrRenderAttr("d", memPath.value)} class="stroke-success" stroke-width="2" fill="none"></path><path${ssrRenderAttr("d", cpuArea.value)} class="fill-primary/10"></path><path${ssrRenderAttr("d", cpuPath.value)} class="stroke-primary" stroke-width="2" fill="none"></path>`);
				if (hovered.value !== null) _push(`<g><line${ssrRenderAttr("x1", pointX(hovered.value))}${ssrRenderAttr("x2", pointX(hovered.value))}${ssrRenderAttr("y1", padding.top)}${ssrRenderAttr("y2", __props.height - padding.bottom)} class="stroke-border" stroke-width="1"></line><circle${ssrRenderAttr("cx", pointX(hovered.value))}${ssrRenderAttr("cy", gridY(__props.cpu[hovered.value] ?? 0))} r="3" class="fill-primary"></circle><circle${ssrRenderAttr("cx", pointX(hovered.value))}${ssrRenderAttr("cy", gridY(__props.memory[hovered.value] ?? 0))} r="3" class="fill-success"></circle></g>`);
				else _push(`<!---->`);
				_push(`</svg></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/dashboard/ResourceChart.vue
var _sfc_setup$1 = ResourceChart_vue_vue_type_script_setup_true_lang_default.setup;
ResourceChart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dashboard/ResourceChart.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ResourceChart_default = Object.assign(ResourceChart_vue_vue_type_script_setup_true_lang_default, { __name: "DashboardResourceChart" });
//#endregion
//#region app/services/serviceManager.ts
var state = { services: clone([
	{
		id: "nginx",
		name: "nginx",
		displayName: "Nginx",
		version: "1.27.4",
		status: "running",
		startup: true,
		memory: 48 * 1024 ** 2,
		uptime: 1051200,
		description: "High-performance HTTP server and reverse proxy"
	},
	{
		id: "php-fpm",
		name: "php8.3-fpm",
		displayName: "PHP-FPM 8.3",
		version: "8.3.14",
		status: "running",
		startup: true,
		memory: 132 * 1024 ** 2,
		uptime: 1051200,
		description: "PHP FastCGI process manager"
	},
	{
		id: "mysql",
		name: "mysqld",
		displayName: "MySQL",
		version: "8.4.3",
		status: "running",
		startup: true,
		memory: 612 * 1024 ** 2,
		uptime: 1047600,
		description: "Relational database server"
	},
	{
		id: "redis",
		name: "redis-server",
		displayName: "Redis",
		version: "7.4.1",
		status: "running",
		startup: true,
		memory: 84 * 1024 ** 2,
		uptime: 820800,
		description: "In-memory cache and data store"
	},
	{
		id: "docker",
		name: "dockerd",
		displayName: "Docker",
		version: "27.4.0",
		status: "running",
		startup: true,
		memory: 214 * 1024 ** 2,
		uptime: 1051200,
		description: "Container runtime daemon"
	},
	{
		id: "cron",
		name: "cron",
		displayName: "Cron",
		version: "3.0pl1",
		status: "running",
		startup: true,
		memory: 2 * 1024 ** 2,
		uptime: 1051200,
		description: "Scheduled job executor"
	},
	{
		id: "sshd",
		name: "sshd",
		displayName: "SSH",
		version: "9.6p1",
		status: "running",
		startup: true,
		memory: 6 * 1024 ** 2,
		uptime: 1051200,
		description: "OpenSSH server daemon"
	},
	{
		id: "fail2ban",
		name: "fail2ban-server",
		displayName: "Fail2ban",
		version: "1.1.0",
		status: "running",
		startup: true,
		memory: 38 * 1024 ** 2,
		uptime: 1022400,
		description: "Intrusion prevention framework"
	},
	{
		id: "postfix",
		name: "postfix",
		displayName: "Postfix",
		version: "3.8.6",
		status: "stopped",
		startup: false,
		memory: 0,
		uptime: 0,
		description: "Mail transfer agent"
	}
]) };
/**
* Server services (daemons) manager.
* Flask mapping later: GET /api/services, POST /api/services/:id/{start,stop,restart},
* PATCH /api/services/:id/startup
*/
var serviceManager = {
	list() {
		return mockResult(() => clone(state.services));
	},
	start(id) {
		return mockMutation(() => {
			const service = state.services.find((s) => s.id === id);
			if (!service) throw new Error("Service not found");
			service.status = "running";
			service.uptime = 1;
			service.memory = service.memory || 24 * 1024 ** 2;
			return clone(service);
		}, 1100);
	},
	stop(id) {
		return mockMutation(() => {
			const service = state.services.find((s) => s.id === id);
			if (!service) throw new Error("Service not found");
			service.status = "stopped";
			service.uptime = 0;
			service.memory = 0;
			return clone(service);
		}, 800);
	},
	async restart(id) {
		const service = state.services.find((s) => s.id === id);
		if (!service) throw new Error("Service not found");
		service.status = "restarting";
		return mockMutation(() => {
			const target = state.services.find((s) => s.id === id);
			target.status = "running";
			target.uptime = 1;
			target.memory = target.memory || 24 * 1024 ** 2;
			return clone(target);
		}, 1500);
	},
	setStartup(id, enabled) {
		return mockMutation(() => {
			const service = state.services.find((s) => s.id === id);
			if (!service) throw new Error("Service not found");
			service.startup = enabled;
			return clone(service);
		}, 400);
	}
};
//#endregion
//#region app/composables/useServices.ts
function useServices() {
	const services = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const busyServiceId = ref(null);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			services.value = await serviceManager.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load services";
		} finally {
			loading.value = false;
		}
	}
	async function start(id) {
		busyServiceId.value = id;
		try {
			await serviceManager.start(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to start service";
			return false;
		} finally {
			busyServiceId.value = null;
		}
	}
	async function stop(id) {
		busyServiceId.value = id;
		try {
			await serviceManager.stop(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to stop service";
			return false;
		} finally {
			busyServiceId.value = null;
		}
	}
	async function restart(id) {
		busyServiceId.value = id;
		try {
			await serviceManager.restart(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to restart service";
			return false;
		} finally {
			busyServiceId.value = null;
		}
	}
	async function setStartup(id, enabled) {
		try {
			await serviceManager.setStartup(id, enabled);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update startup";
			return false;
		}
	}
	return {
		services,
		loading,
		error,
		reload: load,
		busyServiceId,
		start,
		stop,
		restart,
		setStartup
	};
}
//#endregion
//#region app/pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const range = ref("1h");
		const { info, stats, activity, loading, error, reload, cpuSeries, memorySeries} = useServer(range);
		const { services: serviceList, busyServiceId, start, stop } = useServices();
		async function toggleService(id, status) {
			if (status === "running") await stop(id);
			else await start(id);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 class="text-2xl font-semibold tracking-tight">Dashboard</h1><p class="text-sm text-muted-foreground"> Server overview for `);
			if (unref(info)) _push(`<span class="font-medium text-foreground">${ssrInterpolate(unref(info).hostname)}</span>`);
			else _push(`<span>…</span>`);
			_push(`</p></div><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(Button_default, {
				variant: "outline",
				size: "sm",
				disabled: unref(loading),
				onClick: unref(reload)
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": unref(loading) }] }, null, _parent, _scopeId));
						_push(` Refresh `);
					} else return [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": unref(loading) }] }, null, 8, ["class"]), createTextVNode(" Refresh ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: unref(reload)
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(stats)) {
					_push(`<div class="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">`);
					_push(ssrRenderComponent(MetricCard_default, {
						title: "CPU Usage",
						value: `${unref(stats).cpu.usage}%`,
						icon: unref(Cpu),
						sub: `${unref(stats).cpu.cores} cores · load ${unref(stats).cpu.loadAverage.join(", ")}`
					}, null, _parent));
					_push(ssrRenderComponent(MetricCard_default, {
						title: "Memory",
						value: unref(formatBytes)(unref(stats).memory.used),
						icon: unref(MemoryStick),
						sub: `of ${unref(formatBytes)(unref(stats).memory.total)} (${unref(stats).memory.percent}%)`
					}, null, _parent));
					_push(ssrRenderComponent(MetricCard_default, {
						title: "Disk",
						value: unref(formatBytes)(unref(stats).disk.used),
						icon: unref(HardDrive),
						sub: `of ${unref(formatBytes)(unref(stats).disk.total)} (${unref(stats).disk.percent}%)`
					}, null, _parent));
					_push(ssrRenderComponent(MetricCard_default, {
						title: "Network",
						value: `${unref(formatBytes)(unref(stats).network.in)}/s`,
						icon: unref(Activity),
						sub: `↑ ${unref(formatBytes)(unref(stats).network.out)}/s`
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<div class="mb-6 grid gap-4 lg:grid-cols-3">`);
				_push(ssrRenderComponent(Card_default, { class: "lg:col-span-2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, { class: "flex-row items-center justify-between space-y-0" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(CardTitle_default, { class: "text-base" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Resource Usage`);
												else return [createTextVNode("Resource Usage")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(ToggleGroup_default, {
											modelValue: range.value,
											"onUpdate:modelValue": ($event) => range.value = $event,
											type: "single",
											size: "sm"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(ToggleGroupItem_default, { value: "1h" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`1h`);
															else return [createTextVNode("1h")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(ToggleGroupItem_default, { value: "6h" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`6h`);
															else return [createTextVNode("6h")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(ToggleGroupItem_default, { value: "24h" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`24h`);
															else return [createTextVNode("24h")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(ToggleGroupItem_default, { value: "7d" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`7d`);
															else return [createTextVNode("7d")];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [
													createVNode(ToggleGroupItem_default, { value: "1h" }, {
														default: withCtx(() => [createTextVNode("1h")]),
														_: 1
													}),
													createVNode(ToggleGroupItem_default, { value: "6h" }, {
														default: withCtx(() => [createTextVNode("6h")]),
														_: 1
													}),
													createVNode(ToggleGroupItem_default, { value: "24h" }, {
														default: withCtx(() => [createTextVNode("24h")]),
														_: 1
													}),
													createVNode(ToggleGroupItem_default, { value: "7d" }, {
														default: withCtx(() => [createTextVNode("7d")]),
														_: 1
													})
												];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, { class: "text-base" }, {
										default: withCtx(() => [createTextVNode("Resource Usage")]),
										_: 1
									}), createVNode(ToggleGroup_default, {
										modelValue: range.value,
										"onUpdate:modelValue": ($event) => range.value = $event,
										type: "single",
										size: "sm"
									}, {
										default: withCtx(() => [
											createVNode(ToggleGroupItem_default, { value: "1h" }, {
												default: withCtx(() => [createTextVNode("1h")]),
												_: 1
											}),
											createVNode(ToggleGroupItem_default, { value: "6h" }, {
												default: withCtx(() => [createTextVNode("6h")]),
												_: 1
											}),
											createVNode(ToggleGroupItem_default, { value: "24h" }, {
												default: withCtx(() => [createTextVNode("24h")]),
												_: 1
											}),
											createVNode(ToggleGroupItem_default, { value: "7d" }, {
												default: withCtx(() => [createTextVNode("7d")]),
												_: 1
											})
										]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(ResourceChart_default, {
										cpu: unref(cpuSeries)?.points ?? [],
										memory: unref(memorySeries)?.points ?? [],
										loading: unref(loading)
									}, null, _parent, _scopeId));
									else return [createVNode(ResourceChart_default, {
										cpu: unref(cpuSeries)?.points ?? [],
										memory: unref(memorySeries)?.points ?? [],
										loading: unref(loading)
									}, null, 8, [
										"cpu",
										"memory",
										"loading"
									])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, { class: "flex-row items-center justify-between space-y-0" }, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "text-base" }, {
								default: withCtx(() => [createTextVNode("Resource Usage")]),
								_: 1
							}), createVNode(ToggleGroup_default, {
								modelValue: range.value,
								"onUpdate:modelValue": ($event) => range.value = $event,
								type: "single",
								size: "sm"
							}, {
								default: withCtx(() => [
									createVNode(ToggleGroupItem_default, { value: "1h" }, {
										default: withCtx(() => [createTextVNode("1h")]),
										_: 1
									}),
									createVNode(ToggleGroupItem_default, { value: "6h" }, {
										default: withCtx(() => [createTextVNode("6h")]),
										_: 1
									}),
									createVNode(ToggleGroupItem_default, { value: "24h" }, {
										default: withCtx(() => [createTextVNode("24h")]),
										_: 1
									}),
									createVNode(ToggleGroupItem_default, { value: "7d" }, {
										default: withCtx(() => [createTextVNode("7d")]),
										_: 1
									})
								]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]),
							_: 1
						}), createVNode(CardContent_default, null, {
							default: withCtx(() => [createVNode(ResourceChart_default, {
								cpu: unref(cpuSeries)?.points ?? [],
								memory: unref(memorySeries)?.points ?? [],
								loading: unref(loading)
							}, null, 8, [
								"cpu",
								"memory",
								"loading"
							])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-base" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Overview`);
											else return [createTextVNode("Overview")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "text-base" }, {
										default: withCtx(() => [createTextVNode("Overview")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex items-center justify-between border-b pb-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Globe), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
										_push(`<span class="text-sm"${_scopeId}>Websites</span></div><span class="text-lg font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.websites ?? "—")}</span></div><div class="flex items-center justify-between border-b pb-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Database), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
										_push(`<span class="text-sm"${_scopeId}>Databases</span></div><span class="text-lg font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.databases ?? "—")}</span></div><div class="flex items-center justify-between border-b pb-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Layers), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
										_push(`<span class="text-sm"${_scopeId}>Services Running</span></div><span class="text-lg font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.services ?? "—")}</span></div><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Activity), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
										_push(`<span class="text-sm"${_scopeId}>Uptime</span></div><span class="text-sm font-medium"${_scopeId}>${ssrInterpolate(unref(stats) ? unref(formatUptime)(unref(stats).uptime) : "—")}</span></div>`);
									} else return [
										createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Websites")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.websites ?? "—"), 1)]),
										createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Database), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Databases")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.databases ?? "—"), 1)]),
										createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Layers), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Services Running")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.services ?? "—"), 1)]),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Activity), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Uptime")]), createVNode("span", { class: "text-sm font-medium" }, toDisplayString(unref(stats) ? unref(formatUptime)(unref(stats).uptime) : "—"), 1)])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "text-base" }, {
								default: withCtx(() => [createTextVNode("Overview")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-4" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Websites")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.websites ?? "—"), 1)]),
								createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Database), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Databases")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.databases ?? "—"), 1)]),
								createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Layers), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Services Running")]), createVNode("span", { class: "text-lg font-semibold" }, toDisplayString(unref(stats)?.services ?? "—"), 1)]),
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Activity), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-sm" }, "Uptime")]), createVNode("span", { class: "text-sm font-medium" }, toDisplayString(unref(stats) ? unref(formatUptime)(unref(stats).uptime) : "—"), 1)])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="grid gap-4 lg:grid-cols-2">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-base" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Services`);
											else return [createTextVNode("Services")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "text-base" }, {
										default: withCtx(() => [createTextVNode("Services")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-2" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (unref(serviceList).length) {
											_push(`<!--[-->`);
											ssrRenderList(unref(serviceList).slice(0, 6), (service) => {
												_push(`<div class="flex items-center justify-between rounded-md border p-3"${_scopeId}><div class="flex items-center gap-3"${_scopeId}>`);
												_push(ssrRenderComponent(StatusBadge_default, { status: service.status }, null, _parent, _scopeId));
												_push(`<div${_scopeId}><p class="text-sm font-medium"${_scopeId}>${ssrInterpolate(service.displayName)}</p><p class="text-xs text-muted-foreground"${_scopeId}>v${ssrInterpolate(service.version)}</p></div></div>`);
												_push(ssrRenderComponent(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													disabled: unref(busyServiceId) === service.id,
													onClick: ($event) => toggleService(service.id, service.status)
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															if (service.status === "running") _push(ssrRenderComponent(unref(Square), { class: "h-4 w-4" }, null, _parent, _scopeId));
															else _push(ssrRenderComponent(unref(Play), { class: "h-4 w-4" }, null, _parent, _scopeId));
														} else return [service.status === "running" ? (openBlock(), createBlock(unref(Square), {
															key: 0,
															class: "h-4 w-4"
														})) : (openBlock(), createBlock(unref(Play), {
															key: 1,
															class: "h-4 w-4"
														}))];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`</div>`);
											});
											_push(`<!--]-->`);
										} else {
											_push(`<div class="space-y-2"${_scopeId}><!--[-->`);
											ssrRenderList(4, (i) => {
												_push(ssrRenderComponent(Skeleton_default, {
													key: i,
													class: "h-14 w-full"
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										}
									} else return [unref(serviceList).length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(unref(serviceList).slice(0, 6), (service) => {
										return openBlock(), createBlock("div", {
											key: service.id,
											class: "flex items-center justify-between rounded-md border p-3"
										}, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(StatusBadge_default, { status: service.status }, null, 8, ["status"]), createVNode("div", null, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(service.displayName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, "v" + toDisplayString(service.version), 1)])]), createVNode(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											disabled: unref(busyServiceId) === service.id,
											onClick: ($event) => toggleService(service.id, service.status)
										}, {
											default: withCtx(() => [service.status === "running" ? (openBlock(), createBlock(unref(Square), {
												key: 0,
												class: "h-4 w-4"
											})) : (openBlock(), createBlock(unref(Play), {
												key: 1,
												class: "h-4 w-4"
											}))]),
											_: 2
										}, 1032, ["disabled", "onClick"])]);
									}), 128)) : (openBlock(), createBlock("div", {
										key: 1,
										class: "space-y-2"
									}, [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
										return createVNode(Skeleton_default, {
											key: i,
											class: "h-14 w-full"
										});
									}), 64))]))];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "text-base" }, {
								default: withCtx(() => [createTextVNode("Services")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-2" }, {
							default: withCtx(() => [unref(serviceList).length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(unref(serviceList).slice(0, 6), (service) => {
								return openBlock(), createBlock("div", {
									key: service.id,
									class: "flex items-center justify-between rounded-md border p-3"
								}, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(StatusBadge_default, { status: service.status }, null, 8, ["status"]), createVNode("div", null, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(service.displayName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, "v" + toDisplayString(service.version), 1)])]), createVNode(Button_default, {
									variant: "ghost",
									size: "icon-sm",
									disabled: unref(busyServiceId) === service.id,
									onClick: ($event) => toggleService(service.id, service.status)
								}, {
									default: withCtx(() => [service.status === "running" ? (openBlock(), createBlock(unref(Square), {
										key: 0,
										class: "h-4 w-4"
									})) : (openBlock(), createBlock(unref(Play), {
										key: 1,
										class: "h-4 w-4"
									}))]),
									_: 2
								}, 1032, ["disabled", "onClick"])]);
							}), 128)) : (openBlock(), createBlock("div", {
								key: 1,
								class: "space-y-2"
							}, [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
								return createVNode(Skeleton_default, {
									key: i,
									class: "h-14 w-full"
								});
							}), 64))]))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-base" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Recent Activity`);
											else return [createTextVNode("Recent Activity")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "text-base" }, {
										default: withCtx(() => [createTextVNode("Recent Activity")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (unref(activity).length) {
											_push(`<div class="space-y-3"${_scopeId}><!--[-->`);
											ssrRenderList(unref(activity), (item) => {
												_push(`<div class="flex items-start gap-3"${_scopeId}><span class="${ssrRenderClass([{
													"bg-success": item.level === "success",
													"bg-destructive": item.level === "error",
													"bg-warning": item.level === "warning",
													"bg-info": item.level === "info"
												}, "mt-1.5 h-2 w-2 shrink-0 rounded-full"])}"${_scopeId}></span><div class="min-w-0 flex-1"${_scopeId}><p class="text-sm"${_scopeId}>${ssrInterpolate(item.message)}</p><p class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(unref(timeAgo)(item.time))}</p></div></div>`);
											});
											_push(`<!--]--></div>`);
										} else {
											_push(`<div class="space-y-3"${_scopeId}><!--[-->`);
											ssrRenderList(4, (i) => {
												_push(ssrRenderComponent(Skeleton_default, {
													key: i,
													class: "h-10 w-full"
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										}
									} else return [unref(activity).length ? (openBlock(), createBlock("div", {
										key: 0,
										class: "space-y-3"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activity), (item) => {
										return openBlock(), createBlock("div", {
											key: item.id,
											class: "flex items-start gap-3"
										}, [createVNode("span", { class: ["mt-1.5 h-2 w-2 shrink-0 rounded-full", {
											"bg-success": item.level === "success",
											"bg-destructive": item.level === "error",
											"bg-warning": item.level === "warning",
											"bg-info": item.level === "info"
										}] }, null, 2), createVNode("div", { class: "min-w-0 flex-1" }, [createVNode("p", { class: "text-sm" }, toDisplayString(item.message), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(timeAgo)(item.time)), 1)])]);
									}), 128))])) : (openBlock(), createBlock("div", {
										key: 1,
										class: "space-y-3"
									}, [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
										return createVNode(Skeleton_default, {
											key: i,
											class: "h-10 w-full"
										});
									}), 64))]))];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "text-base" }, {
								default: withCtx(() => [createTextVNode("Recent Activity")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, null, {
							default: withCtx(() => [unref(activity).length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "space-y-3"
							}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(activity), (item) => {
								return openBlock(), createBlock("div", {
									key: item.id,
									class: "flex items-start gap-3"
								}, [createVNode("span", { class: ["mt-1.5 h-2 w-2 shrink-0 rounded-full", {
									"bg-success": item.level === "success",
									"bg-destructive": item.level === "error",
									"bg-warning": item.level === "warning",
									"bg-info": item.level === "info"
								}] }, null, 2), createVNode("div", { class: "min-w-0 flex-1" }, [createVNode("p", { class: "text-sm" }, toDisplayString(item.message), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(timeAgo)(item.time)), 1)])]);
							}), 128))])) : (openBlock(), createBlock("div", {
								key: 1,
								class: "space-y-3"
							}, [(openBlock(), createBlock(Fragment, null, renderList(4, (i) => {
								return createVNode(Skeleton_default, {
									key: i,
									class: "h-10 w-full"
								});
							}), 64))]))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-BhpGtShs.mjs.map
