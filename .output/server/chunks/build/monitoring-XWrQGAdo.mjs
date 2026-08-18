import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { u as useServer } from './useServer-BrIoPiap.mjs';
import { defineComponent, ref, resolveComponent, withCtx, unref, createVNode, createTextVNode, toDisplayString, isRef, openBlock, createBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { Activity, Cpu, HardDrive } from '@lucide/vue';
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
import './server-BpZ3RTHE.mjs';
import './helpers-DOEFHo2z.mjs';
import './api-0DQVgFcn.mjs';

//#region app/pages/monitoring.vue?vue&type=script&setup=true&lang.ts
var monitoring_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "monitoring",
	__ssrInlineRender: true,
	setup(__props) {
		const { stats, loading, refresh } = useServer();
		const range = ref("1h");
		const cpuHistory = [
			5,
			8,
			12,
			15,
			20,
			18,
			25,
			30,
			28,
			35,
			40,
			38,
			42,
			35
		];
		const memoryHistory = [
			40,
			42,
			45,
			48,
			50,
			52,
			55,
			58,
			60,
			62,
			65,
			68,
			66,
			64
		];
		Math.max(...cpuHistory);
		Math.max(...memoryHistory);
		function getChartPath(data, width, height) {
			if (!data.length) return "";
			const step = width / (data.length - 1);
			return data.map((v, i) => `${i * step},${height - v / max(maxData) * height}`).join(" ");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_LayoutDashboard = resolveComponent("LayoutDashboard");
			const _component_NetworkWind = resolveComponent("NetworkWind");
			const _component_CardHeader = resolveComponent("CardHeader");
			const _component_CardTitle = resolveComponent("CardTitle");
			const _component_SelectValue = resolveComponent("SelectValue");
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Monitoring",
				description: "Real-time server performance monitoring"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(refresh)()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(Activity), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Refresh `);
							} else return [createVNode(unref(Activity), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(refresh)()
					}, {
						default: withCtx(() => [createVNode(unref(Activity), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) {
				_push(`<div class="grid gap-4 md:grid-cols-4"><!--[-->`);
				ssrRenderList(4, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-28 rounded-md"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else {
				_push(`<div class="grid gap-4 md:grid-cols-4">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-3"${_scopeId}><div class="rounded-full bg-primary/10 p-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Cpu), { class: "h-5 w-5 text-primary" }, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>CPU Usage</p><p class="text-xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.cpu)}</p></div></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-primary/10 p-2" }, [createVNode(unref(Cpu), { class: "h-5 w-5 text-primary" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "CPU Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.cpu), 1)])])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-primary/10 p-2" }, [createVNode(unref(Cpu), { class: "h-5 w-5 text-primary" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "CPU Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.cpu), 1)])])]),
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
									_push(`<div class="flex items-center gap-3"${_scopeId}><div class="rounded-full bg-blue-500/10 p-2"${_scopeId}>`);
									_push(ssrRenderComponent(_component_LayoutDashboard, { class: "h-5 w-5 text-blue-500" }, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>RAM Usage</p><p class="text-xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.ram)}GB</p></div></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-blue-500/10 p-2" }, [createVNode(_component_LayoutDashboard, { class: "h-5 w-5 text-blue-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "RAM Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.ram) + "GB", 1)])])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-blue-500/10 p-2" }, [createVNode(_component_LayoutDashboard, { class: "h-5 w-5 text-blue-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "RAM Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.ram) + "GB", 1)])])]),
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
									_push(`<div class="flex items-center gap-3"${_scopeId}><div class="rounded-full bg-green-500/10 p-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(HardDrive), { class: "h-5 w-5 text-green-500" }, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Disk Usage</p><p class="text-xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.disk)}%</p></div></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-green-500/10 p-2" }, [createVNode(unref(HardDrive), { class: "h-5 w-5 text-green-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Disk Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.disk) + "%", 1)])])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-green-500/10 p-2" }, [createVNode(unref(HardDrive), { class: "h-5 w-5 text-green-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Disk Usage"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.disk) + "%", 1)])])]),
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
									_push(`<div class="flex items-center gap-3"${_scopeId}><div class="rounded-full bg-purple-500/10 p-2"${_scopeId}>`);
									_push(ssrRenderComponent(_component_NetworkWind, { class: "h-5 w-5 text-purple-500" }, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Load Avg</p><p class="text-xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats)?.load)}</p></div></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-purple-500/10 p-2" }, [createVNode(_component_NetworkWind, { class: "h-5 w-5 text-purple-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Load Avg"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.load), 1)])])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-3" }, [createVNode("div", { class: "rounded-full bg-purple-500/10 p-2" }, [createVNode(_component_NetworkWind, { class: "h-5 w-5 text-purple-500" })]), createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Load Avg"), createVNode("p", { class: "text-xl font-semibold" }, toDisplayString(unref(stats)?.load), 1)])])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`<div class="mt-4 grid gap-4 lg:grid-cols-2">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_CardHeader, { class: "pb-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}>`);
									_push(ssrRenderComponent(_component_CardTitle, { class: "text-base" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`CPU Usage`);
											else return [createTextVNode("CPU Usage")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										modelValue: unref(range),
										"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(SelectTrigger_default, { class: "w-24" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_SelectValue, null, null, _parent, _scopeId));
														else return [createVNode(_component_SelectValue)];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(SelectItem_default, { value: "1h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`1h`);
																	else return [createTextVNode("1h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "6h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`6h`);
																	else return [createTextVNode("6h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "24h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`24h`);
																	else return [createTextVNode("24h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "7d" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`7d`);
																	else return [createTextVNode("7d")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(SelectItem_default, { value: "1h" }, {
																default: withCtx(() => [createTextVNode("1h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "6h" }, {
																default: withCtx(() => [createTextVNode("6h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "24h" }, {
																default: withCtx(() => [createTextVNode("24h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "7d" }, {
																default: withCtx(() => [createTextVNode("7d")]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, { class: "w-24" }, {
												default: withCtx(() => [createVNode(_component_SelectValue)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
													createVNode(SelectItem_default, { value: "1h" }, {
														default: withCtx(() => [createTextVNode("1h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "6h" }, {
														default: withCtx(() => [createTextVNode("6h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "24h" }, {
														default: withCtx(() => [createTextVNode("24h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "7d" }, {
														default: withCtx(() => [createTextVNode("7d")]),
														_: 1
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode(_component_CardTitle, { class: "text-base" }, {
									default: withCtx(() => [createTextVNode("CPU Usage")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: unref(range),
									"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-24" }, {
										default: withCtx(() => [createVNode(_component_SelectValue)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "1h" }, {
												default: withCtx(() => [createTextVNode("1h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "6h" }, {
												default: withCtx(() => [createTextVNode("6h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "24h" }, {
												default: withCtx(() => [createTextVNode("24h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "7d" }, {
												default: withCtx(() => [createTextVNode("7d")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<div class="relative h-48 w-full overflow-hidden"${_scopeId}><svg class="h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none"${_scopeId}><defs${_scopeId}><linearGradient id="cpGrad" x1="0" y1="0" x2="0" y2="1"${_scopeId}><stop offset="0%" stop-color="#94a3b8" stop-opacity="0.3"${_scopeId}></stop><stop offset="100%" stop-color="#94a3b8" stop-opacity="0"${_scopeId}></stop></linearGradient></defs><polygon fill="url(#cpGrad)"${ssrRenderAttr("points", `${getChartPath(cpuHistory, 400, 200)},400,200'`)}${_scopeId}></polygon><polyline fill="none" stroke="#94a3b8"${ssrRenderAttr("stroke-width", 2)}${ssrRenderAttr("points", getChartPath(cpuHistory, 400, 200))}${_scopeId}></polyline></svg><div class="absolute right-4 top-4 text-sm font-semibold"${_scopeId}>${ssrInterpolate(cpuHistory[cpuHistory.length - 1])}% </div></div>`);
								else return [createVNode("div", { class: "relative h-48 w-full overflow-hidden" }, [(openBlock(), createBlock("svg", {
									class: "h-full w-full",
									viewBox: "0 0 400 200",
									preserveAspectRatio: "none"
								}, [
									createVNode("defs", null, [createVNode("linearGradient", {
										id: "cpGrad",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1"
									}, [createVNode("stop", {
										offset: "0%",
										"stop-color": "#94a3b8",
										"stop-opacity": "0.3"
									}), createVNode("stop", {
										offset: "100%",
										"stop-color": "#94a3b8",
										"stop-opacity": "0"
									})])]),
									createVNode("polygon", {
										fill: "url(#cpGrad)",
										points: `${getChartPath(cpuHistory, 400, 200)},400,200'`
									}, null, 8, ["points"]),
									createVNode("polyline", {
										fill: "none",
										stroke: "#94a3b8",
										"stroke-width": 2,
										points: getChartPath(cpuHistory, 400, 200)
									}, null, 8, ["points"])
								])), createVNode("div", { class: "absolute right-4 top-4 text-sm font-semibold" }, toDisplayString(cpuHistory[cpuHistory.length - 1]) + "% ", 1)])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_CardHeader, { class: "pb-3" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode(_component_CardTitle, { class: "text-base" }, {
							default: withCtx(() => [createTextVNode("CPU Usage")]),
							_: 1
						}), createVNode(Select_default, {
							modelValue: unref(range),
							"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
						}, {
							default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-24" }, {
								default: withCtx(() => [createVNode(_component_SelectValue)]),
								_: 1
							}), createVNode(SelectContent_default, null, {
								default: withCtx(() => [
									createVNode(SelectItem_default, { value: "1h" }, {
										default: withCtx(() => [createTextVNode("1h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "6h" }, {
										default: withCtx(() => [createTextVNode("6h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "24h" }, {
										default: withCtx(() => [createTextVNode("24h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "7d" }, {
										default: withCtx(() => [createTextVNode("7d")]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])])]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("div", { class: "relative h-48 w-full overflow-hidden" }, [(openBlock(), createBlock("svg", {
							class: "h-full w-full",
							viewBox: "0 0 400 200",
							preserveAspectRatio: "none"
						}, [
							createVNode("defs", null, [createVNode("linearGradient", {
								id: "cpGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1"
							}, [createVNode("stop", {
								offset: "0%",
								"stop-color": "#94a3b8",
								"stop-opacity": "0.3"
							}), createVNode("stop", {
								offset: "100%",
								"stop-color": "#94a3b8",
								"stop-opacity": "0"
							})])]),
							createVNode("polygon", {
								fill: "url(#cpGrad)",
								points: `${getChartPath(cpuHistory, 400, 200)},400,200'`
							}, null, 8, ["points"]),
							createVNode("polyline", {
								fill: "none",
								stroke: "#94a3b8",
								"stroke-width": 2,
								points: getChartPath(cpuHistory, 400, 200)
							}, null, 8, ["points"])
						])), createVNode("div", { class: "absolute right-4 top-4 text-sm font-semibold" }, toDisplayString(cpuHistory[cpuHistory.length - 1]) + "% ", 1)])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_CardHeader, { class: "pb-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between"${_scopeId}>`);
									_push(ssrRenderComponent(_component_CardTitle, { class: "text-base" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Memory Usage`);
											else return [createTextVNode("Memory Usage")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										modelValue: unref(range),
										"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(SelectTrigger_default, { class: "w-24" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(_component_SelectValue, null, null, _parent, _scopeId));
														else return [createVNode(_component_SelectValue)];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(SelectItem_default, { value: "1h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`1h`);
																	else return [createTextVNode("1h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "6h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`6h`);
																	else return [createTextVNode("6h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "24h" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`24h`);
																	else return [createTextVNode("24h")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "7d" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`7d`);
																	else return [createTextVNode("7d")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(SelectItem_default, { value: "1h" }, {
																default: withCtx(() => [createTextVNode("1h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "6h" }, {
																default: withCtx(() => [createTextVNode("6h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "24h" }, {
																default: withCtx(() => [createTextVNode("24h")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "7d" }, {
																default: withCtx(() => [createTextVNode("7d")]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, { class: "w-24" }, {
												default: withCtx(() => [createVNode(_component_SelectValue)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
													createVNode(SelectItem_default, { value: "1h" }, {
														default: withCtx(() => [createTextVNode("1h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "6h" }, {
														default: withCtx(() => [createTextVNode("6h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "24h" }, {
														default: withCtx(() => [createTextVNode("24h")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "7d" }, {
														default: withCtx(() => [createTextVNode("7d")]),
														_: 1
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode(_component_CardTitle, { class: "text-base" }, {
									default: withCtx(() => [createTextVNode("Memory Usage")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: unref(range),
									"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-24" }, {
										default: withCtx(() => [createVNode(_component_SelectValue)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "1h" }, {
												default: withCtx(() => [createTextVNode("1h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "6h" }, {
												default: withCtx(() => [createTextVNode("6h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "24h" }, {
												default: withCtx(() => [createTextVNode("24h")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "7d" }, {
												default: withCtx(() => [createTextVNode("7d")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<div class="relative h-48 w-full overflow-hidden"${_scopeId}><svg class="h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none"${_scopeId}><defs${_scopeId}><linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1"${_scopeId}><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.3"${_scopeId}></stop><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"${_scopeId}></stop></linearGradient></defs><polygon fill="url(#memGrad)"${ssrRenderAttr("points", `${getChartPath(memoryHistory, 400, 200)},400,200'`)}${_scopeId}></polygon><polyline fill="none" stroke="#3b82f6"${ssrRenderAttr("stroke-width", 2)}${ssrRenderAttr("points", getChartPath(memoryHistory, 400, 200))}${_scopeId}></polyline></svg><div class="absolute right-4 top-4 text-sm font-semibold"${_scopeId}>${ssrInterpolate(memoryHistory[memoryHistory.length - 1])}% </div></div>`);
								else return [createVNode("div", { class: "relative h-48 w-full overflow-hidden" }, [(openBlock(), createBlock("svg", {
									class: "h-full w-full",
									viewBox: "0 0 400 200",
									preserveAspectRatio: "none"
								}, [
									createVNode("defs", null, [createVNode("linearGradient", {
										id: "memGrad",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1"
									}, [createVNode("stop", {
										offset: "0%",
										"stop-color": "#3b82f6",
										"stop-opacity": "0.3"
									}), createVNode("stop", {
										offset: "100%",
										"stop-color": "#3b82f6",
										"stop-opacity": "0"
									})])]),
									createVNode("polygon", {
										fill: "url(#memGrad)",
										points: `${getChartPath(memoryHistory, 400, 200)},400,200'`
									}, null, 8, ["points"]),
									createVNode("polyline", {
										fill: "none",
										stroke: "#3b82f6",
										"stroke-width": 2,
										points: getChartPath(memoryHistory, 400, 200)
									}, null, 8, ["points"])
								])), createVNode("div", { class: "absolute right-4 top-4 text-sm font-semibold" }, toDisplayString(memoryHistory[memoryHistory.length - 1]) + "% ", 1)])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_CardHeader, { class: "pb-3" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode(_component_CardTitle, { class: "text-base" }, {
							default: withCtx(() => [createTextVNode("Memory Usage")]),
							_: 1
						}), createVNode(Select_default, {
							modelValue: unref(range),
							"onUpdate:modelValue": [($event) => isRef(range) ? range.value = $event : null, () => {}]
						}, {
							default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-24" }, {
								default: withCtx(() => [createVNode(_component_SelectValue)]),
								_: 1
							}), createVNode(SelectContent_default, null, {
								default: withCtx(() => [
									createVNode(SelectItem_default, { value: "1h" }, {
										default: withCtx(() => [createTextVNode("1h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "6h" }, {
										default: withCtx(() => [createTextVNode("6h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "24h" }, {
										default: withCtx(() => [createTextVNode("24h")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "7d" }, {
										default: withCtx(() => [createTextVNode("7d")]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])])]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("div", { class: "relative h-48 w-full overflow-hidden" }, [(openBlock(), createBlock("svg", {
							class: "h-full w-full",
							viewBox: "0 0 400 200",
							preserveAspectRatio: "none"
						}, [
							createVNode("defs", null, [createVNode("linearGradient", {
								id: "memGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1"
							}, [createVNode("stop", {
								offset: "0%",
								"stop-color": "#3b82f6",
								"stop-opacity": "0.3"
							}), createVNode("stop", {
								offset: "100%",
								"stop-color": "#3b82f6",
								"stop-opacity": "0"
							})])]),
							createVNode("polygon", {
								fill: "url(#memGrad)",
								points: `${getChartPath(memoryHistory, 400, 200)},400,200'`
							}, null, 8, ["points"]),
							createVNode("polyline", {
								fill: "none",
								stroke: "#3b82f6",
								"stroke-width": 2,
								points: getChartPath(memoryHistory, 400, 200)
							}, null, 8, ["points"])
						])), createVNode("div", { class: "absolute right-4 top-4 text-sm font-semibold" }, toDisplayString(memoryHistory[memoryHistory.length - 1]) + "% ", 1)])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><!--[-->`);
			ssrRenderList(4, (n) => {
				_push(ssrRenderComponent(Skeleton_default, {
					key: `sk-${n}`,
					style: unref(loading) ? null : { display: "none" },
					class: "h-24 rounded-md"
				}, null, _parent));
			});
			_push(`<!--]--></div>`);
		};
	}
});
//#endregion
//#region app/pages/monitoring.vue
var _sfc_setup = monitoring_vue_vue_type_script_setup_true_lang_default.setup;
monitoring_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/monitoring.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var monitoring_default = monitoring_vue_vue_type_script_setup_true_lang_default;

export { monitoring_default as default };
//# sourceMappingURL=monitoring-XWrQGAdo.mjs.map
