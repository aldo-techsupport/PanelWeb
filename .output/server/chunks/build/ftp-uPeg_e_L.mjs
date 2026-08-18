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
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { a as useFtp } from './useModules-BRVIweGk.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { RefreshCw, Plus, KeyRound, Trash2, Server } from '@lucide/vue';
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

//#region app/pages/ftp.vue?vue&type=script&setup=true&lang.ts
var ftp_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ftp",
	__ssrInlineRender: true,
	setup(__props) {
		const { accounts, loading, error, reload, create, remove, setStatus, resetPassword } = useFtp();
		const search = ref("");
		const showCreateDialog = ref(false);
		const accountToDelete = ref(null);
		const passwordResetTarget = ref(null);
		const newPassword = ref("");
		const saving = ref(false);
		const form = ref({
			username: "",
			password: "",
			rootPath: "/www/wwwroot/",
			quotaMB: 1024
		});
		const filteredAccounts = computed(() => {
			if (!search.value) return accounts.value;
			const q = search.value.toLowerCase();
			return accounts.value.filter((a) => a.username.toLowerCase().includes(q) || a.rootPath.toLowerCase().includes(q));
		});
		function generatePassword() {
			const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
			let pwd = "";
			for (let i = 0; i < 16; i++) pwd += chars[Math.floor(Math.random() * 55)];
			return pwd;
		}
		async function handleCreate() {
			if (!form.value.username || !form.value.password || !form.value.rootPath) {
				toast.error("All fields are required");
				return;
			}
			saving.value = true;
			const ok = await create({ ...form.value });
			saving.value = false;
			if (ok) {
				toast.success("FTP account created");
				showCreateDialog.value = false;
				form.value = {
					username: "",
					password: "",
					rootPath: "/www/wwwroot/",
					quotaMB: 1024
				};
			} else toast.error("Failed to create FTP account");
		}
		async function confirmDelete() {
			if (!accountToDelete.value) return;
			const ok = await remove(accountToDelete.value.id);
			accountToDelete.value = null;
			if (ok) toast.success("FTP account deleted");
		}
		async function handleResetPassword() {
			if (!passwordResetTarget.value || newPassword.value.length < 8) {
				toast.error("Password must be at least 8 characters");
				return;
			}
			if (await resetPassword(passwordResetTarget.value.id, newPassword.value)) {
				toast.success("Password updated");
				passwordResetTarget.value = null;
				newPassword.value = "";
			}
		}
		async function toggleStatus(account, enabled) {
			await setStatus(account.id, enabled ? "active" : "disabled");
		}
		function formatQuota(mb) {
			if (mb === 0) return "Unlimited";
			return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`;
		}
		/** FTP connection info — host/port come from panel settings, never hardcoded. */
		const connectionHost = computed(() => "SERVER_IP");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "FTP",
				description: "Manage FTP accounts and access"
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
							onClick: ($event) => showCreateDialog.value = true
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Add Account `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Account ")];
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
						onClick: ($event) => showCreateDialog.value = true
					}, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Account ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(reload)()
			}, null, _parent));
			else {
				_push(`<!--[--><div class="mb-4">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: search.value,
					"onUpdate:modelValue": ($event) => search.value = $event,
					placeholder: "Search accounts...",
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
				} else if (filteredAccounts.value.length === 0) _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(EmptyState_default, {
							title: "No FTP accounts",
							description: "Create an FTP account to enable file transfer access."
						}, {
							action: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => showCreateDialog.value = true }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(` Add Account`);
										} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Account")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, { onClick: ($event) => showCreateDialog.value = true }, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Account")]),
									_: 1
								}, 8, ["onClick"])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(EmptyState_default, {
							title: "No FTP accounts",
							description: "Create an FTP account to enable file transfer access."
						}, {
							action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showCreateDialog.value = true }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Account")]),
								_: 1
							}, 8, ["onClick"])]),
							_: 1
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
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Root Directory`);
																		else return [createTextVNode("Root Directory")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Quota`);
																		else return [createTextVNode("Quota")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Used`);
																		else return [createTextVNode("Used")];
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
																_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Last Login`);
																		else return [createTextVNode("Last Login")];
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
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Root Directory")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Quota")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Used")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Status")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Last Login")]),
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
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Root Directory")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Quota")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Used")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Last Login")]),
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
														ssrRenderList(filteredAccounts.value, (account) => {
															_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, { class: "font-mono font-medium" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(account.username)}`);
																	else return [createTextVNode(toDisplayString(account.username), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, {
																class: "max-w-xs truncate font-mono text-xs",
																title: account.rootPath
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(account.rootPath)}`);
																	else return [createTextVNode(toDisplayString(account.rootPath), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="text-sm"${_scopeId}>${ssrInterpolate(formatQuota(account.usedMB))} / ${ssrInterpolate(formatQuota(account.quotaMB))} `);
																		if (account.quotaMB > 0) _push(`<div class="mt-1 h-1.5 w-24 rounded-full bg-secondary"${_scopeId}><div class="${ssrRenderClass([account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary", "h-1.5 rounded-full"])}" style="${ssrRenderStyle({ width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` })}"${_scopeId}></div></div>`);
																		else _push(`<!---->`);
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "text-sm" }, [createTextVNode(toDisplayString(formatQuota(account.usedMB)) + " / " + toDisplayString(formatQuota(account.quotaMB)) + " ", 1), account.quotaMB > 0 ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "mt-1 h-1.5 w-24 rounded-full bg-secondary"
																	}, [createVNode("div", {
																		class: ["h-1.5 rounded-full", account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																		style: { width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` }
																	}, null, 6)])) : createCommentVNode("", true)])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(formatQuota(account.usedMB))}`);
																	else return [createTextVNode(toDisplayString(formatQuota(account.usedMB)), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex items-center gap-2"${_scopeId}>`);
																		_push(ssrRenderComponent(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(account.status)}`);
																				else return [createTextVNode(toDisplayString(account.status), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(Switch_default, {
																			checked: account.status === "active",
																			"onUpdate:checked": ($event) => toggleStatus(account, $event)
																		}, null, _parent, _scopeId));
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(account.status), 1)]),
																		_: 2
																	}, 1032, ["variant"]), createVNode(Switch_default, {
																		checked: account.status === "active",
																		"onUpdate:checked": ($event) => toggleStatus(account, $event)
																	}, null, 8, ["checked", "onUpdate:checked"])])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never")}`);
																	else return [createTextVNode(toDisplayString(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never"), 1)];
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
																			title: "Reset password",
																			onClick: ($event) => {
																				passwordResetTarget.value = account;
																				newPassword.value = generatePassword();
																			}
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(KeyRound), { class: "h-4 w-4" }, null, _parent, _scopeId));
																				else return [createVNode(unref(KeyRound), { class: "h-4 w-4" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			title: "Delete account",
																			onClick: ($event) => accountToDelete.value = account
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
																		title: "Reset password",
																		onClick: ($event) => {
																			passwordResetTarget.value = account;
																			newPassword.value = generatePassword();
																		}
																	}, {
																		default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" })]),
																		_: 1
																	}, 8, ["onClick"]), createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		title: "Delete account",
																		onClick: ($event) => accountToDelete.value = account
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
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(filteredAccounts.value, (account) => {
														return openBlock(), createBlock("tr", {
															key: account.id,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(account.username), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, {
																class: "max-w-xs truncate font-mono text-xs",
																title: account.rootPath
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(account.rootPath), 1)]),
																_: 2
															}, 1032, ["title"]),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("div", { class: "text-sm" }, [createTextVNode(toDisplayString(formatQuota(account.usedMB)) + " / " + toDisplayString(formatQuota(account.quotaMB)) + " ", 1), account.quotaMB > 0 ? (openBlock(), createBlock("div", {
																	key: 0,
																	class: "mt-1 h-1.5 w-24 rounded-full bg-secondary"
																}, [createVNode("div", {
																	class: ["h-1.5 rounded-full", account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																	style: { width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` }
																}, null, 6)])) : createCommentVNode("", true)])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(formatQuota(account.usedMB)), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(account.status), 1)]),
																	_: 2
																}, 1032, ["variant"]), createVNode(Switch_default, {
																	checked: account.status === "active",
																	"onUpdate:checked": ($event) => toggleStatus(account, $event)
																}, null, 8, ["checked", "onUpdate:checked"])])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: "Reset password",
																	onClick: ($event) => {
																		passwordResetTarget.value = account;
																		newPassword.value = generatePassword();
																	}
																}, {
																	default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" })]),
																	_: 1
																}, 8, ["onClick"]), createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: "Delete account",
																	onClick: ($event) => accountToDelete.value = account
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
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Root Directory")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Quota")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Used")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Status")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("Last Login")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredAccounts.value, (account) => {
												return openBlock(), createBlock("tr", {
													key: account.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, { class: "font-mono font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(account.username), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, {
														class: "max-w-xs truncate font-mono text-xs",
														title: account.rootPath
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(account.rootPath), 1)]),
														_: 2
													}, 1032, ["title"]),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("div", { class: "text-sm" }, [createTextVNode(toDisplayString(formatQuota(account.usedMB)) + " / " + toDisplayString(formatQuota(account.quotaMB)) + " ", 1), account.quotaMB > 0 ? (openBlock(), createBlock("div", {
															key: 0,
															class: "mt-1 h-1.5 w-24 rounded-full bg-secondary"
														}, [createVNode("div", {
															class: ["h-1.5 rounded-full", account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
															style: { width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` }
														}, null, 6)])) : createCommentVNode("", true)])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(formatQuota(account.usedMB)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(account.status), 1)]),
															_: 2
														}, 1032, ["variant"]), createVNode(Switch_default, {
															checked: account.status === "active",
															"onUpdate:checked": ($event) => toggleStatus(account, $event)
														}, null, 8, ["checked", "onUpdate:checked"])])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															title: "Reset password",
															onClick: ($event) => {
																passwordResetTarget.value = account;
																newPassword.value = generatePassword();
															}
														}, {
															default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" })]),
															_: 1
														}, 8, ["onClick"]), createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															title: "Delete account",
															onClick: ($event) => accountToDelete.value = account
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 2
										}, 1024)];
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
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Root Directory")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Quota")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Used")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Last Login")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredAccounts.value, (account) => {
											return openBlock(), createBlock("tr", {
												key: account.id,
												class: "transition-colors hover:bg-muted/50"
											}, [
												createVNode(TableCell_default, { class: "font-mono font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(account.username), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, {
													class: "max-w-xs truncate font-mono text-xs",
													title: account.rootPath
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(account.rootPath), 1)]),
													_: 2
												}, 1032, ["title"]),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("div", { class: "text-sm" }, [createTextVNode(toDisplayString(formatQuota(account.usedMB)) + " / " + toDisplayString(formatQuota(account.quotaMB)) + " ", 1), account.quotaMB > 0 ? (openBlock(), createBlock("div", {
														key: 0,
														class: "mt-1 h-1.5 w-24 rounded-full bg-secondary"
													}, [createVNode("div", {
														class: ["h-1.5 rounded-full", account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
														style: { width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` }
													}, null, 6)])) : createCommentVNode("", true)])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(formatQuota(account.usedMB)), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(account.status), 1)]),
														_: 2
													}, 1032, ["variant"]), createVNode(Switch_default, {
														checked: account.status === "active",
														"onUpdate:checked": ($event) => toggleStatus(account, $event)
													}, null, 8, ["checked", "onUpdate:checked"])])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: "Reset password",
														onClick: ($event) => {
															passwordResetTarget.value = account;
															newPassword.value = generatePassword();
														}
													}, {
														default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" })]),
														_: 1
													}, 8, ["onClick"]), createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														title: "Delete account",
														onClick: ($event) => accountToDelete.value = account
													}, {
														default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
														_: 1
													}, 8, ["onClick"])])]),
													_: 2
												}, 1024)
											]);
										}), 128))]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)];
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
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Root Directory")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Quota")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Used")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Last Login")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredAccounts.value, (account) => {
										return openBlock(), createBlock("tr", {
											key: account.id,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, { class: "font-mono font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(account.username), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, {
												class: "max-w-xs truncate font-mono text-xs",
												title: account.rootPath
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(account.rootPath), 1)]),
												_: 2
											}, 1032, ["title"]),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("div", { class: "text-sm" }, [createTextVNode(toDisplayString(formatQuota(account.usedMB)) + " / " + toDisplayString(formatQuota(account.quotaMB)) + " ", 1), account.quotaMB > 0 ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mt-1 h-1.5 w-24 rounded-full bg-secondary"
												}, [createVNode("div", {
													class: ["h-1.5 rounded-full", account.usedMB / account.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
													style: { width: `${Math.min(100, account.usedMB / account.quotaMB * 100)}%` }
												}, null, 6)])) : createCommentVNode("", true)])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(formatQuota(account.usedMB)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: account.status === "active" ? "success" : "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(account.status), 1)]),
													_: 2
												}, 1032, ["variant"]), createVNode(Switch_default, {
													checked: account.status === "active",
													"onUpdate:checked": ($event) => toggleStatus(account, $event)
												}, null, 8, ["checked", "onUpdate:checked"])])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleString() : "Never"), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													title: "Reset password",
													onClick: ($event) => {
														passwordResetTarget.value = account;
														newPassword.value = generatePassword();
													}
												}, {
													default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" })]),
													_: 1
												}, 8, ["onClick"]), createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													title: "Delete account",
													onClick: ($event) => accountToDelete.value = account
												}, {
													default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
													_: 1
												}, 8, ["onClick"])])]),
												_: 2
											}, 1024)
										]);
									}), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1024)];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, { class: "mt-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4 text-sm" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-2 font-medium"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Server), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Connection Information </div><div class="mt-2 grid gap-2 font-mono text-xs text-muted-foreground md:grid-cols-3"${_scopeId}><div${_scopeId}>Host: <span class="text-foreground"${_scopeId}>${ssrInterpolate(connectionHost.value)}</span></div><div${_scopeId}>Port: <span class="text-foreground"${_scopeId}>21</span></div><div${_scopeId}>Protocol: <span class="text-foreground"${_scopeId}>FTP / FTPS (TLS)</span></div></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Server), { class: "h-4 w-4" }), createTextVNode(" Connection Information ")]), createVNode("div", { class: "mt-2 grid gap-2 font-mono text-xs text-muted-foreground md:grid-cols-3" }, [
									createVNode("div", null, [createTextVNode("Host: "), createVNode("span", { class: "text-foreground" }, toDisplayString(connectionHost.value), 1)]),
									createVNode("div", null, [createTextVNode("Port: "), createVNode("span", { class: "text-foreground" }, "21")]),
									createVNode("div", null, [createTextVNode("Protocol: "), createVNode("span", { class: "text-foreground" }, "FTP / FTPS (TLS)")])
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-4 text-sm" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Server), { class: "h-4 w-4" }), createTextVNode(" Connection Information ")]), createVNode("div", { class: "mt-2 grid gap-2 font-mono text-xs text-muted-foreground md:grid-cols-3" }, [
								createVNode("div", null, [createTextVNode("Host: "), createVNode("span", { class: "text-foreground" }, toDisplayString(connectionHost.value), 1)]),
								createVNode("div", null, [createTextVNode("Port: "), createVNode("span", { class: "text-foreground" }, "21")]),
								createVNode("div", null, [createTextVNode("Protocol: "), createVNode("span", { class: "text-foreground" }, "FTP / FTPS (TLS)")])
							])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(Dialog_default, {
				open: showCreateDialog.value,
				"onUpdate:open": ($event) => showCreateDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Create FTP Account`);
												else return [createTextVNode("Create FTP Account")];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Create FTP Account")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Username *`);
										else return [createTextVNode("Username *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.username,
									"onUpdate:modelValue": ($event) => form.value.username = $event,
									placeholder: "ftp_username",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Password *`);
										else return [createTextVNode("Password *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="flex gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.password,
									"onUpdate:modelValue": ($event) => form.value.password = $event,
									type: "text",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									variant: "outline",
									size: "sm",
									type: "button",
									onClick: ($event) => form.value.password = generatePassword()
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Generate`);
										else return [createTextVNode("Generate")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Root Directory *`);
										else return [createTextVNode("Root Directory *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.rootPath,
									"onUpdate:modelValue": ($event) => form.value.rootPath = $event,
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Quota (MB, 0 = unlimited)`);
										else return [createTextVNode("Quota (MB, 0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.quotaMB,
									"onUpdate:modelValue": ($event) => form.value.quotaMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => showCreateDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												disabled: saving.value,
												onClick: handleCreate
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(saving.value ? "Creating..." : "Create")}`);
													else return [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showCreateDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: handleCreate
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)]),
											_: 1
										}, 8, ["disabled"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode("Create FTP Account")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Username *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.username,
										"onUpdate:modelValue": ($event) => form.value.username = $event,
										placeholder: "ftp_username",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Password *")]),
										_: 1
									}), createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
										modelValue: form.value.password,
										"onUpdate:modelValue": ($event) => form.value.password = $event,
										type: "text",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
										variant: "outline",
										size: "sm",
										type: "button",
										onClick: ($event) => form.value.password = generatePassword()
									}, {
										default: withCtx(() => [createTextVNode("Generate")]),
										_: 1
									}, 8, ["onClick"])])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Root Directory *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.rootPath,
										"onUpdate:modelValue": ($event) => form.value.rootPath = $event,
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Quota (MB, 0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.quotaMB,
										"onUpdate:modelValue": ($event) => form.value.quotaMB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showCreateDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: saving.value,
										onClick: handleCreate
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)]),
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
									default: withCtx(() => [createTextVNode("Create FTP Account")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Username *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.username,
									"onUpdate:modelValue": ($event) => form.value.username = $event,
									placeholder: "ftp_username",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Password *")]),
									_: 1
								}), createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
									modelValue: form.value.password,
									"onUpdate:modelValue": ($event) => form.value.password = $event,
									type: "text",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
									variant: "outline",
									size: "sm",
									type: "button",
									onClick: ($event) => form.value.password = generatePassword()
								}, {
									default: withCtx(() => [createTextVNode("Generate")]),
									_: 1
								}, 8, ["onClick"])])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Root Directory *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.rootPath,
									"onUpdate:modelValue": ($event) => form.value.rootPath = $event,
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Quota (MB, 0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.quotaMB,
									"onUpdate:modelValue": ($event) => form.value.quotaMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showCreateDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: handleCreate
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)]),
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
			_push(ssrRenderComponent(Dialog_default, {
				open: !!passwordResetTarget.value,
				"onUpdate:open": ($event) => passwordResetTarget.value = null
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Reset Password: ${ssrInterpolate(passwordResetTarget.value?.username)}`);
												else return [createTextVNode("Reset Password: " + toDisplayString(passwordResetTarget.value?.username), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Reset Password: " + toDisplayString(passwordResetTarget.value?.username), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`New Password`);
										else return [createTextVNode("New Password")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="flex gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Input_default, {
									modelValue: newPassword.value,
									"onUpdate:modelValue": ($event) => newPassword.value = $event,
									type: "text",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									variant: "outline",
									size: "sm",
									type: "button",
									onClick: ($event) => newPassword.value = generatePassword()
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Generate`);
										else return [createTextVNode("Generate")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div></div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => passwordResetTarget.value = null
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, { onClick: handleResetPassword }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Update Password`);
													else return [createTextVNode("Update Password")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => passwordResetTarget.value = null
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleResetPassword }, {
											default: withCtx(() => [createTextVNode("Update Password")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode("Reset Password: " + toDisplayString(passwordResetTarget.value?.username), 1)]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("New Password")]),
									_: 1
								}), createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
									modelValue: newPassword.value,
									"onUpdate:modelValue": ($event) => newPassword.value = $event,
									type: "text",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
									variant: "outline",
									size: "sm",
									type: "button",
									onClick: ($event) => newPassword.value = generatePassword()
								}, {
									default: withCtx(() => [createTextVNode("Generate")]),
									_: 1
								}, 8, ["onClick"])])])]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => passwordResetTarget.value = null
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleResetPassword }, {
										default: withCtx(() => [createTextVNode("Update Password")]),
										_: 1
									})]),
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
									default: withCtx(() => [createTextVNode("Reset Password: " + toDisplayString(passwordResetTarget.value?.username), 1)]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("New Password")]),
								_: 1
							}), createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
								modelValue: newPassword.value,
								"onUpdate:modelValue": ($event) => newPassword.value = $event,
								type: "text",
								class: "font-mono"
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
								variant: "outline",
								size: "sm",
								type: "button",
								onClick: ($event) => newPassword.value = generatePassword()
							}, {
								default: withCtx(() => [createTextVNode("Generate")]),
								_: 1
							}, 8, ["onClick"])])])]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => passwordResetTarget.value = null
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleResetPassword }, {
									default: withCtx(() => [createTextVNode("Update Password")]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: !!accountToDelete.value,
				title: "Delete FTP account?",
				description: `This will permanently delete the FTP account ${accountToDelete.value?.username}. Files in the root directory will not be deleted.`,
				"confirm-label": "Delete",
				"onUpdate:open": ($event) => accountToDelete.value = null,
				onConfirm: confirmDelete
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/ftp.vue
var _sfc_setup = ftp_vue_vue_type_script_setup_true_lang_default.setup;
ftp_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ftp.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ftp_default = ftp_vue_vue_type_script_setup_true_lang_default;

export { ftp_default as default };
//# sourceMappingURL=ftp-uPeg_e_L.mjs.map
