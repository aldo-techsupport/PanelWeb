import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { s as securityManager } from './securityManager-qf3ToDzk.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, withKeys, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { RefreshCw, Shield, Ban } from '@lucide/vue';
import { toast } from 'vue-sonner';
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
import '@vueuse/core';
import './api-0DQVgFcn.mjs';
import './core-Cw8b6um2.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/pages/fail2ban.vue?vue&type=script&setup=true&lang.ts
var fail2ban_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "fail2ban",
	__ssrInlineRender: true,
	setup(__props) {
		const status = ref(null);
		const loading = ref(true);
		const banIpInput = ref("");
		async function load() {
			loading.value = true;
			try {
				status.value = await securityManager.getFail2Ban();
			} finally {
				loading.value = false;
			}
		}
		async function toggleJail(jailId) {
			await securityManager.toggleJail(jailId);
			await load();
		}
		async function banIp() {
			const ip = banIpInput.value.trim();
			if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
				toast.error("Invalid IP address");
				return;
			}
			await securityManager.banIp(ip);
			banIpInput.value = "";
			toast.success(`IP ${ip} banned`);
			await load();
		}
		function formatSeconds(s) {
			if (s >= 3600) return `${Math.round(s / 3600)}h`;
			if (s >= 60) return `${Math.round(s / 60)}m`;
			return `${s}s`;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Fail2Ban",
				description: "Intrusion prevention and IP banning"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => load()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Reload `);
							} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Reload ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => load()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Reload ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (loading.value) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Skeleton_default, { class: "h-24 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (status.value) {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(Card_default, { class: "mb-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex flex-wrap items-center justify-between gap-4 p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-4"${_scopeId}><div class="${ssrRenderClass([status.value.enabled ? "bg-success/10" : "bg-destructive/10", "flex h-12 w-12 items-center justify-center rounded-full"])}"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Shield), { class: ["h-6 w-6", status.value.enabled ? "text-success" : "text-destructive"] }, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-lg font-semibold"${_scopeId}>Fail2Ban ${ssrInterpolate(status.value.enabled ? "Active" : "Inactive")}</p><p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(status.value.jails.length)} jails · ${ssrInterpolate(status.value.bannedIPs)} banned IPs</p></div></div><div class="flex items-center gap-3"${_scopeId}>`);
									_push(ssrRenderComponent(Input_default, {
										modelValue: banIpInput.value,
										"onUpdate:modelValue": ($event) => banIpInput.value = $event,
										placeholder: "IP to ban, e.g. 45.133.1.1",
										class: "w-56 font-mono",
										onKeyup: banIp
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, { onClick: banIp }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Ban), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Ban IP `);
											} else return [createVNode(unref(Ban), { class: "h-4 w-4" }), createTextVNode(" Ban IP ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("div", { class: ["flex h-12 w-12 items-center justify-center rounded-full", status.value.enabled ? "bg-success/10" : "bg-destructive/10"] }, [createVNode(unref(Shield), { class: ["h-6 w-6", status.value.enabled ? "text-success" : "text-destructive"] }, null, 8, ["class"])], 2), createVNode("div", null, [createVNode("p", { class: "text-lg font-semibold" }, "Fail2Ban " + toDisplayString(status.value.enabled ? "Active" : "Inactive"), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(status.value.jails.length) + " jails · " + toDisplayString(status.value.bannedIPs) + " banned IPs", 1)])]), createVNode("div", { class: "flex items-center gap-3" }, [createVNode(Input_default, {
									modelValue: banIpInput.value,
									"onUpdate:modelValue": ($event) => banIpInput.value = $event,
									placeholder: "IP to ban, e.g. 45.133.1.1",
									class: "w-56 font-mono",
									onKeyup: withKeys(banIp, ["enter"])
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, { onClick: banIp }, {
									default: withCtx(() => [createVNode(unref(Ban), { class: "h-4 w-4" }), createTextVNode(" Ban IP ")]),
									_: 1
								})])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "flex flex-wrap items-center justify-between gap-4 p-5" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("div", { class: ["flex h-12 w-12 items-center justify-center rounded-full", status.value.enabled ? "bg-success/10" : "bg-destructive/10"] }, [createVNode(unref(Shield), { class: ["h-6 w-6", status.value.enabled ? "text-success" : "text-destructive"] }, null, 8, ["class"])], 2), createVNode("div", null, [createVNode("p", { class: "text-lg font-semibold" }, "Fail2Ban " + toDisplayString(status.value.enabled ? "Active" : "Inactive"), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(status.value.jails.length) + " jails · " + toDisplayString(status.value.bannedIPs) + " banned IPs", 1)])]), createVNode("div", { class: "flex items-center gap-3" }, [createVNode(Input_default, {
								modelValue: banIpInput.value,
								"onUpdate:modelValue": ($event) => banIpInput.value = $event,
								placeholder: "IP to ban, e.g. 45.133.1.1",
								class: "w-56 font-mono",
								onKeyup: withKeys(banIp, ["enter"])
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, { onClick: banIp }, {
								default: withCtx(() => [createVNode(unref(Ban), { class: "h-4 w-4" }), createTextVNode(" Ban IP ")]),
								_: 1
							})])]),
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
									if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Jails`);
											else return [createTextVNode("Jails")];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("Jails")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Table_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(TableHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(TableRow_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(TableHead_default, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Jail`);
																			else return [createTextVNode("Jail")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Status`);
																			else return [createTextVNode("Status")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Banned`);
																			else return [createTextVNode("Banned")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Max Retry`);
																			else return [createTextVNode("Max Retry")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Find Time`);
																			else return [createTextVNode("Find Time")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Ban Time`);
																			else return [createTextVNode("Ban Time")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(TableHead_default, { class: "text-right" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`Enabled`);
																			else return [createTextVNode("Enabled")];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																} else return [
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Jail")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Status")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Banned")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Max Retry")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Find Time")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Ban Time")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "text-right" }, {
																		default: withCtx(() => [createTextVNode("Enabled")]),
																		_: 1
																	})
																];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(TableRow_default, null, {
															default: withCtx(() => [
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Jail")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Status")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Banned")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Max Retry")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Find Time")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Ban Time")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "text-right" }, {
																	default: withCtx(() => [createTextVNode("Enabled")]),
																	_: 1
																})
															]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(TableBody_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<!--[-->`);
															ssrRenderList(status.value.jails, (jail) => {
																_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(jail.name)}`);
																		else return [createTextVNode(toDisplayString(jail.name), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, _parent, _scopeId));
																		else return [createVNode(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, 8, ["status"])];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(jail.banned)}`);
																				else return [createTextVNode(toDisplayString(jail.banned), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else return [createVNode(Badge_default, { variant: "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(jail.banned), 1)]),
																			_: 2
																		}, 1024)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(jail.maxRetry)}`);
																		else return [createTextVNode(toDisplayString(jail.maxRetry), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(formatSeconds(jail.findTime))}`);
																		else return [createTextVNode(toDisplayString(formatSeconds(jail.findTime)), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(formatSeconds(jail.banTime))}`);
																		else return [createTextVNode(toDisplayString(formatSeconds(jail.banTime)), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(Switch_default, {
																			checked: jail.enabled,
																			"onUpdate:checked": ($event) => toggleJail(jail.id)
																		}, null, _parent, _scopeId));
																		else return [createVNode(Switch_default, {
																			checked: jail.enabled,
																			"onUpdate:checked": ($event) => toggleJail(jail.id)
																		}, null, 8, ["checked", "onUpdate:checked"])];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(`</tr>`);
															});
															_push(`<!--]-->`);
														} else return [(openBlock(true), createBlock(Fragment, null, renderList(status.value.jails, (jail) => {
															return openBlock(), createBlock("tr", {
																key: jail.id,
																class: "transition-colors hover:bg-muted/50"
															}, [
																createVNode(TableCell_default, { class: "font-medium" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(jail.name), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, 8, ["status"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(jail.banned), 1)]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(jail.maxRetry), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.findTime)), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.banTime)), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "text-right" }, {
																	default: withCtx(() => [createVNode(Switch_default, {
																		checked: jail.enabled,
																		"onUpdate:checked": ($event) => toggleJail(jail.id)
																	}, null, 8, ["checked", "onUpdate:checked"])]),
																	_: 2
																}, 1024)
															]);
														}), 128))];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Jail")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Status")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Banned")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Max Retry")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Find Time")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Ban Time")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "text-right" }, {
															default: withCtx(() => [createTextVNode("Enabled")]),
															_: 1
														})
													]),
													_: 1
												})]),
												_: 1
											}), createVNode(TableBody_default, null, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(status.value.jails, (jail) => {
													return openBlock(), createBlock("tr", {
														key: jail.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, { class: "font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(jail.name), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, 8, ["status"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(jail.banned), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(jail.maxRetry), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.findTime)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.banTime)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(Switch_default, {
																checked: jail.enabled,
																"onUpdate:checked": ($event) => toggleJail(jail.id)
															}, null, 8, ["checked", "onUpdate:checked"])]),
															_: 2
														}, 1024)
													]);
												}), 128))]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Table_default, null, {
										default: withCtx(() => [createVNode(TableHeader_default, null, {
											default: withCtx(() => [createVNode(TableRow_default, null, {
												default: withCtx(() => [
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Jail")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Status")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Banned")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Max Retry")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Find Time")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Ban Time")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "text-right" }, {
														default: withCtx(() => [createTextVNode("Enabled")]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										}), createVNode(TableBody_default, null, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(status.value.jails, (jail) => {
												return openBlock(), createBlock("tr", {
													key: jail.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, { class: "font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(jail.name), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, 8, ["status"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(jail.banned), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(jail.maxRetry), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.findTime)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.banTime)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Switch_default, {
															checked: jail.enabled,
															"onUpdate:checked": ($event) => toggleJail(jail.id)
														}, null, 8, ["checked", "onUpdate:checked"])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("Jails")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
							default: withCtx(() => [createVNode(Table_default, null, {
								default: withCtx(() => [createVNode(TableHeader_default, null, {
									default: withCtx(() => [createVNode(TableRow_default, null, {
										default: withCtx(() => [
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Jail")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Banned")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Max Retry")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Find Time")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Ban Time")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "text-right" }, {
												default: withCtx(() => [createTextVNode("Enabled")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(TableBody_default, null, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(status.value.jails, (jail) => {
										return openBlock(), createBlock("tr", {
											key: jail.id,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(jail.name), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(StatusBadge_default, { status: jail.enabled ? "running" : "stopped" }, null, 8, ["status"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(jail.banned), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(jail.maxRetry), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.findTime)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(formatSeconds(jail.banTime)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode(Switch_default, {
													checked: jail.enabled,
													"onUpdate:checked": ($event) => toggleJail(jail.id)
												}, null, 8, ["checked", "onUpdate:checked"])]),
												_: 2
											}, 1024)
										]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/fail2ban.vue
var _sfc_setup = fail2ban_vue_vue_type_script_setup_true_lang_default.setup;
fail2ban_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/fail2ban.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var fail2ban_default = fail2ban_vue_vue_type_script_setup_true_lang_default;

export { fail2ban_default as default };
//# sourceMappingURL=fail2ban-BUF86x3U.mjs.map
