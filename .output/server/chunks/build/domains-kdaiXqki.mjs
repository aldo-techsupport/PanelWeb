import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { m as mockMutation, c as clone, a as mockResult } from './api-0DQVgFcn.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { D as DialogDescription_default } from './DialogDescription-B0TG9Rtm.mjs';
import { d as domains } from './core-Cw8b6um2.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Plus, ExternalLink, Trash2 } from '@lucide/vue';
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
import './helpers-DOEFHo2z.mjs';

//#region app/services/domainManager.ts
var state = { domains: clone(domains()) };
/**
* Domain manager service.
* Flask mapping later: GET/POST /api/domains, DELETE /api/domains/:id
*/
var domainManager = {
	list() {
		return mockResult(() => clone(state.domains));
	},
	create(input) {
		return mockMutation(() => {
			const newDomain = {
				id: `dom_${Date.now()}`,
				type: input.type || "domain",
				name: input.name,
				aliasOf: input.aliasOf,
				ssl: "none",
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.domains.unshift(newDomain);
			return clone(newDomain);
		}, 500);
	},
	delete(id) {
		return mockMutation(() => {
			const idx = state.domains.findIndex((d) => d.id === id);
			if (idx !== -1) state.domains.splice(idx, 1);
			return null;
		}, 400);
	}
};
//#endregion
//#region app/composables/useDomains.ts
function useDomains() {
	const domains = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const filteredDomains = computed(() => domains.value);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			domains.value = await domainManager.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load domains";
		} finally {
			loading.value = false;
		}
	}
	async function createDomain(input) {
		try {
			await domainManager.create(input);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to create domain";
			return false;
		}
	}
	async function deleteDomain(id) {
		try {
			await domainManager.delete(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to delete domain";
			return false;
		}
	}
	return {
		domains,
		filteredDomains,
		loading,
		error,
		reload: load,
		createDomain,
		deleteDomain
	};
}
//#endregion
//#region app/pages/domains.vue?vue&type=script&setup=true&lang.ts
var domains_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "domains",
	__ssrInlineRender: true,
	setup(__props) {
		const { domains, loading, error, reload, createDomain, deleteDomain } = useDomains();
		const openCreateDialog = ref(false);
		const domainName = ref("");
		const domainAliasOf = ref("");
		const domainType = ref("domain");
		async function handleCreate() {
			if (!domainName.value) return;
			await createDomain({
				name: domainName.value,
				type: domainType.value,
				aliasOf: domainType.value === "alias" ? domainAliasOf.value : void 0
			});
			openCreateDialog.value = false;
			domainName.value = "";
			domainAliasOf.value = "";
		}
		async function handleDelete(id) {
			if (confirm("Are you sure you want to delete this domain?")) await deleteDomain(id);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Domains",
				description: "Manage websites, subdomains and redirects"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Add Domain `);
							} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(reload)()
			}, null, _parent));
			else _push(ssrRenderComponent(Card_default, { class: "space-y-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (unref(loading)) _push(`<div class="space-y-4 text-center py-8 text-muted-foreground"${_scopeId}>Loading domains...</div>`);
								else if (unref(domains).length > 0) _push(ssrRenderComponent(Table_default, null, {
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
																		if (_push) _push(`Type`);
																		else return [createTextVNode("Type")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`SSL`);
																		else return [createTextVNode("SSL")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Created`);
																		else return [createTextVNode("Created")];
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
																	default: withCtx(() => [createTextVNode("Type")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("SSL")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Created")]),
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
																default: withCtx(() => [createTextVNode("Type")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("SSL")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Created")]),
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
														ssrRenderList(unref(domains), (d) => {
															_push(`<tr${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex items-center gap-2"${_scopeId}><span class="font-medium"${_scopeId}>${ssrInterpolate(d.name)}</span>`);
																		if (d.type === "domain") _push(ssrRenderComponent(_component_NuxtLink, {
																			to: `https://${d.name}`,
																			target: "_blank",
																			class: "text-muted-foreground hover:text-foreground"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(ExternalLink), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
																				else return [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "font-medium" }, toDisplayString(d.name), 1), d.type === "domain" ? (openBlock(), createBlock(_component_NuxtLink, {
																		key: 0,
																		to: `https://${d.name}`,
																		target: "_blank",
																		class: "text-muted-foreground hover:text-foreground"
																	}, {
																		default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })]),
																		_: 1
																	}, 8, ["to"])) : createCommentVNode("", true)])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(d.type)}`);
																			else return [createTextVNode(toDisplayString(d.type), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, { variant: "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.type), 1)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(StatusBadge_default, { status: d.ssl }, null, _parent, _scopeId));
																	else return [createVNode(StatusBadge_default, { status: d.ssl }, null, 8, ["status"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell text-xs text-muted-foreground" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(new Date(d.createdAt).toLocaleDateString())}`);
																	else return [createTextVNode(toDisplayString(new Date(d.createdAt).toLocaleDateString()), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => handleDelete(d.id),
																		title: "Delete"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" }, null, _parent, _scopeId));
																			else return [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => handleDelete(d.id),
																		title: "Delete"
																	}, {
																		default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(domains), (d) => {
														return openBlock(), createBlock("tr", { key: d.id }, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "font-medium" }, toDisplayString(d.name), 1), d.type === "domain" ? (openBlock(), createBlock(_component_NuxtLink, {
																	key: 0,
																	to: `https://${d.name}`,
																	target: "_blank",
																	class: "text-muted-foreground hover:text-foreground"
																}, {
																	default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })]),
																	_: 1
																}, 8, ["to"])) : createCommentVNode("", true)])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(d.type), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createVNode(StatusBadge_default, { status: d.ssl }, null, 8, ["status"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden lg:table-cell text-xs text-muted-foreground" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(new Date(d.createdAt).toLocaleDateString()), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: ($event) => handleDelete(d.id),
																	title: "Delete"
																}, {
																	default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })]),
																	_: 1
																}, 8, ["onClick"])]),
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
														default: withCtx(() => [createTextVNode("Type")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("SSL")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("Created")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(domains), (d) => {
												return openBlock(), createBlock("tr", { key: d.id }, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "font-medium" }, toDisplayString(d.name), 1), d.type === "domain" ? (openBlock(), createBlock(_component_NuxtLink, {
															key: 0,
															to: `https://${d.name}`,
															target: "_blank",
															class: "text-muted-foreground hover:text-foreground"
														}, {
															default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })]),
															_: 1
														}, 8, ["to"])) : createCommentVNode("", true)])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.type), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createVNode(StatusBadge_default, { status: d.ssl }, null, 8, ["status"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden lg:table-cell text-xs text-muted-foreground" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(new Date(d.createdAt).toLocaleDateString()), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => handleDelete(d.id),
															title: "Delete"
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(ssrRenderComponent(EmptyState_default, {
									title: "No domains yet",
									description: "Add your first domain to get started"
								}, {
									action: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` Add Domain `);
												} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
											default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")]),
											_: 1
										}, 8, ["onClick"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [unref(loading) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "space-y-4 text-center py-8 text-muted-foreground"
							}, "Loading domains...")) : unref(domains).length > 0 ? (openBlock(), createBlock(Table_default, { key: 1 }, {
								default: withCtx(() => [createVNode(TableHeader_default, null, {
									default: withCtx(() => [createVNode(TableRow_default, null, {
										default: withCtx(() => [
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Domain")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Type")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("SSL")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Created")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(domains), (d) => {
										return openBlock(), createBlock("tr", { key: d.id }, [
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "font-medium" }, toDisplayString(d.name), 1), d.type === "domain" ? (openBlock(), createBlock(_component_NuxtLink, {
													key: 0,
													to: `https://${d.name}`,
													target: "_blank",
													class: "text-muted-foreground hover:text-foreground"
												}, {
													default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })]),
													_: 1
												}, 8, ["to"])) : createCommentVNode("", true)])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(d.type), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createVNode(StatusBadge_default, { status: d.ssl }, null, 8, ["status"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell text-xs text-muted-foreground" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(new Date(d.createdAt).toLocaleDateString()), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													onClick: ($event) => handleDelete(d.id),
													title: "Delete"
												}, {
													default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })]),
													_: 1
												}, 8, ["onClick"])]),
												_: 2
											}, 1024)
										]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							})) : (openBlock(), createBlock(EmptyState_default, {
								key: 2,
								title: "No domains yet",
								description: "Add your first domain to get started"
							}, {
								action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")]),
									_: 1
								}, 8, ["onClick"])]),
								_: 1
							}))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, null, {
						default: withCtx(() => [unref(loading) ? (openBlock(), createBlock("div", {
							key: 0,
							class: "space-y-4 text-center py-8 text-muted-foreground"
						}, "Loading domains...")) : unref(domains).length > 0 ? (openBlock(), createBlock(Table_default, { key: 1 }, {
							default: withCtx(() => [createVNode(TableHeader_default, null, {
								default: withCtx(() => [createVNode(TableRow_default, null, {
									default: withCtx(() => [
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Domain")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Type")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("SSL")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Created")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(domains), (d) => {
									return openBlock(), createBlock("tr", { key: d.id }, [
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "font-medium" }, toDisplayString(d.name), 1), d.type === "domain" ? (openBlock(), createBlock(_component_NuxtLink, {
												key: 0,
												to: `https://${d.name}`,
												target: "_blank",
												class: "text-muted-foreground hover:text-foreground"
											}, {
												default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" })]),
												_: 1
											}, 8, ["to"])) : createCommentVNode("", true)])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(d.type), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createVNode(StatusBadge_default, { status: d.ssl }, null, 8, ["status"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell text-xs text-muted-foreground" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(new Date(d.createdAt).toLocaleDateString()), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "text-right" }, {
											default: withCtx(() => [createVNode(Button_default, {
												variant: "ghost",
												size: "icon-sm",
												onClick: ($event) => handleDelete(d.id),
												title: "Delete"
											}, {
												default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5 text-destructive" })]),
												_: 1
											}, 8, ["onClick"])]),
											_: 2
										}, 1024)
									]);
								}), 128))]),
								_: 1
							})]),
							_: 1
						})) : (openBlock(), createBlock(EmptyState_default, {
							key: 2,
							title: "No domains yet",
							description: "Add your first domain to get started"
						}, {
							action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => openCreateDialog.value = true }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Domain ")]),
								_: 1
							}, 8, ["onClick"])]),
							_: 1
						}))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Dialog_default, {
				open: openCreateDialog.value,
				"onUpdate:open": ($event) => openCreateDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Add New Domain`);
													else return [createTextVNode("Add New Domain")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Configure a new domain, subdomain or redirect.`);
													else return [createTextVNode("Configure a new domain, subdomain or redirect.")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Add New Domain")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode("Configure a new domain, subdomain or redirect.")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="grid gap-4 py-4"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Type`);
										else return [createTextVNode("Type")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: domainType.value,
									"onUpdate:modelValue": ($event) => domainType.value = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "Select type" }, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default, { placeholder: "Select type" })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "domain" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Domain`);
																else return [createTextVNode("Domain")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "subdomain" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Subdomain`);
																else return [createTextVNode("Subdomain")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "alias" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Alias`);
																else return [createTextVNode("Alias")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [
														createVNode(SelectItem_default, { value: "domain" }, {
															default: withCtx(() => [createTextVNode("Domain")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "subdomain" }, {
															default: withCtx(() => [createTextVNode("Subdomain")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "alias" }, {
															default: withCtx(() => [createTextVNode("Alias")]),
															_: 1
														})
													];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select type" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "domain" }, {
													default: withCtx(() => [createTextVNode("Domain")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "subdomain" }, {
													default: withCtx(() => [createTextVNode("Subdomain")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "alias" }, {
													default: withCtx(() => [createTextVNode("Alias")]),
													_: 1
												})
											]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div class="grid gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Domain Name`);
										else return [createTextVNode("Domain Name")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: domainName.value,
									"onUpdate:modelValue": ($event) => domainName.value = $event,
									placeholder: "example.com",
									autocomplete: "off"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (domainType.value === "alias") {
									_push(`<div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Alias Of`);
											else return [createTextVNode("Alias Of")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: domainAliasOf.value,
										"onUpdate:modelValue": ($event) => domainAliasOf.value = $event,
										placeholder: "oldsite.com → example.com",
										autocomplete: "off"
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
								_push(`</div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => openCreateDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												onClick: handleCreate,
												disabled: !domainName.value
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Create Domain`);
													else return [createTextVNode("Create Domain")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => openCreateDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											onClick: handleCreate,
											disabled: !domainName.value
										}, {
											default: withCtx(() => [createTextVNode("Create Domain")]),
											_: 1
										}, 8, ["disabled"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode("Add New Domain")]),
										_: 1
									}), createVNode(DialogDescription_default, null, {
										default: withCtx(() => [createTextVNode("Configure a new domain, subdomain or redirect.")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "grid gap-4 py-4" }, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Type")]),
										_: 1
									}), createVNode(Select_default, {
										modelValue: domainType.value,
										"onUpdate:modelValue": ($event) => domainType.value = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select type" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "domain" }, {
													default: withCtx(() => [createTextVNode("Domain")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "subdomain" }, {
													default: withCtx(() => [createTextVNode("Subdomain")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "alias" }, {
													default: withCtx(() => [createTextVNode("Alias")]),
													_: 1
												})
											]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Domain Name")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: domainName.value,
										"onUpdate:modelValue": ($event) => domainName.value = $event,
										placeholder: "example.com",
										autocomplete: "off"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									domainType.value === "alias" ? (openBlock(), createBlock("div", {
										key: 0,
										class: "grid gap-2"
									}, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Alias Of")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: domainAliasOf.value,
										"onUpdate:modelValue": ($event) => domainAliasOf.value = $event,
										placeholder: "oldsite.com → example.com",
										autocomplete: "off"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true)
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => openCreateDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										onClick: handleCreate,
										disabled: !domainName.value
									}, {
										default: withCtx(() => [createTextVNode("Create Domain")]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [
							createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("Add New Domain")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode("Configure a new domain, subdomain or redirect.")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "grid gap-4 py-4" }, [
								createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Type")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: domainType.value,
									"onUpdate:modelValue": ($event) => domainType.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select type" })]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "domain" }, {
												default: withCtx(() => [createTextVNode("Domain")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "subdomain" }, {
												default: withCtx(() => [createTextVNode("Subdomain")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "alias" }, {
												default: withCtx(() => [createTextVNode("Alias")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Domain Name")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: domainName.value,
									"onUpdate:modelValue": ($event) => domainName.value = $event,
									placeholder: "example.com",
									autocomplete: "off"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								domainType.value === "alias" ? (openBlock(), createBlock("div", {
									key: 0,
									class: "grid gap-2"
								}, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Alias Of")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: domainAliasOf.value,
									"onUpdate:modelValue": ($event) => domainAliasOf.value = $event,
									placeholder: "oldsite.com → example.com",
									autocomplete: "off"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true)
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => openCreateDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									onClick: handleCreate,
									disabled: !domainName.value
								}, {
									default: withCtx(() => [createTextVNode("Create Domain")]),
									_: 1
								}, 8, ["disabled"])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/domains.vue
var _sfc_setup = domains_vue_vue_type_script_setup_true_lang_default.setup;
domains_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/domains.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var domains_default = domains_vue_vue_type_script_setup_true_lang_default;

export { domains_default as default };
//# sourceMappingURL=domains-kdaiXqki.mjs.map
