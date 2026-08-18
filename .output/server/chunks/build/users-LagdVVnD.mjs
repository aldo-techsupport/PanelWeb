import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { c as usePlans, d as plansService } from './useModules-BRVIweGk.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Plus, UserCheck, UserX, Trash2 } from '@lucide/vue';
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
import './modules-zpi8hKhr.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/pages/users.vue?vue&type=script&setup=true&lang.ts
var users_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "users",
	__ssrInlineRender: true,
	setup(__props) {
		const { plans, users, loading, reload } = usePlans();
		const search = ref("");
		const userToDelete = ref(null);
		const planMap = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const p of plans.value) map.set(p.id, p.name);
			return map;
		});
		const filtered = computed(() => {
			if (!search.value) return users.value;
			const q = search.value.toLowerCase();
			return users.value.filter((u) => u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
		});
		async function toggleStatus(user) {
			await (user.status === "suspended" ? plansService.activateUser : plansService.suspendUser)(user.id);
			toast.success(user.status === "suspended" ? "User activated" : "User suspended");
			await reload();
		}
		async function confirmDelete() {
			if (!userToDelete.value) return;
			await plansService.deleteUser(userToDelete.value.id);
			toast.success("User deleted");
			userToDelete.value = null;
			await reload();
		}
		function formatStorage(mb) {
			return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Users",
				description: "Hosting account management"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm",
							onClick: ($event) => unref(reload)()
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Refresh `);
								} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							size: "sm",
							onClick: ($event) => unref(toast).info("User creation", { description: "Full user creation flow connects to the backend API." })
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Add User `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add User ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"]), createVNode(Button_default, {
						size: "sm",
						onClick: ($event) => unref(toast).info("User creation", { description: "Full user creation flow connects to the backend API." })
					}, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add User ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mb-4">`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: search.value,
				"onUpdate:modelValue": ($event) => search.value = $event,
				placeholder: "Search users...",
				class: "max-w-sm"
			}, null, _parent));
			_push(`</div>`);
			if (unref(loading)) {
				_push(`<div class="space-y-2"><!--[-->`);
				ssrRenderList(4, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-14 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else if (filtered.value.length === 0) _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(EmptyState_default, {
						title: "No users found",
						description: "Create hosting accounts for your customers."
					}, null, _parent, _scopeId));
					else return [createVNode(EmptyState_default, {
						title: "No users found",
						description: "Create hosting accounts for your customers."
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
																	if (_push) _push(`Username`);
																	else return [createTextVNode("Username")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Email`);
																	else return [createTextVNode("Email")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Plan`);
																	else return [createTextVNode("Plan")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Websites`);
																	else return [createTextVNode("Websites")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Storage`);
																	else return [createTextVNode("Storage")];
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
																default: withCtx(() => [createTextVNode("Username")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Email")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Plan")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Websites")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Storage")]),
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
															default: withCtx(() => [createTextVNode("Username")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Email")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Plan")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Websites")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Storage")]),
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
													ssrRenderList(filtered.value, (user) => {
														_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
														_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(user.username)}`);
																else return [createTextVNode(toDisplayString(user.username), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(user.email)}`);
																else return [createTextVNode(toDisplayString(user.email), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(planMap.value.get(user.planId) ?? "—")}`);
																		else return [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)]),
																	_: 2
																}, 1024)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(user.websites)}`);
																else return [createTextVNode(toDisplayString(user.websites), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(formatStorage(user.storageUsedMB))}`);
																else return [createTextVNode(toDisplayString(formatStorage(user.storageUsedMB)), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(user.status)}`);
																		else return [createTextVNode(toDisplayString(user.status), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(user.status), 1)]),
																	_: 2
																}, 1032, ["variant"])];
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
																		title: user.status === "suspended" ? "Activate" : "Suspend",
																		onClick: ($event) => toggleStatus(user)
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				if (user.status === "suspended") _push(ssrRenderComponent(unref(UserCheck), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
																				else _push(ssrRenderComponent(unref(UserX), { class: "h-4 w-4 text-warning" }, null, _parent, _scopeId));
																			} else return [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
																				key: 0,
																				class: "h-4 w-4 text-success"
																			})) : (openBlock(), createBlock(unref(UserX), {
																				key: 1,
																				class: "h-4 w-4 text-warning"
																			}))];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		title: "Delete",
																		onClick: ($event) => userToDelete.value = user
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																			else return [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(`</div>`);
																} else return [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: user.status === "suspended" ? "Activate" : "Suspend",
																	onClick: ($event) => toggleStatus(user)
																}, {
																	default: withCtx(() => [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
																		key: 0,
																		class: "h-4 w-4 text-success"
																	})) : (openBlock(), createBlock(unref(UserX), {
																		key: 1,
																		class: "h-4 w-4 text-warning"
																	}))]),
																	_: 2
																}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: "Delete",
																	onClick: ($event) => userToDelete.value = user
																}, {
																	default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																	_: 1
																}, 8, ["onClick"])])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(`</tr>`);
													});
													_push(`<!--]-->`);
												} else return [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (user) => {
													return openBlock(), createBlock("tr", {
														key: user.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, { class: "font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(user.username), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(user.email), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(user.websites), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(formatStorage(user.storageUsedMB)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(user.status), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																title: user.status === "suspended" ? "Activate" : "Suspend",
																onClick: ($event) => toggleStatus(user)
															}, {
																default: withCtx(() => [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
																	key: 0,
																	class: "h-4 w-4 text-success"
																})) : (openBlock(), createBlock(unref(UserX), {
																	key: 1,
																	class: "h-4 w-4 text-warning"
																}))]),
																_: 2
															}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																title: "Delete",
																onClick: ($event) => userToDelete.value = user
															}, {
																default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																_: 1
															}, 8, ["onClick"])])]),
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
													default: withCtx(() => [createTextVNode("Username")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Email")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Plan")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Websites")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Storage")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (user) => {
											return openBlock(), createBlock("tr", {
												key: user.id,
												class: "transition-colors hover:bg-muted/50"
											}, [
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(user.username), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(user.email), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(user.websites), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(formatStorage(user.storageUsedMB)), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(user.status), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: user.status === "suspended" ? "Activate" : "Suspend",
														onClick: ($event) => toggleStatus(user)
													}, {
														default: withCtx(() => [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
															key: 0,
															class: "h-4 w-4 text-success"
														})) : (openBlock(), createBlock(unref(UserX), {
															key: 1,
															class: "h-4 w-4 text-warning"
														}))]),
														_: 2
													}, 1032, ["title", "onClick"]), createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: "Delete",
														onClick: ($event) => userToDelete.value = user
													}, {
														default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
														_: 1
													}, 8, ["onClick"])])]),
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
												default: withCtx(() => [createTextVNode("Username")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Email")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Plan")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Websites")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Storage")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (user) => {
										return openBlock(), createBlock("tr", {
											key: user.id,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(user.username), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(user.email), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(user.websites), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(formatStorage(user.storageUsedMB)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(user.status), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													title: user.status === "suspended" ? "Activate" : "Suspend",
													onClick: ($event) => toggleStatus(user)
												}, {
													default: withCtx(() => [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
														key: 0,
														class: "h-4 w-4 text-success"
													})) : (openBlock(), createBlock(unref(UserX), {
														key: 1,
														class: "h-4 w-4 text-warning"
													}))]),
													_: 2
												}, 1032, ["title", "onClick"]), createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													title: "Delete",
													onClick: ($event) => userToDelete.value = user
												}, {
													default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
													_: 1
												}, 8, ["onClick"])])]),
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
											default: withCtx(() => [createTextVNode("Username")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("Email")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Plan")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Websites")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Storage")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (user) => {
									return openBlock(), createBlock("tr", {
										key: user.id,
										class: "transition-colors hover:bg-muted/50"
									}, [
										createVNode(TableCell_default, { class: "font-medium" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(user.username), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(user.email), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(planMap.value.get(user.planId) ?? "—"), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(user.websites), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(formatStorage(user.storageUsedMB)), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, { variant: user.status === "active" ? "success" : user.status === "suspended" ? "destructive" : "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(user.status), 1)]),
												_: 2
											}, 1032, ["variant"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "text-right" }, {
											default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
												variant: "ghost",
												size: "icon-sm",
												title: user.status === "suspended" ? "Activate" : "Suspend",
												onClick: ($event) => toggleStatus(user)
											}, {
												default: withCtx(() => [user.status === "suspended" ? (openBlock(), createBlock(unref(UserCheck), {
													key: 0,
													class: "h-4 w-4 text-success"
												})) : (openBlock(), createBlock(unref(UserX), {
													key: 1,
													class: "h-4 w-4 text-warning"
												}))]),
												_: 2
											}, 1032, ["title", "onClick"]), createVNode(Button_default, {
												variant: "ghost",
												size: "icon-sm",
												title: "Delete",
												onClick: ($event) => userToDelete.value = user
											}, {
												default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
												_: 1
											}, 8, ["onClick"])])]),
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
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: !!userToDelete.value,
				title: "Delete user?",
				description: `This will permanently delete ${userToDelete.value?.username} and all associated data.`,
				"confirm-label": "Delete",
				"onUpdate:open": ($event) => userToDelete.value = null,
				onConfirm: confirmDelete
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/users.vue
var _sfc_setup = users_vue_vue_type_script_setup_true_lang_default.setup;
users_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/users.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var users_default = users_vue_vue_type_script_setup_true_lang_default;

export { users_default as default };
//# sourceMappingURL=users-LagdVVnD.mjs.map
