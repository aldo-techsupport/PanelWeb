import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { u as useDns } from './useDns-HaK7nZD1.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Plus, Globe, ExternalLink } from '@lucide/vue';
import { toast } from 'vue-sonner';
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
import './modules-zpi8hKhr.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/pages/dns.vue?vue&type=script&setup=true&lang.ts
var dns_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "dns",
	__ssrInlineRender: true,
	setup(__props) {
		const { zones, loading, error, loadZones, checkPropagation } = useDns();
		const search = ref("");
		const filteredZones = computed(() => {
			if (!search.value) return zones.value;
			const q = search.value.toLowerCase();
			return zones.value.filter((z) => z.domain.toLowerCase().includes(q));
		});
		async function handleCheckPropagation(zoneId) {
			toast.info("Checking DNS propagation...", { description: "Querying nameservers" });
			await checkPropagation(zoneId);
			toast.success("Propagation check complete");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "DNS Manager",
				description: "Manage DNS zones and records"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm",
							onClick: ($event) => unref(loadZones)()
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Refresh `);
								} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, { size: "sm" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Add Zone `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Zone ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(loadZones)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"]), createVNode(Button_default, { size: "sm" }, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Zone ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(loadZones)()
			}, null, _parent));
			else {
				_push(`<!--[--><div class="mb-4">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: search.value,
					"onUpdate:modelValue": ($event) => search.value = $event,
					placeholder: "Search zones...",
					class: "max-w-sm"
				}, null, _parent));
				_push(`</div>`);
				if (unref(loading)) {
					_push(`<div class="space-y-2"><!--[-->`);
					ssrRenderList(4, (n) => {
						_push(ssrRenderComponent(Skeleton_default, {
							key: n,
							class: "h-20 w-full"
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else if (filteredZones.value.length === 0) _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(EmptyState_default, {
							title: "No DNS zones",
							description: "Add a domain to manage its DNS records."
						}, null, _parent, _scopeId));
						else return [createVNode(EmptyState_default, {
							title: "No DNS zones",
							description: "Add a domain to manage its DNS records."
						})];
					}),
					_: 1
				}, _parent));
				else _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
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
																		if (_push) _push(`Domain`);
																		else return [createTextVNode("Domain")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Provider`);
																		else return [createTextVNode("Provider")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Records`);
																		else return [createTextVNode("Records")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Nameservers`);
																		else return [createTextVNode("Nameservers")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Propagation`);
																		else return [createTextVNode("Propagation")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Updated`);
																		else return [createTextVNode("Updated")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "text-right" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Actions`);
																		else return [createTextVNode("Actions")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Domain")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Provider")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Records")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Nameservers")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Propagation")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Updated")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "text-right" }, {
																	default: withCtx(() => [createTextVNode("Actions")]),
																	_: 1
																})
															];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(TableRow_default, null, {
														default: withCtx(() => [
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Domain")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Provider")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Records")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Nameservers")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Propagation")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Updated")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "text-right" }, {
																default: withCtx(() => [createTextVNode("Actions")]),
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
														ssrRenderList(filteredZones.value, (zone) => {
															_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex items-center gap-2"${_scopeId}>`);
																		_push(ssrRenderComponent(unref(Globe), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
																		_push(ssrRenderComponent(_component_NuxtLink, {
																			to: `/dns/${zone.id}`,
																			class: "font-medium hover:underline"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(zone.domain)}`);
																				else return [createTextVNode(toDisplayString(zone.domain), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode(_component_NuxtLink, {
																		to: `/dns/${zone.id}`,
																		class: "font-medium hover:underline"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(zone.domain), 1)]),
																		_: 2
																	}, 1032, ["to"])])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, {
																		variant: "secondary",
																		class: "capitalize"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(zone.provider)}`);
																			else return [createTextVNode(toDisplayString(zone.provider), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, {
																		variant: "secondary",
																		class: "capitalize"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(zone.provider), 1)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(zone.recordCount)}`);
																	else return [createTextVNode(toDisplayString(zone.recordCount), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-xs md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(zone.nameservers.join(", "))}`);
																	else return [createTextVNode(toDisplayString(zone.nameservers.join(", ")), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(zone.propagationStatus)}`);
																			else return [createTextVNode(toDisplayString(zone.propagationStatus), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(zone.propagationStatus), 1)]),
																		_: 2
																	}, 1032, ["variant"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(new Date(zone.updatedAt).toLocaleDateString())}`);
																	else return [createTextVNode(toDisplayString(new Date(zone.updatedAt).toLocaleDateString()), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex justify-end gap-1"${_scopeId}>`);
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			title: "Check propagation",
																			onClick: ($event) => handleCheckPropagation(zone.id)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
																				else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					title: "Manage records"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(ssrRenderComponent(unref(ExternalLink), { class: "h-4 w-4" }, null, _parent, _scopeId));
																						else return [createVNode(unref(ExternalLink), { class: "h-4 w-4" })];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																				else return [createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					title: "Manage records"
																				}, {
																					default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
																					_: 1
																				})];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		title: "Check propagation",
																		onClick: ($event) => handleCheckPropagation(zone.id)
																	}, {
																		default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																		_: 1
																	}, 8, ["onClick"]), createVNode(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
																		default: withCtx(() => [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			title: "Manage records"
																		}, {
																			default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
																			_: 1
																		})]),
																		_: 1
																	}, 8, ["to"])])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(filteredZones.value, (zone) => {
														return openBlock(), createBlock("tr", {
															key: zone.id,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode(_component_NuxtLink, {
																	to: `/dns/${zone.id}`,
																	class: "font-medium hover:underline"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(zone.domain), 1)]),
																	_: 2
																}, 1032, ["to"])])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, {
																	variant: "secondary",
																	class: "capitalize"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(zone.provider), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createTextVNode(toDisplayString(zone.recordCount), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden font-mono text-xs md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(zone.nameservers.join(", ")), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(zone.propagationStatus), 1)]),
																	_: 2
																}, 1032, ["variant"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(new Date(zone.updatedAt).toLocaleDateString()), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: "Check propagation",
																	onClick: ($event) => handleCheckPropagation(zone.id)
																}, {
																	default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																	_: 1
																}, 8, ["onClick"]), createVNode(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
																	default: withCtx(() => [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		title: "Manage records"
																	}, {
																		default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
																		_: 1
																	})]),
																	_: 1
																}, 8, ["to"])])]),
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
														default: withCtx(() => [createTextVNode("Domain")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Provider")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Records")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Nameservers")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Propagation")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Updated")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "text-right" }, {
														default: withCtx(() => [createTextVNode("Actions")]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										}), createVNode(TableBody_default, null, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredZones.value, (zone) => {
												return openBlock(), createBlock("tr", {
													key: zone.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode(_component_NuxtLink, {
															to: `/dns/${zone.id}`,
															class: "font-medium hover:underline"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(zone.domain), 1)]),
															_: 2
														}, 1032, ["to"])])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, {
															variant: "secondary",
															class: "capitalize"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(zone.provider), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(zone.recordCount), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden font-mono text-xs md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(zone.nameservers.join(", ")), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(zone.propagationStatus), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(new Date(zone.updatedAt).toLocaleDateString()), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															title: "Check propagation",
															onClick: ($event) => handleCheckPropagation(zone.id)
														}, {
															default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
															_: 1
														}, 8, ["onClick"]), createVNode(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
															default: withCtx(() => [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																title: "Manage records"
															}, {
																default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
																_: 1
															})]),
															_: 1
														}, 8, ["to"])])]),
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
													default: withCtx(() => [createTextVNode("Domain")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Provider")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Records")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Nameservers")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Propagation")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Updated")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "text-right" }, {
													default: withCtx(() => [createTextVNode("Actions")]),
													_: 1
												})
											]),
											_: 1
										})]),
										_: 1
									}), createVNode(TableBody_default, null, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredZones.value, (zone) => {
											return openBlock(), createBlock("tr", {
												key: zone.id,
												class: "transition-colors hover:bg-muted/50"
											}, [
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode(_component_NuxtLink, {
														to: `/dns/${zone.id}`,
														class: "font-medium hover:underline"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(zone.domain), 1)]),
														_: 2
													}, 1032, ["to"])])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "secondary",
														class: "capitalize"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(zone.provider), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(zone.recordCount), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden font-mono text-xs md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(zone.nameservers.join(", ")), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(zone.propagationStatus), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(new Date(zone.updatedAt).toLocaleDateString()), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: "Check propagation",
														onClick: ($event) => handleCheckPropagation(zone.id)
													}, {
														default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
														_: 1
													}, 8, ["onClick"]), createVNode(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															title: "Manage records"
														}, {
															default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
															_: 1
														})]),
														_: 1
													}, 8, ["to"])])]),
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
						else return [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
							default: withCtx(() => [createVNode(Table_default, null, {
								default: withCtx(() => [createVNode(TableHeader_default, null, {
									default: withCtx(() => [createVNode(TableRow_default, null, {
										default: withCtx(() => [
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Domain")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Provider")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Records")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Nameservers")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Propagation")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Updated")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "text-right" }, {
												default: withCtx(() => [createTextVNode("Actions")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(TableBody_default, null, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredZones.value, (zone) => {
										return openBlock(), createBlock("tr", {
											key: zone.id,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-primary" }), createVNode(_component_NuxtLink, {
													to: `/dns/${zone.id}`,
													class: "font-medium hover:underline"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(zone.domain), 1)]),
													_: 2
												}, 1032, ["to"])])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "secondary",
													class: "capitalize"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(zone.provider), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createTextVNode(toDisplayString(zone.recordCount), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden font-mono text-xs md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(zone.nameservers.join(", ")), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: zone.propagationStatus === "propagated" ? "success" : "warning" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(zone.propagationStatus), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(new Date(zone.updatedAt).toLocaleDateString()), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													title: "Check propagation",
													onClick: ($event) => handleCheckPropagation(zone.id)
												}, {
													default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
													_: 1
												}, 8, ["onClick"]), createVNode(_component_NuxtLink, { to: `/dns/${zone.id}` }, {
													default: withCtx(() => [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: "Manage records"
													}, {
														default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-4 w-4" })]),
														_: 1
													})]),
													_: 1
												}, 8, ["to"])])]),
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
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/dns.vue
var _sfc_setup = dns_vue_vue_type_script_setup_true_lang_default.setup;
dns_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dns.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var dns_default = dns_vue_vue_type_script_setup_true_lang_default;

export { dns_default as default };
//# sourceMappingURL=dns-sTj84Nz1.mjs.map
