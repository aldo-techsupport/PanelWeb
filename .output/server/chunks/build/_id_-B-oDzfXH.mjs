import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes } from './format-CIbp2GHy.mjs';
import { d as databasesService } from './databases-_MjaIEJl.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { T as Tabs_default, a as TabsList_default, b as TabsTrigger_default } from './TabsTrigger-aCzTw8G6.mjs';
import { T as TabsContent_default } from './TabsContent-C8xuSSxc.mjs';
import { defineComponent, ref, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { ArrowLeft, Archive, Users, Settings } from '@lucide/vue';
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

//#region app/pages/databases/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const id = route.params.id;
		const db = ref(null);
		const loading = ref(true);
		const error = ref(null);
		const activeTab = ref("overview");
		async function load() {
			loading.value = true;
			error.value = null;
			try {
				const dbs = await databasesService.list();
				db.value = dbs.find((d) => d.id === id) ?? null;
				if (!db.value) error.value = "Database not found";
			} catch (e) {
				error.value = e instanceof Error ? e.message : "Failed to load database";
			} finally {
				loading.value = false;
			}
		}
		async function handleBackup() {
			if (db.value) {
				await databasesService.backup(db.value.id);
				alert("Backup started (mock)");
			}
		}
		async function handleRestore() {
			if (db.value && confirm("Restore database? This will overwrite current data.")) {
				await databasesService.restore(db.value.id);
				alert("Restore completed (mock)");
			}
		}
		load();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-4 flex items-center gap-3">`);
			_push(ssrRenderComponent(Button_default, {
				variant: "ghost",
				size: "icon-sm",
				onClick: ($event) => unref(router).push("/databases")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4" }, null, _parent, _scopeId));
					else return [createVNode(unref(ArrowLeft), { class: "h-4 w-4" })];
				}),
				_: 1
			}, _parent));
			_push(`<div><h1 class="text-2xl font-semibold tracking-tight">${ssrInterpolate(db.value?.name || "Database")}</h1><p class="text-sm text-muted-foreground">${ssrInterpolate(db.value?.engine)} · ${ssrInterpolate(db.value?.host)}:${ssrInterpolate(db.value?.port)}</p></div></div>`);
			if (error.value) _push(ssrRenderComponent(ErrorState_default, {
				message: error.value,
				onRetry: ($event) => load()
			}, null, _parent));
			else if (loading.value) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Skeleton_default, { class: "h-32 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (db.value) {
				_push(`<!--[--><div class="mb-6 flex gap-2">`);
				_push(ssrRenderComponent(Button_default, {
					variant: "outline",
					size: "sm",
					onClick: handleBackup
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(Archive), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Backup `);
						} else return [createVNode(unref(Archive), { class: "h-4 w-4" }), createTextVNode(" Backup ")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Button_default, {
					variant: "outline",
					size: "sm",
					onClick: handleRestore
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Restore `);
						else return [createTextVNode(" Restore ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
				_push(ssrRenderComponent(Tabs_default, {
					modelValue: activeTab.value,
					"onUpdate:modelValue": ($event) => activeTab.value = $event
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(TabsList_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(TabsTrigger_default, { value: "overview" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Overview`);
												else return [createTextVNode("Overview")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "users" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Users`);
												else return [createTextVNode("Users")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "permissions" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Permissions`);
												else return [createTextVNode("Permissions")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "config" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Configuration`);
												else return [createTextVNode("Configuration")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "logs" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Logs`);
												else return [createTextVNode("Logs")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "tools" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Tools`);
												else return [createTextVNode("Tools")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(TabsTrigger_default, { value: "overview" }, {
											default: withCtx(() => [createTextVNode("Overview")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "users" }, {
											default: withCtx(() => [createTextVNode("Users")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "permissions" }, {
											default: withCtx(() => [createTextVNode("Permissions")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "config" }, {
											default: withCtx(() => [createTextVNode("Configuration")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "logs" }, {
											default: withCtx(() => [createTextVNode("Logs")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "tools" }, {
											default: withCtx(() => [createTextVNode("Tools")]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "overview",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(CardHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Database Information`);
																else return [createTextVNode("Database Information")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(CardTitle_default, null, {
															default: withCtx(() => [createTextVNode("Database Information")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Name</span><span class="font-medium"${_scopeId}>${ssrInterpolate(db.value.name)}</span></div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Engine</span>`);
															_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(db.value.engine)}`);
																	else return [createTextVNode(toDisplayString(db.value.engine), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`</div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>User</span><span class="font-mono"${_scopeId}>${ssrInterpolate(db.value.user)}</span></div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Host</span><span class="font-mono"${_scopeId}>${ssrInterpolate(db.value.host)}:${ssrInterpolate(db.value.port)}</span></div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Size</span><span${_scopeId}>${ssrInterpolate(unref(formatBytes)(db.value.size))}</span></div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Status</span>`);
															_push(ssrRenderComponent(StatusBadge_default, { status: db.value.status }, null, _parent, _scopeId));
															_push(`</div><div class="flex justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Created</span><span${_scopeId}>${ssrInterpolate(new Date(db.value.createdAt).toLocaleDateString())}</span></div>`);
														} else return [
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("span", { class: "font-medium" }, toDisplayString(db.value.name), 1)]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, { variant: "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
																_: 1
															})]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.host) + ":" + toDisplayString(db.value.port), 1)]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", null, toDisplayString(unref(formatBytes)(db.value.size)), 1)]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: db.value.status }, null, 8, ["status"])]),
															createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(db.value.createdAt).toLocaleDateString()), 1)])
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("Database Information")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
												default: withCtx(() => [
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("span", { class: "font-medium" }, toDisplayString(db.value.name), 1)]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, { variant: "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
														_: 1
													})]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.host) + ":" + toDisplayString(db.value.port), 1)]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", null, toDisplayString(unref(formatBytes)(db.value.size)), 1)]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: db.value.status }, null, 8, ["status"])]),
													createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(db.value.createdAt).toLocaleDateString()), 1)])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("Database Information")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
											default: withCtx(() => [
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("span", { class: "font-medium" }, toDisplayString(db.value.name), 1)]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
													_: 1
												})]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.host) + ":" + toDisplayString(db.value.port), 1)]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", null, toDisplayString(unref(formatBytes)(db.value.size)), 1)]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: db.value.status }, null, 8, ["status"])]),
												createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(db.value.createdAt).toLocaleDateString()), 1)])
											]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "users",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(CardHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(unref(Users), { class: "h-4 w-4" }, null, _parent, _scopeId));
																	_push(` Database Users`);
																} else return [createVNode(unref(Users), { class: "h-4 w-4" }), createTextVNode(" Database Users")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
															default: withCtx(() => [createVNode(unref(Users), { class: "h-4 w-4" }), createTextVNode(" Database Users")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(CardContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`<p class="text-sm text-muted-foreground"${_scopeId}>Manage database users and their permissions.</p>`);
														else return [createVNode("p", { class: "text-sm text-muted-foreground" }, "Manage database users and their permissions.")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
													default: withCtx(() => [createVNode(unref(Users), { class: "h-4 w-4" }), createTextVNode(" Database Users")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Manage database users and their permissions.")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
												default: withCtx(() => [createVNode(unref(Users), { class: "h-4 w-4" }), createTextVNode(" Database Users")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Manage database users and their permissions.")]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "permissions",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(CardHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Permissions`);
																else return [createTextVNode("Permissions")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(CardTitle_default, null, {
															default: withCtx(() => [createTextVNode("Permissions")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(CardContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`<p class="text-sm text-muted-foreground"${_scopeId}>Configure user permissions and access control.</p>`);
														else return [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configure user permissions and access control.")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("Permissions")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configure user permissions and access control.")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("Permissions")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configure user permissions and access control.")]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "config",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(CardHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(unref(Settings), { class: "h-4 w-4" }, null, _parent, _scopeId));
																	_push(` Configuration`);
																} else return [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Configuration")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
															default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Configuration")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(CardContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`<p class="text-sm text-muted-foreground"${_scopeId}>Edit database configuration file.</p>`);
														else return [createVNode("p", { class: "text-sm text-muted-foreground" }, "Edit database configuration file.")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
													default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Configuration")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Edit database configuration file.")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
												default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Configuration")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Edit database configuration file.")]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "logs",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(CardHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Database Logs`);
																else return [createTextVNode("Database Logs")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(CardTitle_default, null, {
															default: withCtx(() => [createTextVNode("Database Logs")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(CardContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`<p class="text-sm text-muted-foreground"${_scopeId}>View error and query logs.</p>`);
														else return [createVNode("p", { class: "text-sm text-muted-foreground" }, "View error and query logs.")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("Database Logs")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "View error and query logs.")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("Database Logs")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "View error and query logs.")]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "tools",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="grid gap-4 md:grid-cols-3"${_scopeId}>`);
										_push(ssrRenderComponent(Card_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(CardHeader_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`phpMyAdmin`);
																	else return [createTextVNode("phpMyAdmin")];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(CardTitle_default, null, {
																default: withCtx(() => [createTextVNode("phpMyAdmin")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(CardContent_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(Badge_default, {
																	variant: "secondary",
																	class: "mb-2"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Not Installed`);
																		else return [createTextVNode("Not Installed")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(Button_default, {
																	size: "sm",
																	variant: "outline"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Install`);
																		else return [createTextVNode("Install")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(Badge_default, {
																variant: "secondary",
																class: "mb-2"
															}, {
																default: withCtx(() => [createTextVNode("Not Installed")]),
																_: 1
															}), createVNode(Button_default, {
																size: "sm",
																variant: "outline"
															}, {
																default: withCtx(() => [createTextVNode("Install")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [createVNode(CardHeader_default, null, {
													default: withCtx(() => [createVNode(CardTitle_default, null, {
														default: withCtx(() => [createTextVNode("phpMyAdmin")]),
														_: 1
													})]),
													_: 1
												}), createVNode(CardContent_default, null, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "secondary",
														class: "mb-2"
													}, {
														default: withCtx(() => [createTextVNode("Not Installed")]),
														_: 1
													}), createVNode(Button_default, {
														size: "sm",
														variant: "outline"
													}, {
														default: withCtx(() => [createTextVNode("Install")]),
														_: 1
													})]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Card_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(CardHeader_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Adminer`);
																	else return [createTextVNode("Adminer")];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(CardTitle_default, null, {
																default: withCtx(() => [createTextVNode("Adminer")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(CardContent_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(Badge_default, {
																	variant: "secondary",
																	class: "mb-2"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Not Installed`);
																		else return [createTextVNode("Not Installed")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(Button_default, {
																	size: "sm",
																	variant: "outline"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Install`);
																		else return [createTextVNode("Install")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(Badge_default, {
																variant: "secondary",
																class: "mb-2"
															}, {
																default: withCtx(() => [createTextVNode("Not Installed")]),
																_: 1
															}), createVNode(Button_default, {
																size: "sm",
																variant: "outline"
															}, {
																default: withCtx(() => [createTextVNode("Install")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [createVNode(CardHeader_default, null, {
													default: withCtx(() => [createVNode(CardTitle_default, null, {
														default: withCtx(() => [createTextVNode("Adminer")]),
														_: 1
													})]),
													_: 1
												}), createVNode(CardContent_default, null, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "secondary",
														class: "mb-2"
													}, {
														default: withCtx(() => [createTextVNode("Not Installed")]),
														_: 1
													}), createVNode(Button_default, {
														size: "sm",
														variant: "outline"
													}, {
														default: withCtx(() => [createTextVNode("Install")]),
														_: 1
													})]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Card_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(CardHeader_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Database Console`);
																	else return [createTextVNode("Database Console")];
																}),
																_: 1
															}, _parent, _scopeId));
															else return [createVNode(CardTitle_default, null, {
																default: withCtx(() => [createTextVNode("Database Console")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(ssrRenderComponent(CardContent_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(Badge_default, {
																	variant: "success",
																	class: "mb-2"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Available`);
																		else return [createTextVNode("Available")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(Button_default, { size: "sm" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Open Terminal`);
																		else return [createTextVNode("Open Terminal")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(Badge_default, {
																variant: "success",
																class: "mb-2"
															}, {
																default: withCtx(() => [createTextVNode("Available")]),
																_: 1
															}), createVNode(Button_default, { size: "sm" }, {
																default: withCtx(() => [createTextVNode("Open Terminal")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
												} else return [createVNode(CardHeader_default, null, {
													default: withCtx(() => [createVNode(CardTitle_default, null, {
														default: withCtx(() => [createTextVNode("Database Console")]),
														_: 1
													})]),
													_: 1
												}), createVNode(CardContent_default, null, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "success",
														class: "mb-2"
													}, {
														default: withCtx(() => [createTextVNode("Available")]),
														_: 1
													}), createVNode(Button_default, { size: "sm" }, {
														default: withCtx(() => [createTextVNode("Open Terminal")]),
														_: 1
													})]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [createVNode("div", { class: "grid gap-4 md:grid-cols-3" }, [
										createVNode(Card_default, null, {
											default: withCtx(() => [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("phpMyAdmin")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "secondary",
													class: "mb-2"
												}, {
													default: withCtx(() => [createTextVNode("Not Installed")]),
													_: 1
												}), createVNode(Button_default, {
													size: "sm",
													variant: "outline"
												}, {
													default: withCtx(() => [createTextVNode("Install")]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										}),
										createVNode(Card_default, null, {
											default: withCtx(() => [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("Adminer")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "secondary",
													class: "mb-2"
												}, {
													default: withCtx(() => [createTextVNode("Not Installed")]),
													_: 1
												}), createVNode(Button_default, {
													size: "sm",
													variant: "outline"
												}, {
													default: withCtx(() => [createTextVNode("Install")]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										}),
										createVNode(Card_default, null, {
											default: withCtx(() => [createVNode(CardHeader_default, null, {
												default: withCtx(() => [createVNode(CardTitle_default, null, {
													default: withCtx(() => [createTextVNode("Database Console")]),
													_: 1
												})]),
												_: 1
											}), createVNode(CardContent_default, null, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "success",
													class: "mb-2"
												}, {
													default: withCtx(() => [createTextVNode("Available")]),
													_: 1
												}), createVNode(Button_default, { size: "sm" }, {
													default: withCtx(() => [createTextVNode("Open Terminal")]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})
									])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [
							createVNode(TabsList_default, null, {
								default: withCtx(() => [
									createVNode(TabsTrigger_default, { value: "overview" }, {
										default: withCtx(() => [createTextVNode("Overview")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "users" }, {
										default: withCtx(() => [createTextVNode("Users")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "permissions" }, {
										default: withCtx(() => [createTextVNode("Permissions")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "config" }, {
										default: withCtx(() => [createTextVNode("Configuration")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "logs" }, {
										default: withCtx(() => [createTextVNode("Logs")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "tools" }, {
										default: withCtx(() => [createTextVNode("Tools")]),
										_: 1
									})
								]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "overview",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode(Card_default, null, {
									default: withCtx(() => [createVNode(CardHeader_default, null, {
										default: withCtx(() => [createVNode(CardTitle_default, null, {
											default: withCtx(() => [createTextVNode("Database Information")]),
											_: 1
										})]),
										_: 1
									}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
										default: withCtx(() => [
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("span", { class: "font-medium" }, toDisplayString(db.value.name), 1)]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
												_: 1
											})]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("span", { class: "font-mono" }, toDisplayString(db.value.host) + ":" + toDisplayString(db.value.port), 1)]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", null, toDisplayString(unref(formatBytes)(db.value.size)), 1)]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: db.value.status }, null, 8, ["status"])]),
											createVNode("div", { class: "flex justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(db.value.createdAt).toLocaleDateString()), 1)])
										]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "users",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode(Card_default, null, {
									default: withCtx(() => [createVNode(CardHeader_default, null, {
										default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
											default: withCtx(() => [createVNode(unref(Users), { class: "h-4 w-4" }), createTextVNode(" Database Users")]),
											_: 1
										})]),
										_: 1
									}), createVNode(CardContent_default, null, {
										default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Manage database users and their permissions.")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "permissions",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode(Card_default, null, {
									default: withCtx(() => [createVNode(CardHeader_default, null, {
										default: withCtx(() => [createVNode(CardTitle_default, null, {
											default: withCtx(() => [createTextVNode("Permissions")]),
											_: 1
										})]),
										_: 1
									}), createVNode(CardContent_default, null, {
										default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configure user permissions and access control.")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "config",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode(Card_default, null, {
									default: withCtx(() => [createVNode(CardHeader_default, null, {
										default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
											default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Configuration")]),
											_: 1
										})]),
										_: 1
									}), createVNode(CardContent_default, null, {
										default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "Edit database configuration file.")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "logs",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode(Card_default, null, {
									default: withCtx(() => [createVNode(CardHeader_default, null, {
										default: withCtx(() => [createVNode(CardTitle_default, null, {
											default: withCtx(() => [createTextVNode("Database Logs")]),
											_: 1
										})]),
										_: 1
									}), createVNode(CardContent_default, null, {
										default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, "View error and query logs.")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "tools",
								class: "mt-4"
							}, {
								default: withCtx(() => [createVNode("div", { class: "grid gap-4 md:grid-cols-3" }, [
									createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("phpMyAdmin")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: "secondary",
												class: "mb-2"
											}, {
												default: withCtx(() => [createTextVNode("Not Installed")]),
												_: 1
											}), createVNode(Button_default, {
												size: "sm",
												variant: "outline"
											}, {
												default: withCtx(() => [createTextVNode("Install")]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("Adminer")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: "secondary",
												class: "mb-2"
											}, {
												default: withCtx(() => [createTextVNode("Not Installed")]),
												_: 1
											}), createVNode(Button_default, {
												size: "sm",
												variant: "outline"
											}, {
												default: withCtx(() => [createTextVNode("Install")]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(Card_default, null, {
										default: withCtx(() => [createVNode(CardHeader_default, null, {
											default: withCtx(() => [createVNode(CardTitle_default, null, {
												default: withCtx(() => [createTextVNode("Database Console")]),
												_: 1
											})]),
											_: 1
										}), createVNode(CardContent_default, null, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: "success",
												class: "mb-2"
											}, {
												default: withCtx(() => [createTextVNode("Available")]),
												_: 1
											}), createVNode(Button_default, { size: "sm" }, {
												default: withCtx(() => [createTextVNode("Open Terminal")]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})
								])]),
								_: 1
							})
						];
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
//#region app/pages/databases/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/databases/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-B-oDzfXH.mjs.map
