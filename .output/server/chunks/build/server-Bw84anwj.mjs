import { c as cn } from './utils-BfrtGQwS.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes, a as formatUptime } from './format-CIbp2GHy.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { T as ToggleGroup_default, a as ToggleGroupItem_default } from './ToggleGroupItem-CAzqls5w.mjs';
import { s as serverService } from './server-BpZ3RTHE.mjs';
import { C as CardDescription_default } from './CardDescription-CNfd-mvc.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, mergeProps, computed, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { RefreshCw, Cpu, MemoryStick, HardDrive, Clock, Server, Network } from '@lucide/vue';
import 'clsx';
import 'tailwind-merge';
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
import 'reka-ui';
import 'class-variance-authority';
import './helpers-DOEFHo2z.mjs';
import './api-0DQVgFcn.mjs';

//#region app/components/ui/progress/Progress.vue?vue&type=script&setup=true&lang.ts
var Progress_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Progress",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		modelValue: { default: 0 }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("relative h-2 w-full overflow-hidden rounded-full bg-muted", props.class) }, _attrs))}><div class="h-full rounded-full bg-primary transition-all duration-300" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(0, __props.modelValue))}%` })}"></div></div>`);
		};
	}
});
//#endregion
//#region app/components/ui/progress/Progress.vue
var _sfc_setup$2 = Progress_vue_vue_type_script_setup_true_lang_default.setup;
Progress_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/progress/Progress.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Progress_default = Object.assign(Progress_vue_vue_type_script_setup_true_lang_default, { __name: "UiProgress" });
//#endregion
//#region app/components/server/ServerChart.vue?vue&type=script&setup=true&lang.ts
var width = 640;
var ServerChart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ServerChart",
	__ssrInlineRender: true,
	props: {
		title: {},
		kind: {},
		range: {},
		height: { default: 180 }
	},
	setup(__props) {
		const props = __props;
		const series = ref(null);
		const loading = ref(true);
		const padding = {
			top: 10,
			right: 8,
			bottom: 20,
			left: 34
		};
		async function load() {
			loading.value = true;
			try {
				series.value = await serverService.getMetrics(props.kind, props.range);
			} catch {
				series.value = null;
			} finally {
				loading.value = false;
			}
		}
		const values = computed(() => series.value?.points.map((p) => p.value) ?? []);
		const isNetwork = computed(() => props.kind === "network-in" || props.kind === "network-out");
		const maxValue = computed(() => {
			if (isNetwork.value) {
				const max = Math.max(...values.value, .1);
				return Math.ceil(max * 1.2 * 10) / 10;
			}
			return 100;
		});
		function toPath(points) {
			if (points.length === 0) return "";
			const innerW = width - padding.left - padding.right;
			const innerH = props.height - padding.top - padding.bottom;
			const step = innerW / Math.max(1, points.length - 1);
			return points.map((value, i) => {
				const x = padding.left + i * step;
				const y = padding.top + innerH - Math.min(maxValue.value, Math.max(0, value)) / maxValue.value * innerH;
				return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		}
		function toAreaPath(points) {
			const line = toPath(points);
			if (!line) return "";
			const innerH = props.height - padding.top - padding.bottom;
			const innerW = width - padding.left - padding.right;
			const baseline = padding.top + innerH;
			return `${line} L${padding.left + innerW},${baseline} L${padding.left},${baseline} Z`;
		}
		const linePath = computed(() => toPath(values.value));
		const areaPath = computed(() => toAreaPath(values.value));
		const currentValue = computed(() => {
			if (values.value.length === 0) return "—";
			const last = values.value[values.value.length - 1];
			if (isNetwork.value) return `${last.toFixed(2)} ${series.value?.unit ?? "MB/s"}`;
			return `${last.toFixed(1)}${series.value?.unit ?? "%"}`;
		});
		watch(() => props.range, load);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-2 flex items-center justify-between"><p class="text-sm font-medium">${ssrInterpolate(__props.title)}</p><p class="text-sm font-semibold text-primary">${ssrInterpolate(currentValue.value)}</p></div>`);
			if (loading.value) _push(ssrRenderComponent(Skeleton_default, {
				style: { height: `${__props.height}px` },
				class: "w-full"
			}, null, _parent));
			else if (series.value) _push(`<div class="rounded-md border bg-background p-2"><svg${ssrRenderAttr("viewBox", `0 0 ${width} ${__props.height}`)} class="w-full" style="${ssrRenderStyle({ height: `${__props.height}px` })}" preserveAspectRatio="none"><path${ssrRenderAttr("d", areaPath.value)} class="fill-primary/10"></path><path${ssrRenderAttr("d", linePath.value)} class="fill-none stroke-primary" stroke-width="2"></path></svg></div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/server/ServerChart.vue
var _sfc_setup$1 = ServerChart_vue_vue_type_script_setup_true_lang_default.setup;
ServerChart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/server/ServerChart.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ServerChart_default = Object.assign(ServerChart_vue_vue_type_script_setup_true_lang_default, { __name: "ServerChart" });
//#endregion
//#region app/pages/server.vue?vue&type=script&setup=true&lang.ts
var server_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "server",
	__ssrInlineRender: true,
	setup(__props) {
		const info = ref(null);
		const stats = ref(null);
		const filesystems = ref([]);
		const interfaces = ref([]);
		const loading = ref(true);
		const refreshing = ref(false);
		const error = ref(null);
		const range = ref("1h");
		async function load(isRefresh = false) {
			if (isRefresh) refreshing.value = true;
			else loading.value = true;
			error.value = null;
			try {
				const [i, s, fs, nets] = await Promise.all([
					serverService.getInfo(),
					serverService.getStats(),
					serverService.getFilesystems(),
					serverService.getNetworkInterfaces()
				]);
				info.value = i;
				stats.value = s;
				filesystems.value = fs;
				interfaces.value = nets;
			} catch (e) {
				error.value = e instanceof Error ? e.message : "Failed to load server information";
			} finally {
				loading.value = false;
				refreshing.value = false;
			}
		}
		function usageColor(percent) {
			if (percent >= 90) return "bg-destructive";
			if (percent >= 70) return "bg-warning";
			return "bg-success";
		}
		function formatDate(iso) {
			const d = new Date(iso);
			if (Number.isNaN(d.getTime())) return iso;
			return d.toLocaleString();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Server Info",
				description: "Complete overview of your server system, hardware and network"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						disabled: refreshing.value,
						onClick: ($event) => load(true)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": refreshing.value }] }, null, _parent, _scopeId));
								_push(` ${ssrInterpolate(refreshing.value ? "Refreshing…" : "Refresh")}`);
							} else return [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": refreshing.value }] }, null, 8, ["class"]), createTextVNode(" " + toDisplayString(refreshing.value ? "Refreshing…" : "Refresh"), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						disabled: refreshing.value,
						onClick: ($event) => load(true)
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": refreshing.value }] }, null, 8, ["class"]), createTextVNode(" " + toDisplayString(refreshing.value ? "Refreshing…" : "Refresh"), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])];
				}),
				_: 1
			}, _parent));
			if (error.value) _push(ssrRenderComponent(ErrorState_default, {
				message: error.value,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (loading.value) {
				_push(`<!--[--><div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4"><!--[-->`);
				ssrRenderList(4, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-28 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
				_push(ssrRenderComponent(Skeleton_default, { class: "mt-4 h-64 w-full" }, null, _parent));
				_push(`<div class="mt-4 grid gap-4 lg:grid-cols-2">`);
				_push(ssrRenderComponent(Skeleton_default, { class: "h-72 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-72 w-full" }, null, _parent));
				_push(`</div><!--]-->`);
			} else if (info.value && stats.value) {
				_push(`<!--[--><div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}><div class="text-sm text-muted-foreground"${_scopeId}>CPU Usage</div>`);
									_push(ssrRenderComponent(unref(Cpu), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(`</div><div class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(stats.value.cpu.usage)}%</div>`);
									_push(ssrRenderComponent(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.cpu.usage)],
										"model-value": stats.value.cpu.usage
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "CPU Usage"), createVNode(unref(Cpu), { class: "h-4 w-4 text-primary" })]),
									createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(stats.value.cpu.usage) + "%", 1),
									createVNode(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.cpu.usage)],
										"model-value": stats.value.cpu.usage
									}, null, 8, ["class", "model-value"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "CPU Usage"), createVNode(unref(Cpu), { class: "h-4 w-4 text-primary" })]),
								createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(stats.value.cpu.usage) + "%", 1),
								createVNode(Progress_default, {
									class: ["mt-2 h-1.5", usageColor(stats.value.cpu.usage)],
									"model-value": stats.value.cpu.usage
								}, null, 8, ["class", "model-value"])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}><div class="text-sm text-muted-foreground"${_scopeId}>Memory</div>`);
									_push(ssrRenderComponent(unref(MemoryStick), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(`</div><div class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.memory.used))}</div><div class="mt-1 text-xs text-muted-foreground"${_scopeId}> of ${ssrInterpolate(unref(formatBytes)(stats.value.memory.total))}</div>`);
									_push(ssrRenderComponent(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.memory.used / stats.value.memory.total * 100)],
										"model-value": stats.value.memory.used / stats.value.memory.total * 100
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Memory"), createVNode(unref(MemoryStick), { class: "h-4 w-4 text-primary" })]),
									createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.memory.used)), 1),
									createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " of " + toDisplayString(unref(formatBytes)(stats.value.memory.total)), 1),
									createVNode(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.memory.used / stats.value.memory.total * 100)],
										"model-value": stats.value.memory.used / stats.value.memory.total * 100
									}, null, 8, ["class", "model-value"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Memory"), createVNode(unref(MemoryStick), { class: "h-4 w-4 text-primary" })]),
								createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.memory.used)), 1),
								createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " of " + toDisplayString(unref(formatBytes)(stats.value.memory.total)), 1),
								createVNode(Progress_default, {
									class: ["mt-2 h-1.5", usageColor(stats.value.memory.used / stats.value.memory.total * 100)],
									"model-value": stats.value.memory.used / stats.value.memory.total * 100
								}, null, 8, ["class", "model-value"])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}><div class="text-sm text-muted-foreground"${_scopeId}>Disk (${ssrInterpolate(stats.value.disk.mount)})</div>`);
									_push(ssrRenderComponent(unref(HardDrive), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(`</div><div class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.disk.used))}</div><div class="mt-1 text-xs text-muted-foreground"${_scopeId}> of ${ssrInterpolate(unref(formatBytes)(stats.value.disk.total))}</div>`);
									_push(ssrRenderComponent(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.disk.used / stats.value.disk.total * 100)],
										"model-value": stats.value.disk.used / stats.value.disk.total * 100
									}, null, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Disk (" + toDisplayString(stats.value.disk.mount) + ")", 1), createVNode(unref(HardDrive), { class: "h-4 w-4 text-primary" })]),
									createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.disk.used)), 1),
									createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " of " + toDisplayString(unref(formatBytes)(stats.value.disk.total)), 1),
									createVNode(Progress_default, {
										class: ["mt-2 h-1.5", usageColor(stats.value.disk.used / stats.value.disk.total * 100)],
										"model-value": stats.value.disk.used / stats.value.disk.total * 100
									}, null, 8, ["class", "model-value"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Disk (" + toDisplayString(stats.value.disk.mount) + ")", 1), createVNode(unref(HardDrive), { class: "h-4 w-4 text-primary" })]),
								createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.disk.used)), 1),
								createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " of " + toDisplayString(unref(formatBytes)(stats.value.disk.total)), 1),
								createVNode(Progress_default, {
									class: ["mt-2 h-1.5", usageColor(stats.value.disk.used / stats.value.disk.total * 100)],
									"model-value": stats.value.disk.used / stats.value.disk.total * 100
								}, null, 8, ["class", "model-value"])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}><div class="text-sm text-muted-foreground"${_scopeId}>Uptime</div>`);
									_push(ssrRenderComponent(unref(Clock), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(`</div><div class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(formatUptime)(stats.value.uptime))}</div><div class="mt-1 text-xs text-muted-foreground"${_scopeId}> Boot: ${ssrInterpolate(info.value.bootTime ? formatDate(info.value.bootTime) : "—")}</div>`);
								} else return [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Uptime"), createVNode(unref(Clock), { class: "h-4 w-4 text-primary" })]),
									createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatUptime)(stats.value.uptime)), 1),
									createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " Boot: " + toDisplayString(info.value.bootTime ? formatDate(info.value.bootTime) : "—"), 1)
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-muted-foreground" }, "Uptime"), createVNode(unref(Clock), { class: "h-4 w-4 text-primary" })]),
								createVNode("div", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(formatUptime)(stats.value.uptime)), 1),
								createVNode("div", { class: "mt-1 text-xs text-muted-foreground" }, " Boot: " + toDisplayString(info.value.bootTime ? formatDate(info.value.bootTime) : "—"), 1)
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
				_push(ssrRenderComponent(Card_default, { class: "mt-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, { class: "flex-row items-center justify-between space-y-0" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div${_scopeId}>`);
										_push(ssrRenderComponent(CardTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Resource Usage`);
												else return [createTextVNode("Resource Usage")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`CPU, memory, disk and network over time`);
												else return [createTextVNode("CPU, memory, disk and network over time")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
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
									} else return [createVNode("div", null, [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("Resource Usage")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("CPU, memory, disk and network over time")]),
										_: 1
									})]), createVNode(ToggleGroup_default, {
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
									if (_push) {
										_push(`<div class="grid gap-4 lg:grid-cols-2"${_scopeId}>`);
										_push(ssrRenderComponent(ServerChart_default, {
											title: "CPU",
											kind: "cpu",
											range: range.value
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(ServerChart_default, {
											title: "Memory",
											kind: "memory",
											range: range.value
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(ServerChart_default, {
											title: "Disk",
											kind: "disk",
											range: range.value
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(ServerChart_default, {
											title: "Network",
											kind: "network-in",
											range: range.value
										}, null, _parent, _scopeId));
										_push(`</div>`);
									} else return [createVNode("div", { class: "grid gap-4 lg:grid-cols-2" }, [
										createVNode(ServerChart_default, {
											title: "CPU",
											kind: "cpu",
											range: range.value
										}, null, 8, ["range"]),
										createVNode(ServerChart_default, {
											title: "Memory",
											kind: "memory",
											range: range.value
										}, null, 8, ["range"]),
										createVNode(ServerChart_default, {
											title: "Disk",
											kind: "disk",
											range: range.value
										}, null, 8, ["range"]),
										createVNode(ServerChart_default, {
											title: "Network",
											kind: "network-in",
											range: range.value
										}, null, 8, ["range"])
									])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, { class: "flex-row items-center justify-between space-y-0" }, {
							default: withCtx(() => [createVNode("div", null, [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("Resource Usage")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("CPU, memory, disk and network over time")]),
								_: 1
							})]), createVNode(ToggleGroup_default, {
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
							default: withCtx(() => [createVNode("div", { class: "grid gap-4 lg:grid-cols-2" }, [
								createVNode(ServerChart_default, {
									title: "CPU",
									kind: "cpu",
									range: range.value
								}, null, 8, ["range"]),
								createVNode(ServerChart_default, {
									title: "Memory",
									kind: "memory",
									range: range.value
								}, null, 8, ["range"]),
								createVNode(ServerChart_default, {
									title: "Disk",
									kind: "disk",
									range: range.value
								}, null, 8, ["range"]),
								createVNode(ServerChart_default, {
									title: "Network",
									kind: "network-in",
									range: range.value
								}, null, 8, ["range"])
							])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<div class="mt-4 grid gap-4 lg:grid-cols-2">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Server), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
												_push(` System `);
											} else return [createVNode(unref(Server), { class: "h-4 w-4 text-primary" }), createTextVNode(" System ")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx(() => [createVNode(unref(Server), { class: "h-4 w-4 text-primary" }), createTextVNode(" System ")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Hostname</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.hostname)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Operating System</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.os)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Distribution</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.distribution ?? "—")} ${ssrInterpolate(info.value.version ?? "")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Kernel</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.kernel)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Architecture</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.arch)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Timezone</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.timezone ?? "—")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Panel Version</span>`);
										_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(info.value.panelVersion)}`);
												else return [createTextVNode(toDisplayString(info.value.panelVersion), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Hostname"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.hostname), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Operating System"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.os), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Distribution"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.distribution ?? "—") + " " + toDisplayString(info.value.version ?? ""), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Kernel"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.kernel), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Architecture"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.arch), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Timezone"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.timezone ?? "—"), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Panel Version"), createVNode(Badge_default, { variant: "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(info.value.panelVersion), 1)]),
											_: 1
										})])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(Server), { class: "h-4 w-4 text-primary" }), createTextVNode(" System ")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Hostname"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.hostname), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Operating System"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.os), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Distribution"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.distribution ?? "—") + " " + toDisplayString(info.value.version ?? ""), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Kernel"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.kernel), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Architecture"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.arch), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Timezone"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.timezone ?? "—"), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Panel Version"), createVNode(Badge_default, { variant: "secondary" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(info.value.panelVersion), 1)]),
									_: 1
								})])
							]),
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
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Cpu), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
												_push(` Hardware `);
											} else return [createVNode(unref(Cpu), { class: "h-4 w-4 text-primary" }), createTextVNode(" Hardware ")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx(() => [createVNode(unref(Cpu), { class: "h-4 w-4 text-primary" }), createTextVNode(" Hardware ")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>CPU Model</span><span class="max-w-[60%] text-right font-medium"${_scopeId}>${ssrInterpolate(stats.value.cpu.model)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>CPU Cores</span><span class="font-medium"${_scopeId}>${ssrInterpolate(stats.value.cpu.cores)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>RAM</span><span class="font-medium"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.memory.total))}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Swap</span><span class="font-medium"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.swap.used))} / ${ssrInterpolate(unref(formatBytes)(stats.value.swap.total))}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Disk</span><span class="font-medium"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.disk.total))} (${ssrInterpolate(stats.value.disk.mount)})</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>GPU</span><span class="font-medium"${_scopeId}>${ssrInterpolate(info.value.gpu ?? "None detected")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Load Average</span><div class="flex gap-2"${_scopeId}><!--[-->`);
										ssrRenderList(stats.value.cpu.loadAverage, (v, i) => {
											_push(ssrRenderComponent(Badge_default, {
												key: i,
												variant: "secondary"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate([
														"1m",
														"5m",
														"15m"
													][i])}: ${ssrInterpolate(v)}`);
													else return [createTextVNode(toDisplayString([
														"1m",
														"5m",
														"15m"
													][i]) + ": " + toDisplayString(v), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]--></div></div>`);
									} else return [
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "CPU Model"), createVNode("span", { class: "max-w-[60%] text-right font-medium" }, toDisplayString(stats.value.cpu.model), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "CPU Cores"), createVNode("span", { class: "font-medium" }, toDisplayString(stats.value.cpu.cores), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "RAM"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.memory.total)), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Swap"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.swap.used)) + " / " + toDisplayString(unref(formatBytes)(stats.value.swap.total)), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Disk"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.disk.total)) + " (" + toDisplayString(stats.value.disk.mount) + ")", 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "GPU"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.gpu ?? "None detected"), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Load Average"), createVNode("div", { class: "flex gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(stats.value.cpu.loadAverage, (v, i) => {
											return openBlock(), createBlock(Badge_default, {
												key: i,
												variant: "secondary"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString([
													"1m",
													"5m",
													"15m"
												][i]) + ": " + toDisplayString(v), 1)]),
												_: 2
											}, 1024);
										}), 128))])])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(Cpu), { class: "h-4 w-4 text-primary" }), createTextVNode(" Hardware ")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "CPU Model"), createVNode("span", { class: "max-w-[60%] text-right font-medium" }, toDisplayString(stats.value.cpu.model), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "CPU Cores"), createVNode("span", { class: "font-medium" }, toDisplayString(stats.value.cpu.cores), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "RAM"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.memory.total)), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Swap"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.swap.used)) + " / " + toDisplayString(unref(formatBytes)(stats.value.swap.total)), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Disk"), createVNode("span", { class: "font-medium" }, toDisplayString(unref(formatBytes)(stats.value.disk.total)) + " (" + toDisplayString(stats.value.disk.mount) + ")", 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "GPU"), createVNode("span", { class: "font-medium" }, toDisplayString(info.value.gpu ?? "None detected"), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Load Average"), createVNode("div", { class: "flex gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(stats.value.cpu.loadAverage, (v, i) => {
									return openBlock(), createBlock(Badge_default, {
										key: i,
										variant: "secondary"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString([
											"1m",
											"5m",
											"15m"
										][i]) + ": " + toDisplayString(v), 1)]),
										_: 2
									}, 1024);
								}), 128))])])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="mt-4 grid gap-4 lg:grid-cols-2">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Network), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
												_push(` Network `);
											} else return [createVNode(unref(Network), { class: "h-4 w-4 text-primary" }), createTextVNode(" Network ")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx(() => [createVNode(unref(Network), { class: "h-4 w-4 text-primary" }), createTextVNode(" Network ")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>IPv4 Address</span><span class="font-mono font-medium"${_scopeId}>${ssrInterpolate(info.value.ip)}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>IPv6 Address</span><span class="truncate font-mono text-xs font-medium"${_scopeId}>${ssrInterpolate(info.value.ipv6 ?? "—")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Gateway</span><span class="font-mono font-medium"${_scopeId}>${ssrInterpolate(info.value.gateway ?? "—")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-between gap-4"${_scopeId}><span class="text-muted-foreground"${_scopeId}>DNS Servers</span><span class="font-mono font-medium"${_scopeId}>${ssrInterpolate((info.value.dns ?? []).join(", ") || "—")}</span></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div${_scopeId}><p class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"${_scopeId}>Interfaces</p><div class="space-y-2"${_scopeId}><!--[-->`);
										ssrRenderList(interfaces.value, (ni) => {
											_push(`<div class="flex items-center justify-between rounded-md border p-2.5"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="${ssrRenderClass([ni.state === "up" ? "bg-success" : "bg-destructive", "h-2 w-2 rounded-full"])}"${_scopeId}></span><div${_scopeId}><p class="font-medium"${_scopeId}>${ssrInterpolate(ni.name)}</p><p class="font-mono text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(ni.ip)} · ${ssrInterpolate(ni.mac)}</p></div></div><div class="text-right text-xs text-muted-foreground"${_scopeId}><p${_scopeId}>↓ ${ssrInterpolate(unref(formatBytes)(ni.rxBytes))}</p><p${_scopeId}>↑ ${ssrInterpolate(unref(formatBytes)(ni.txBytes))}</p></div></div>`);
										});
										_push(`<!--]--></div></div>`);
									} else return [
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "IPv4 Address"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString(info.value.ip), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "IPv6 Address"), createVNode("span", { class: "truncate font-mono text-xs font-medium" }, toDisplayString(info.value.ipv6 ?? "—"), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Gateway"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString(info.value.gateway ?? "—"), 1)]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "DNS Servers"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString((info.value.dns ?? []).join(", ") || "—"), 1)]),
										createVNode(Separator_default),
										createVNode("div", null, [createVNode("p", { class: "mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Interfaces"), createVNode("div", { class: "space-y-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(interfaces.value, (ni) => {
											return openBlock(), createBlock("div", {
												key: ni.name,
												class: "flex items-center justify-between rounded-md border p-2.5"
											}, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: ["h-2 w-2 rounded-full", ni.state === "up" ? "bg-success" : "bg-destructive"] }, null, 2), createVNode("div", null, [createVNode("p", { class: "font-medium" }, toDisplayString(ni.name), 1), createVNode("p", { class: "font-mono text-xs text-muted-foreground" }, toDisplayString(ni.ip) + " · " + toDisplayString(ni.mac), 1)])]), createVNode("div", { class: "text-right text-xs text-muted-foreground" }, [createVNode("p", null, "↓ " + toDisplayString(unref(formatBytes)(ni.rxBytes)), 1), createVNode("p", null, "↑ " + toDisplayString(unref(formatBytes)(ni.txBytes)), 1)])]);
										}), 128))])])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(Network), { class: "h-4 w-4 text-primary" }), createTextVNode(" Network ")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "IPv4 Address"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString(info.value.ip), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "IPv6 Address"), createVNode("span", { class: "truncate font-mono text-xs font-medium" }, toDisplayString(info.value.ipv6 ?? "—"), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "Gateway"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString(info.value.gateway ?? "—"), 1)]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-between gap-4" }, [createVNode("span", { class: "text-muted-foreground" }, "DNS Servers"), createVNode("span", { class: "font-mono font-medium" }, toDisplayString((info.value.dns ?? []).join(", ") || "—"), 1)]),
								createVNode(Separator_default),
								createVNode("div", null, [createVNode("p", { class: "mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Interfaces"), createVNode("div", { class: "space-y-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(interfaces.value, (ni) => {
									return openBlock(), createBlock("div", {
										key: ni.name,
										class: "flex items-center justify-between rounded-md border p-2.5"
									}, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: ["h-2 w-2 rounded-full", ni.state === "up" ? "bg-success" : "bg-destructive"] }, null, 2), createVNode("div", null, [createVNode("p", { class: "font-medium" }, toDisplayString(ni.name), 1), createVNode("p", { class: "font-mono text-xs text-muted-foreground" }, toDisplayString(ni.ip) + " · " + toDisplayString(ni.mac), 1)])]), createVNode("div", { class: "text-right text-xs text-muted-foreground" }, [createVNode("p", null, "↓ " + toDisplayString(unref(formatBytes)(ni.rxBytes)), 1), createVNode("p", null, "↑ " + toDisplayString(unref(formatBytes)(ni.txBytes)), 1)])]);
								}), 128))])])
							]),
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
									if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(HardDrive), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
												_push(` Storage `);
											} else return [createVNode(unref(HardDrive), { class: "h-4 w-4 text-primary" }), createTextVNode(" Storage ")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
										default: withCtx(() => [createVNode(unref(HardDrive), { class: "h-4 w-4 text-primary" }), createTextVNode(" Storage ")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-3" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(filesystems.value, (fs) => {
											_push(`<div class="rounded-md border p-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium"${_scopeId}>${ssrInterpolate(fs.filesystem)}</p><p class="text-xs text-muted-foreground"${_scopeId}>Mounted on <span class="font-mono"${_scopeId}>${ssrInterpolate(fs.mount)}</span> · ${ssrInterpolate(fs.type)}</p></div>`);
											_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(fs.percent)}%`);
													else return [createTextVNode(toDisplayString(fs.percent) + "%", 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`</div>`);
											_push(ssrRenderComponent(Progress_default, {
												class: ["mt-3 h-1.5", usageColor(fs.percent)],
												"model-value": fs.percent
											}, null, _parent, _scopeId));
											_push(`<div class="mt-2 flex justify-between text-xs text-muted-foreground"${_scopeId}><span${_scopeId}>Used: ${ssrInterpolate(unref(formatBytes)(fs.used))}</span><span${_scopeId}>Free: ${ssrInterpolate(unref(formatBytes)(fs.available))}</span><span${_scopeId}>Total: ${ssrInterpolate(unref(formatBytes)(fs.total))}</span></div></div>`);
										});
										_push(`<!--]-->`);
									} else return [(openBlock(true), createBlock(Fragment, null, renderList(filesystems.value, (fs) => {
										return openBlock(), createBlock("div", {
											key: fs.mount,
											class: "rounded-md border p-3"
										}, [
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(fs.filesystem), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, [
												createTextVNode("Mounted on "),
												createVNode("span", { class: "font-mono" }, toDisplayString(fs.mount), 1),
												createTextVNode(" · " + toDisplayString(fs.type), 1)
											])]), createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(fs.percent) + "%", 1)]),
												_: 2
											}, 1024)]),
											createVNode(Progress_default, {
												class: ["mt-3 h-1.5", usageColor(fs.percent)],
												"model-value": fs.percent
											}, null, 8, ["class", "model-value"]),
											createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
												createVNode("span", null, "Used: " + toDisplayString(unref(formatBytes)(fs.used)), 1),
												createVNode("span", null, "Free: " + toDisplayString(unref(formatBytes)(fs.available)), 1),
												createVNode("span", null, "Total: " + toDisplayString(unref(formatBytes)(fs.total)), 1)
											])
										]);
									}), 128))];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(HardDrive), { class: "h-4 w-4 text-primary" }), createTextVNode(" Storage ")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-3" }, {
							default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filesystems.value, (fs) => {
								return openBlock(), createBlock("div", {
									key: fs.mount,
									class: "rounded-md border p-3"
								}, [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(fs.filesystem), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, [
										createTextVNode("Mounted on "),
										createVNode("span", { class: "font-mono" }, toDisplayString(fs.mount), 1),
										createTextVNode(" · " + toDisplayString(fs.type), 1)
									])]), createVNode(Badge_default, { variant: "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(fs.percent) + "%", 1)]),
										_: 2
									}, 1024)]),
									createVNode(Progress_default, {
										class: ["mt-3 h-1.5", usageColor(fs.percent)],
										"model-value": fs.percent
									}, null, 8, ["class", "model-value"]),
									createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
										createVNode("span", null, "Used: " + toDisplayString(unref(formatBytes)(fs.used)), 1),
										createVNode("span", null, "Free: " + toDisplayString(unref(formatBytes)(fs.available)), 1),
										createVNode("span", null, "Total: " + toDisplayString(unref(formatBytes)(fs.total)), 1)
									])
								]);
							}), 128))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div><!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/server.vue
var _sfc_setup = server_vue_vue_type_script_setup_true_lang_default.setup;
server_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/server.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var server_default = server_vue_vue_type_script_setup_true_lang_default;

export { server_default as default };
//# sourceMappingURL=server-Bw84anwj.mjs.map
