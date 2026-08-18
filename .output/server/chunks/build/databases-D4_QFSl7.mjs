import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes } from './format-CIbp2GHy.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { d as databasesService } from './databases-_MjaIEJl.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Plus, ChevronRight } from '@lucide/vue';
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
import './helpers-DOEFHo2z.mjs';
import './api-0DQVgFcn.mjs';

//#region app/pages/databases.vue?vue&type=script&setup=true&lang.ts
var databases_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "databases",
	__ssrInlineRender: true,
	setup(__props) {
		const databases = ref([]);
		const loading = ref(true);
		const error = ref(null);
		async function load() {
			loading.value = true;
			error.value = null;
			try {
				databases.value = await databasesService.list();
			} catch (e) {
				error.value = e instanceof Error ? e.message : "Failed to load databases";
			} finally {
				loading.value = false;
			}
		}
		load();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Databases",
				description: "Manage MySQL, MariaDB, PostgreSQL, Redis and MongoDB databases"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` New Database `);
							} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" New Database ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, null, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" New Database ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (error.value) _push(ssrRenderComponent(ErrorState_default, {
				message: error.value,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (loading.value) {
				_push(`<div class="space-y-4"><!--[-->`);
				ssrRenderList(6, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-12 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-0" }, {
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
																	if (_push) _push(`Name`);
																	else return [createTextVNode("Name")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Engine`);
																	else return [createTextVNode("Engine")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`User`);
																	else return [createTextVNode("User")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Host:Port`);
																	else return [createTextVNode("Host:Port")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Size`);
																	else return [createTextVNode("Size")];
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
															_push(ssrRenderComponent(TableHead_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Actions`);
																	else return [createTextVNode("Actions")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Name")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Engine")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("User")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Host:Port")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Size")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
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
															default: withCtx(() => [createTextVNode("Name")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Engine")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("User")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Host:Port")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Size")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Status")]),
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
													ssrRenderList(databases.value, (db) => {
														_push(`<tr${_scopeId}>`);
														_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(db.name)}`);
																else return [createTextVNode(toDisplayString(db.name), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(db.engine)}`);
																		else return [createTextVNode(toDisplayString(db.engine), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(db.engine), 1)]),
																	_: 2
																}, 1024)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell font-mono text-xs" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(db.user)}`);
																else return [createTextVNode(toDisplayString(db.user), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell font-mono text-xs" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(db.host)}:${ssrInterpolate(db.port)}`);
																else return [createTextVNode(toDisplayString(db.host) + ":" + toDisplayString(db.port), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(formatBytes)(db.size))}`);
																else return [createTextVNode(toDisplayString(unref(formatBytes)(db.size)), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(StatusBadge_default, { status: db.status }, null, _parent, _scopeId));
																else return [createVNode(StatusBadge_default, { status: db.status }, null, 8, ["status"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(_component_NuxtLink, {
																	to: `/databases/${db.id}`,
																	class: "inline-flex items-center text-primary hover:underline"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(` Manage `);
																			_push(ssrRenderComponent(unref(ChevronRight), { class: "h-4 w-4" }, null, _parent, _scopeId));
																		} else return [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(_component_NuxtLink, {
																	to: `/databases/${db.id}`,
																	class: "inline-flex items-center text-primary hover:underline"
																}, {
																	default: withCtx(() => [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })]),
																	_: 1
																}, 8, ["to"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(`</tr>`);
													});
													_push(`<!--]-->`);
												} else return [(openBlock(true), createBlock(Fragment, null, renderList(databases.value, (db) => {
													return openBlock(), createBlock("tr", { key: db.id }, [
														createVNode(TableCell_default, { class: "font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(db.name), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(db.engine), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-xs" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(db.user), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-xs" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(db.host) + ":" + toDisplayString(db.port), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(db.size)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(StatusBadge_default, { status: db.status }, null, 8, ["status"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(_component_NuxtLink, {
																to: `/databases/${db.id}`,
																class: "inline-flex items-center text-primary hover:underline"
															}, {
																default: withCtx(() => [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })]),
																_: 1
															}, 8, ["to"])]),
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
													default: withCtx(() => [createTextVNode("Name")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Engine")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("User")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Host:Port")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Size")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(databases.value, (db) => {
											return openBlock(), createBlock("tr", { key: db.id }, [
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(db.name), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(db.engine), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-xs" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(db.user), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-xs" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(db.host) + ":" + toDisplayString(db.port), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(db.size)), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(StatusBadge_default, { status: db.status }, null, 8, ["status"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode(_component_NuxtLink, {
														to: `/databases/${db.id}`,
														class: "inline-flex items-center text-primary hover:underline"
													}, {
														default: withCtx(() => [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })]),
														_: 1
													}, 8, ["to"])]),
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
												default: withCtx(() => [createTextVNode("Name")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Engine")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("User")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Host:Port")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Size")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(databases.value, (db) => {
										return openBlock(), createBlock("tr", { key: db.id }, [
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(db.name), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(db.engine), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-xs" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(db.user), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-xs" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(db.host) + ":" + toDisplayString(db.port), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(db.size)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(StatusBadge_default, { status: db.status }, null, 8, ["status"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode(_component_NuxtLink, {
													to: `/databases/${db.id}`,
													class: "inline-flex items-center text-primary hover:underline"
												}, {
													default: withCtx(() => [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })]),
													_: 1
												}, 8, ["to"])]),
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
					else return [createVNode(CardContent_default, { class: "p-0" }, {
						default: withCtx(() => [createVNode(Table_default, null, {
							default: withCtx(() => [createVNode(TableHeader_default, null, {
								default: withCtx(() => [createVNode(TableRow_default, null, {
									default: withCtx(() => [
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Name")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Engine")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("User")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Host:Port")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Size")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Status")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(databases.value, (db) => {
									return openBlock(), createBlock("tr", { key: db.id }, [
										createVNode(TableCell_default, { class: "font-medium" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(db.name), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(db.engine), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-xs" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(db.user), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-xs" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(db.host) + ":" + toDisplayString(db.port), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(db.size)), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(StatusBadge_default, { status: db.status }, null, 8, ["status"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "text-right" }, {
											default: withCtx(() => [createVNode(_component_NuxtLink, {
												to: `/databases/${db.id}`,
												class: "inline-flex items-center text-primary hover:underline"
											}, {
												default: withCtx(() => [createTextVNode(" Manage "), createVNode(unref(ChevronRight), { class: "h-4 w-4" })]),
												_: 1
											}, 8, ["to"])]),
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
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/databases.vue
var _sfc_setup = databases_vue_vue_type_script_setup_true_lang_default.setup;
databases_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/databases.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var databases_default = databases_vue_vue_type_script_setup_true_lang_default;

export { databases_default as default };
//# sourceMappingURL=databases-D4_QFSl7.mjs.map
