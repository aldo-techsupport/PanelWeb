import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { T as Tabs_default, a as TabsList_default, b as TabsTrigger_default } from './TabsTrigger-aCzTw8G6.mjs';
import { T as TabsContent_default } from './TabsContent-C8xuSSxc.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { m as mailSettings, b as mailQueue, c as mailAliases, e as mailAccounts, f as mailDomains } from './modules-zpi8hKhr.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, withDirectives, vModelSelect, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr } from 'vue/server-renderer';
import { RefreshCw, Plus, Mail, Trash2 } from '@lucide/vue';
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
import './helpers-DOEFHo2z.mjs';

//#region app/services/mail.ts
/**
* Mail Server service.
*
* API CONTRACT (future backend):
*   GET/POST        /api/mail/domains
*   GET/POST        /api/mail/accounts
*   GET/POST        /api/mail/aliases
*   GET             /api/mail/queue
*   DELETE          /api/mail/queue/:id
*   GET/PUT         /api/mail/settings
*
* The server agent will map these operations to Postfix/Dovecot/Rspamd.
*/
var state = {
	domains: clone(mailDomains),
	accounts: clone(mailAccounts),
	aliases: clone(mailAliases),
	queue: clone(mailQueue),
	settings: clone(mailSettings)
};
var mailService = {
	listDomains() {
		return mockResult(() => clone(state.domains));
	},
	createDomain(domain, quotaMB) {
		return mockMutation(() => {
			const mailDomain = {
				id: `mdom-${Date.now()}`,
				domain,
				accountCount: 0,
				aliasCount: 0,
				quotaMB,
				dkimEnabled: true,
				spfEnabled: true,
				dmarcEnabled: false,
				status: "active",
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.domains.unshift(mailDomain);
			return clone(mailDomain);
		}, 900);
	},
	deleteDomain(id) {
		return mockMutation(() => {
			state.domains = state.domains.filter((d) => d.id !== id);
			state.accounts = state.accounts.filter((a) => a.domainId !== id);
			state.aliases = state.aliases.filter((a) => a.domainId !== id);
		}, 800);
	},
	listAccounts(domainId) {
		return mockResult(() => {
			const accounts = domainId ? state.accounts.filter((a) => a.domainId === domainId) : state.accounts;
			return clone(accounts);
		});
	},
	createAccount(domainId, address, password, quotaMB) {
		return mockMutation(() => {
			const account = {
				id: `macc-${Date.now()}`,
				domainId,
				address,
				quotaMB,
				usedMB: 0,
				status: "active",
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.accounts.unshift(account);
			const domain = state.domains.find((d) => d.id === domainId);
			if (domain) domain.accountCount += 1;
			return clone(account);
		}, 800);
	},
	deleteAccount(id) {
		return mockMutation(() => {
			const account = state.accounts.find((a) => a.id === id);
			if (account) {
				const domain = state.domains.find((d) => d.id === account.domainId);
				if (domain) domain.accountCount = Math.max(0, domain.accountCount - 1);
			}
			state.accounts = state.accounts.filter((a) => a.id !== id);
		}, 600);
	},
	setAccountStatus(id, status) {
		return mockMutation(() => {
			const account = state.accounts.find((a) => a.id === id);
			if (!account) throw new Error("Mail account not found");
			account.status = status;
			return clone(account);
		}, 500);
	},
	listAliases(domainId) {
		return mockResult(() => {
			const aliases = domainId ? state.aliases.filter((a) => a.domainId === domainId) : state.aliases;
			return clone(aliases);
		});
	},
	createAlias(domainId, source, destination) {
		return mockMutation(() => {
			const alias = {
				id: `mal-${Date.now()}`,
				domainId,
				source,
				destination,
				active: true
			};
			state.aliases.unshift(alias);
			const domain = state.domains.find((d) => d.id === domainId);
			if (domain) domain.aliasCount += 1;
			return clone(alias);
		}, 600);
	},
	deleteAlias(id) {
		return mockMutation(() => {
			state.aliases = state.aliases.filter((a) => a.id !== id);
		}, 500);
	},
	listQueue() {
		return mockResult(() => clone(state.queue));
	},
	deleteQueueItem(id) {
		return mockMutation(() => {
			state.queue = state.queue.filter((q) => q.id !== id);
		}, 400);
	},
	flushQueue() {
		return mockMutation(() => {
			const count = state.queue.length;
			state.queue = [];
			return count;
		}, 900);
	},
	getSettings() {
		return mockResult(() => clone(state.settings));
	},
	updateSettings(patch) {
		return mockMutation(() => {
			Object.assign(state.settings, patch);
			return clone(state.settings);
		}, 700);
	}
};

//#region app/pages/mail.vue?vue&type=script&setup=true&lang.ts
var mail_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "mail",
	__ssrInlineRender: true,
	setup(__props) {
		const activeTab = ref("domains");
		const loading = ref(true);
		const domains = ref([]);
		const accounts = ref([]);
		const queue = ref([]);
		const settings = ref(null);
		const showDomainDialog = ref(false);
		const showAccountDialog = ref(false);
		const domainToDelete = ref(null);
		const saving = ref(false);
		const domainForm = ref({
			domain: "",
			quotaMB: 5120
		});
		const accountForm = ref({
			domainId: "",
			address: "",
			password: "",
			quotaMB: 1024
		});
		const domainMap = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const d of domains.value) map.set(d.id, d.domain);
			return map;
		});
		async function loadAll() {
			loading.value = true;
			try {
				const [d, a, q, s] = await Promise.all([
					mailService.listDomains(),
					mailService.listAccounts(),
					mailService.listQueue(),
					mailService.getSettings()
				]);
				domains.value = d;
				accounts.value = a;
				queue.value = q;
				settings.value = s;
			} finally {
				loading.value = false;
			}
		}
		async function createDomain() {
			if (!domainForm.value.domain) {
				toast.error("Domain is required");
				return;
			}
			saving.value = true;
			try {
				await mailService.createDomain(domainForm.value.domain, domainForm.value.quotaMB);
				toast.success("Mail domain created", { description: "DKIM/SPF records are available in DNS settings." });
				showDomainDialog.value = false;
				domainForm.value = {
					domain: "",
					quotaMB: 5120
				};
				await loadAll();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Failed to create domain");
			} finally {
				saving.value = false;
			}
		}
		async function createAccount() {
			if (!accountForm.value.domainId || !accountForm.value.address || !accountForm.value.password) {
				toast.error("All fields are required");
				return;
			}
			saving.value = true;
			try {
				await mailService.createAccount(accountForm.value.domainId, accountForm.value.address, accountForm.value.password, accountForm.value.quotaMB);
				toast.success("Mailbox created");
				showAccountDialog.value = false;
				accountForm.value = {
					domainId: "",
					address: "",
					password: "",
					quotaMB: 1024
				};
				await loadAll();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Failed to create account");
			} finally {
				saving.value = false;
			}
		}
		async function confirmDeleteDomain() {
			if (!domainToDelete.value) return;
			await mailService.deleteDomain(domainToDelete.value.id);
			toast.success("Mail domain deleted");
			domainToDelete.value = null;
			await loadAll();
		}
		async function deleteQueueItem(item) {
			await mailService.deleteQueueItem(item.id);
			toast.success("Queue item removed");
			await loadAll();
		}
		async function flushQueue() {
			const count = await mailService.flushQueue();
			toast.success(`Queue flushed (${count} messages)`);
			await loadAll();
		}
		async function saveSettings() {
			if (!settings.value) return;
			saving.value = true;
			try {
				await mailService.updateSettings(settings.value);
				toast.success("Mail settings saved");
			} finally {
				saving.value = false;
			}
		}
		function formatSize(bytes) {
			if (bytes >= 1048576) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
			return `${(bytes / 1024).toFixed(0)} KB`;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Mail Server",
				description: "Postfix/Dovecot mail management"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => loadAll()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Refresh `);
							} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => loadAll()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Tabs_default, {
				modelValue: activeTab.value,
				"onUpdate:modelValue": ($event) => activeTab.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(TabsList_default, { class: "mb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(TabsTrigger_default, { value: "domains" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Domains`);
											else return [createTextVNode("Domains")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "accounts" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Mailboxes`);
											else return [createTextVNode("Mailboxes")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "queue" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Queue (${ssrInterpolate(queue.value.length)})`);
											else return [createTextVNode("Queue (" + toDisplayString(queue.value.length) + ")", 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "settings" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Settings`);
											else return [createTextVNode("Settings")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(TabsTrigger_default, { value: "domains" }, {
										default: withCtx(() => [createTextVNode("Domains")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "accounts" }, {
										default: withCtx(() => [createTextVNode("Mailboxes")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "queue" }, {
										default: withCtx(() => [createTextVNode("Queue (" + toDisplayString(queue.value.length) + ")", 1)]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "settings" }, {
										default: withCtx(() => [createTextVNode("Settings")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(TabsContent_default, { value: "domains" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="mb-3 flex justify-end"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										size: "sm",
										onClick: ($event) => showDomainDialog.value = true
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Add Mail Domain `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mail Domain ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									if (!loading.value) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(Table_default, null, {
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
																								if (_push) _push(`Mailboxes`);
																								else return [createTextVNode("Mailboxes")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Quota`);
																								else return [createTextVNode("Quota")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`DKIM`);
																								else return [createTextVNode("DKIM")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`SPF`);
																								else return [createTextVNode("SPF")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`DMARC`);
																								else return [createTextVNode("DMARC")];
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
																							default: withCtx(() => [createTextVNode("Domain")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Mailboxes")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx(() => [createTextVNode("Quota")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx(() => [createTextVNode("DKIM")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx(() => [createTextVNode("SPF")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																							default: withCtx(() => [createTextVNode("DMARC")]),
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
																						default: withCtx(() => [createTextVNode("Domain")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Mailboxes")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode("Quota")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createTextVNode("DKIM")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createTextVNode("SPF")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createTextVNode("DMARC")]),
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
																				ssrRenderList(domains.value, (d) => {
																					_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) {
																								_push(`<div class="flex items-center gap-2 font-medium"${_scopeId}>`);
																								_push(ssrRenderComponent(unref(Mail), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
																								_push(` ${ssrInterpolate(d.domain)}</div>`);
																							} else return [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(d.accountCount)}`);
																							else return [createTextVNode(toDisplayString(d.accountCount), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`)}`);
																							else return [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(d.dkimEnabled ? "On" : "Off")}`);
																									else return [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(d.spfEnabled ? "On" : "Off")}`);
																									else return [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(d.dmarcEnabled ? "On" : "Off")}`);
																									else return [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(d.status)}`);
																									else return [createTextVNode(toDisplayString(d.status), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => domainToDelete.value = d
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																									else return [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => domainToDelete.value = d
																							}, {
																								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																								_: 1
																							}, 8, ["onClick"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(`</tr>`);
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
																				return openBlock(), createBlock("tr", {
																					key: d.id,
																					class: "transition-colors hover:bg-muted/50"
																				}, [
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "text-right" }, {
																						default: withCtx(() => [createVNode(Button_default, {
																							variant: "ghost",
																							size: "icon-sm",
																							onClick: ($event) => domainToDelete.value = d
																						}, {
																							default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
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
																				default: withCtx(() => [createTextVNode("Mailboxes")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode("Quota")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createTextVNode("DKIM")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createTextVNode("SPF")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createTextVNode("DMARC")]),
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
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
																		return openBlock(), createBlock("tr", {
																			key: d.id,
																			class: "transition-colors hover:bg-muted/50"
																		}, [
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "text-right" }, {
																				default: withCtx(() => [createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					onClick: ($event) => domainToDelete.value = d
																				}, {
																					default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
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
														if (domains.value.length === 0) _push(ssrRenderComponent(EmptyState_default, {
															title: "No mail domains",
															description: "Add a domain to start creating mailboxes."
														}, null, _parent, _scopeId));
														else _push(`<!---->`);
													} else return [createVNode(Table_default, null, {
														default: withCtx(() => [createVNode(TableHeader_default, null, {
															default: withCtx(() => [createVNode(TableRow_default, null, {
																default: withCtx(() => [
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Domain")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Mailboxes")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Quota")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createTextVNode("DKIM")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createTextVNode("SPF")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createTextVNode("DMARC")]),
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
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
																return openBlock(), createBlock("tr", {
																	key: d.id,
																	class: "transition-colors hover:bg-muted/50"
																}, [
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "text-right" }, {
																		default: withCtx(() => [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => domainToDelete.value = d
																		}, {
																			default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																			_: 1
																		}, 8, ["onClick"])]),
																		_: 2
																	}, 1024)
																]);
															}), 128))]),
															_: 1
														})]),
														_: 1
													}), domains.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
														key: 0,
														title: "No mail domains",
														description: "Add a domain to start creating mailboxes."
													})) : createCommentVNode("", true)];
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
																	default: withCtx(() => [createTextVNode("Mailboxes")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Quota")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("DKIM")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("SPF")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("DMARC")]),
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
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
															return openBlock(), createBlock("tr", {
																key: d.id,
																class: "transition-colors hover:bg-muted/50"
															}, [
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "text-right" }, {
																	default: withCtx(() => [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => domainToDelete.value = d
																	}, {
																		default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"])]),
																	_: 2
																}, 1024)
															]);
														}), 128))]),
														_: 1
													})]),
													_: 1
												}), domains.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
													key: 0,
													title: "No mail domains",
													description: "Add a domain to start creating mailboxes."
												})) : createCommentVNode("", true)]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent, _scopeId));
								} else return [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
									size: "sm",
									onClick: ($event) => showDomainDialog.value = true
								}, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mail Domain ")]),
									_: 1
								}, 8, ["onClick"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
										default: withCtx(() => [createVNode(Table_default, null, {
											default: withCtx(() => [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Domain")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Mailboxes")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Quota")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("DKIM")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("SPF")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("DMARC")]),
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
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
													return openBlock(), createBlock("tr", {
														key: d.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																onClick: ($event) => domainToDelete.value = d
															}, {
																default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																_: 1
															}, 8, ["onClick"])]),
															_: 2
														}, 1024)
													]);
												}), 128))]),
												_: 1
											})]),
											_: 1
										}), domains.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
											key: 0,
											title: "No mail domains",
											description: "Add a domain to start creating mailboxes."
										})) : createCommentVNode("", true)]),
										_: 1
									})]),
									_: 1
								})) : (openBlock(), createBlock(Skeleton_default, {
									key: 1,
									class: "h-64 w-full"
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(TabsContent_default, { value: "accounts" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="mb-3 flex justify-end"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										size: "sm",
										disabled: domains.value.length === 0,
										onClick: ($event) => showAccountDialog.value = true
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Add Mailbox `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mailbox ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									if (!loading.value) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(Table_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(TableHeader_default, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(TableRow_default, null, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) {
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Address`);
																								else return [createTextVNode("Address")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Quota Usage`);
																								else return [createTextVNode("Quota Usage")];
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
																							default: withCtx(() => [createTextVNode("Address")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx(() => [createTextVNode("Quota Usage")]),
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
																						default: withCtx(() => [createTextVNode("Address")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode("Quota Usage")]),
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
																				ssrRenderList(accounts.value, (a) => {
																					_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono font-medium" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(a.address)}@${ssrInterpolate(domainMap.value.get(a.domainId))}`);
																							else return [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`<div class="text-sm"${_scopeId}>${ssrInterpolate(a.usedMB)} / ${ssrInterpolate(a.quotaMB)} MB</div><div class="mt-1 h-1.5 w-24 rounded-full bg-secondary"${_scopeId}><div class="${ssrRenderClass([a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary", "h-1.5 rounded-full"])}" style="${ssrRenderStyle({ width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` })}"${_scopeId}></div></div>`);
																							else return [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																								class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																								style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
																							}, null, 6)])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(a.status)}`);
																									else return [createTextVNode(toDisplayString(a.status), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never")}`);
																							else return [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
																									else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" })];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																							}, {
																								default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																								_: 1
																							}, 8, ["onClick"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(`</tr>`);
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
																				return openBlock(), createBlock("tr", {
																					key: a.id,
																					class: "transition-colors hover:bg-muted/50"
																				}, [
																					createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																							class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																							style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
																						}, null, 6)])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "text-right" }, {
																						default: withCtx(() => [createVNode(Button_default, {
																							variant: "ghost",
																							size: "icon-sm",
																							onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																						}, {
																							default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																							_: 1
																						}, 8, ["onClick"])]),
																						_: 1
																					})
																				]);
																			}), 128))];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																} else return [createVNode(TableHeader_default, null, {
																	default: withCtx(() => [createVNode(TableRow_default, null, {
																		default: withCtx(() => [
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Address")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode("Quota Usage")]),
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
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
																		return openBlock(), createBlock("tr", {
																			key: a.id,
																			class: "transition-colors hover:bg-muted/50"
																		}, [
																			createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																					class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																					style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
																				}, null, 6)])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "text-right" }, {
																				default: withCtx(() => [createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																				}, {
																					default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																					_: 1
																				}, 8, ["onClick"])]),
																				_: 1
																			})
																		]);
																	}), 128))]),
																	_: 2
																}, 1024)];
															}),
															_: 1
														}, _parent, _scopeId));
														if (accounts.value.length === 0) _push(ssrRenderComponent(EmptyState_default, {
															title: "No mailboxes",
															description: "Create a mailbox for one of your mail domains."
														}, null, _parent, _scopeId));
														else _push(`<!---->`);
													} else return [createVNode(Table_default, null, {
														default: withCtx(() => [createVNode(TableHeader_default, null, {
															default: withCtx(() => [createVNode(TableRow_default, null, {
																default: withCtx(() => [
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Address")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Quota Usage")]),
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
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
																return openBlock(), createBlock("tr", {
																	key: a.id,
																	class: "transition-colors hover:bg-muted/50"
																}, [
																	createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																			class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																			style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
																		}, null, 6)])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "text-right" }, {
																		default: withCtx(() => [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																		}, {
																			default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																			_: 1
																		}, 8, ["onClick"])]),
																		_: 1
																	})
																]);
															}), 128))]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024), accounts.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
														key: 0,
														title: "No mailboxes",
														description: "Create a mailbox for one of your mail domains."
													})) : createCommentVNode("", true)];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
												default: withCtx(() => [createVNode(Table_default, null, {
													default: withCtx(() => [createVNode(TableHeader_default, null, {
														default: withCtx(() => [createVNode(TableRow_default, null, {
															default: withCtx(() => [
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Address")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Quota Usage")]),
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
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
															return openBlock(), createBlock("tr", {
																key: a.id,
																class: "transition-colors hover:bg-muted/50"
															}, [
																createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																		class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																		style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
																	}, null, 6)])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "text-right" }, {
																	default: withCtx(() => [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
																	}, {
																		default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																		_: 1
																	}, 8, ["onClick"])]),
																	_: 1
																})
															]);
														}), 128))]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024), accounts.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
													key: 0,
													title: "No mailboxes",
													description: "Create a mailbox for one of your mail domains."
												})) : createCommentVNode("", true)]),
												_: 2
											}, 1024)];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent, _scopeId));
								} else return [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
									size: "sm",
									disabled: domains.value.length === 0,
									onClick: ($event) => showAccountDialog.value = true
								}, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mailbox ")]),
									_: 1
								}, 8, ["disabled", "onClick"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
										default: withCtx(() => [createVNode(Table_default, null, {
											default: withCtx(() => [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Address")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Quota Usage")]),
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
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
													return openBlock(), createBlock("tr", {
														key: a.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, { class: "font-mono font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
																class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
																style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
															}, null, 6)])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
															}, {
																default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
																_: 1
															}, 8, ["onClick"])]),
															_: 1
														})
													]);
												}), 128))]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024), accounts.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
											key: 0,
											title: "No mailboxes",
											description: "Create a mailbox for one of your mail domains."
										})) : createCommentVNode("", true)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)) : (openBlock(), createBlock(Skeleton_default, {
									key: 1,
									class: "h-64 w-full"
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(TabsContent_default, { value: "queue" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="mb-3 flex justify-end"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "destructive",
										size: "sm",
										disabled: queue.value.length === 0,
										onClick: flushQueue
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Flush Queue `);
											} else return [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Flush Queue ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									if (!loading.value) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(Table_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(TableHeader_default, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(TableRow_default, null, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) {
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`From`);
																								else return [createTextVNode("From")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`To`);
																								else return [createTextVNode("To")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Subject`);
																								else return [createTextVNode("Subject")];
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
																							default: withCtx(() => [createTextVNode("From")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("To")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx(() => [createTextVNode("Subject")]),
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
																						default: withCtx(() => [createTextVNode("From")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("To")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode("Subject")]),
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
																				ssrRenderList(queue.value, (q) => {
																					_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(q.from)}`);
																							else return [createTextVNode(toDisplayString(q.from), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(q.to)}`);
																							else return [createTextVNode(toDisplayString(q.to), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(q.subject)}`);
																							else return [createTextVNode(toDisplayString(q.subject), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(formatSize(q.size))}`);
																							else return [createTextVNode(toDisplayString(formatSize(q.size)), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(q.status)}`);
																									else return [createTextVNode(toDisplayString(q.status), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => deleteQueueItem(q)
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																									else return [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								onClick: ($event) => deleteQueueItem(q)
																							}, {
																								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																								_: 1
																							}, 8, ["onClick"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(`</tr>`);
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
																				return openBlock(), createBlock("tr", {
																					key: q.id,
																					class: "transition-colors hover:bg-muted/50"
																				}, [
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "text-right" }, {
																						default: withCtx(() => [createVNode(Button_default, {
																							variant: "ghost",
																							size: "icon-sm",
																							onClick: ($event) => deleteQueueItem(q)
																						}, {
																							default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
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
																				default: withCtx(() => [createTextVNode("From")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("To")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode("Subject")]),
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
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
																		return openBlock(), createBlock("tr", {
																			key: q.id,
																			class: "transition-colors hover:bg-muted/50"
																		}, [
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "text-right" }, {
																				default: withCtx(() => [createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					onClick: ($event) => deleteQueueItem(q)
																				}, {
																					default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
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
														if (queue.value.length === 0) _push(ssrRenderComponent(EmptyState_default, {
															title: "Queue is empty",
															description: "No messages waiting for delivery."
														}, null, _parent, _scopeId));
														else _push(`<!---->`);
													} else return [createVNode(Table_default, null, {
														default: withCtx(() => [createVNode(TableHeader_default, null, {
															default: withCtx(() => [createVNode(TableRow_default, null, {
																default: withCtx(() => [
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("From")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("To")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Subject")]),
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
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
																return openBlock(), createBlock("tr", {
																	key: q.id,
																	class: "transition-colors hover:bg-muted/50"
																}, [
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "text-right" }, {
																		default: withCtx(() => [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => deleteQueueItem(q)
																		}, {
																			default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																			_: 1
																		}, 8, ["onClick"])]),
																		_: 2
																	}, 1024)
																]);
															}), 128))]),
															_: 1
														})]),
														_: 1
													}), queue.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
														key: 0,
														title: "Queue is empty",
														description: "No messages waiting for delivery."
													})) : createCommentVNode("", true)];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
												default: withCtx(() => [createVNode(Table_default, null, {
													default: withCtx(() => [createVNode(TableHeader_default, null, {
														default: withCtx(() => [createVNode(TableRow_default, null, {
															default: withCtx(() => [
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("From")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("To")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Subject")]),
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
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
															return openBlock(), createBlock("tr", {
																key: q.id,
																class: "transition-colors hover:bg-muted/50"
															}, [
																createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "text-sm" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, null, {
																	default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																		_: 2
																	}, 1032, ["variant"])]),
																	_: 2
																}, 1024),
																createVNode(TableCell_default, { class: "text-right" }, {
																	default: withCtx(() => [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => deleteQueueItem(q)
																	}, {
																		default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"])]),
																	_: 2
																}, 1024)
															]);
														}), 128))]),
														_: 1
													})]),
													_: 1
												}), queue.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
													key: 0,
													title: "Queue is empty",
													description: "No messages waiting for delivery."
												})) : createCommentVNode("", true)]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent, _scopeId));
								} else return [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
									variant: "destructive",
									size: "sm",
									disabled: queue.value.length === 0,
									onClick: flushQueue
								}, {
									default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Flush Queue ")]),
									_: 1
								}, 8, ["disabled"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
										default: withCtx(() => [createVNode(Table_default, null, {
											default: withCtx(() => [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("From")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("To")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Subject")]),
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
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
													return openBlock(), createBlock("tr", {
														key: q.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																onClick: ($event) => deleteQueueItem(q)
															}, {
																default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																_: 1
															}, 8, ["onClick"])]),
															_: 2
														}, 1024)
													]);
												}), 128))]),
												_: 1
											})]),
											_: 1
										}), queue.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
											key: 0,
											title: "Queue is empty",
											description: "No messages waiting for delivery."
										})) : createCommentVNode("", true)]),
										_: 1
									})]),
									_: 1
								})) : (openBlock(), createBlock(Skeleton_default, {
									key: 1,
									class: "h-64 w-full"
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(TabsContent_default, { value: "settings" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (settings.value) _push(ssrRenderComponent(Card_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(CardContent_default, { class: "space-y-6 p-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="grid gap-6 md:grid-cols-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`SMTP`);
																else return [createTextVNode("SMTP")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Port ${ssrInterpolate(settings.value.smtpPort)} / ${ssrInterpolate(settings.value.smtpsPort)} (TLS)</p></div>`);
														_push(ssrRenderComponent(Switch_default, {
															checked: settings.value.smtpEnabled,
															"onUpdate:checked": ($event) => settings.value.smtpEnabled = $event
														}, null, _parent, _scopeId));
														_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`IMAP`);
																else return [createTextVNode("IMAP")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Port ${ssrInterpolate(settings.value.imapPort)} / ${ssrInterpolate(settings.value.imapsPort)} (TLS)</p></div>`);
														_push(ssrRenderComponent(Switch_default, {
															checked: settings.value.imapEnabled,
															"onUpdate:checked": ($event) => settings.value.imapEnabled = $event
														}, null, _parent, _scopeId));
														_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`POP3`);
																else return [createTextVNode("POP3")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Port ${ssrInterpolate(settings.value.pop3Port)} / ${ssrInterpolate(settings.value.pop3sPort)} (TLS)</p></div>`);
														_push(ssrRenderComponent(Switch_default, {
															checked: settings.value.pop3Enabled,
															"onUpdate:checked": ($event) => settings.value.pop3Enabled = $event
														}, null, _parent, _scopeId));
														_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Anti-Spam (Rspamd)`);
																else return [createTextVNode("Anti-Spam (Rspamd)")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Spam filtering and greylisting</p></div>`);
														_push(ssrRenderComponent(Switch_default, {
															checked: settings.value.antiSpamEnabled,
															"onUpdate:checked": ($event) => settings.value.antiSpamEnabled = $event
														}, null, _parent, _scopeId));
														_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`TLS/SSL`);
																else return [createTextVNode("TLS/SSL")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Encrypted connections only</p></div>`);
														_push(ssrRenderComponent(Switch_default, {
															checked: settings.value.tlsEnabled,
															"onUpdate:checked": ($event) => settings.value.tlsEnabled = $event
														}, null, _parent, _scopeId));
														_push(`</div><div${_scopeId}>`);
														_push(ssrRenderComponent(Label_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Max Message Size (MB)`);
																else return [createTextVNode("Max Message Size (MB)")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(Input_default, {
															modelValue: settings.value.maxMessageSizeMB,
															"onUpdate:modelValue": ($event) => settings.value.maxMessageSizeMB = $event,
															modelModifiers: { number: true },
															type: "number",
															min: "1",
															class: "mt-1"
														}, null, _parent, _scopeId));
														_push(`</div></div><div class="flex justify-end"${_scopeId}>`);
														_push(ssrRenderComponent(Button_default, {
															disabled: saving.value,
															onClick: saveSettings
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(saving.value ? "Saving..." : "Save Settings")}`);
																else return [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Settings"), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`</div>`);
													} else return [createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
														createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("SMTP")]),
															_: 1
														}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.smtpPort) + " / " + toDisplayString(settings.value.smtpsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
															checked: settings.value.smtpEnabled,
															"onUpdate:checked": ($event) => settings.value.smtpEnabled = $event
														}, null, 8, ["checked", "onUpdate:checked"])]),
														createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("IMAP")]),
															_: 1
														}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.imapPort) + " / " + toDisplayString(settings.value.imapsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
															checked: settings.value.imapEnabled,
															"onUpdate:checked": ($event) => settings.value.imapEnabled = $event
														}, null, 8, ["checked", "onUpdate:checked"])]),
														createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("POP3")]),
															_: 1
														}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.pop3Port) + " / " + toDisplayString(settings.value.pop3sPort) + " (TLS)", 1)]), createVNode(Switch_default, {
															checked: settings.value.pop3Enabled,
															"onUpdate:checked": ($event) => settings.value.pop3Enabled = $event
														}, null, 8, ["checked", "onUpdate:checked"])]),
														createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("Anti-Spam (Rspamd)")]),
															_: 1
														}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Spam filtering and greylisting")]), createVNode(Switch_default, {
															checked: settings.value.antiSpamEnabled,
															"onUpdate:checked": ($event) => settings.value.antiSpamEnabled = $event
														}, null, 8, ["checked", "onUpdate:checked"])]),
														createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("TLS/SSL")]),
															_: 1
														}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Encrypted connections only")]), createVNode(Switch_default, {
															checked: settings.value.tlsEnabled,
															"onUpdate:checked": ($event) => settings.value.tlsEnabled = $event
														}, null, 8, ["checked", "onUpdate:checked"])]),
														createVNode("div", null, [createVNode(Label_default, null, {
															default: withCtx(() => [createTextVNode("Max Message Size (MB)")]),
															_: 1
														}), createVNode(Input_default, {
															modelValue: settings.value.maxMessageSizeMB,
															"onUpdate:modelValue": ($event) => settings.value.maxMessageSizeMB = $event,
															modelModifiers: { number: true },
															type: "number",
															min: "1",
															class: "mt-1"
														}, null, 8, ["modelValue", "onUpdate:modelValue"])])
													]), createVNode("div", { class: "flex justify-end" }, [createVNode(Button_default, {
														disabled: saving.value,
														onClick: saveSettings
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Settings"), 1)]),
														_: 1
													}, 8, ["disabled"])])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(CardContent_default, { class: "space-y-6 p-5" }, {
												default: withCtx(() => [createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
													createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("SMTP")]),
														_: 1
													}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.smtpPort) + " / " + toDisplayString(settings.value.smtpsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
														checked: settings.value.smtpEnabled,
														"onUpdate:checked": ($event) => settings.value.smtpEnabled = $event
													}, null, 8, ["checked", "onUpdate:checked"])]),
													createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("IMAP")]),
														_: 1
													}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.imapPort) + " / " + toDisplayString(settings.value.imapsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
														checked: settings.value.imapEnabled,
														"onUpdate:checked": ($event) => settings.value.imapEnabled = $event
													}, null, 8, ["checked", "onUpdate:checked"])]),
													createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("POP3")]),
														_: 1
													}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.pop3Port) + " / " + toDisplayString(settings.value.pop3sPort) + " (TLS)", 1)]), createVNode(Switch_default, {
														checked: settings.value.pop3Enabled,
														"onUpdate:checked": ($event) => settings.value.pop3Enabled = $event
													}, null, 8, ["checked", "onUpdate:checked"])]),
													createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("Anti-Spam (Rspamd)")]),
														_: 1
													}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Spam filtering and greylisting")]), createVNode(Switch_default, {
														checked: settings.value.antiSpamEnabled,
														"onUpdate:checked": ($event) => settings.value.antiSpamEnabled = $event
													}, null, 8, ["checked", "onUpdate:checked"])]),
													createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("TLS/SSL")]),
														_: 1
													}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Encrypted connections only")]), createVNode(Switch_default, {
														checked: settings.value.tlsEnabled,
														"onUpdate:checked": ($event) => settings.value.tlsEnabled = $event
													}, null, 8, ["checked", "onUpdate:checked"])]),
													createVNode("div", null, [createVNode(Label_default, null, {
														default: withCtx(() => [createTextVNode("Max Message Size (MB)")]),
														_: 1
													}), createVNode(Input_default, {
														modelValue: settings.value.maxMessageSizeMB,
														"onUpdate:modelValue": ($event) => settings.value.maxMessageSizeMB = $event,
														modelModifiers: { number: true },
														type: "number",
														min: "1",
														class: "mt-1"
													}, null, 8, ["modelValue", "onUpdate:modelValue"])])
												]), createVNode("div", { class: "flex justify-end" }, [createVNode(Button_default, {
													disabled: saving.value,
													onClick: saveSettings
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Settings"), 1)]),
													_: 1
												}, 8, ["disabled"])])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent, _scopeId));
								} else return [settings.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "space-y-6 p-5" }, {
										default: withCtx(() => [createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("SMTP")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.smtpPort) + " / " + toDisplayString(settings.value.smtpsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
												checked: settings.value.smtpEnabled,
												"onUpdate:checked": ($event) => settings.value.smtpEnabled = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("IMAP")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.imapPort) + " / " + toDisplayString(settings.value.imapsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
												checked: settings.value.imapEnabled,
												"onUpdate:checked": ($event) => settings.value.imapEnabled = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("POP3")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.pop3Port) + " / " + toDisplayString(settings.value.pop3sPort) + " (TLS)", 1)]), createVNode(Switch_default, {
												checked: settings.value.pop3Enabled,
												"onUpdate:checked": ($event) => settings.value.pop3Enabled = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Anti-Spam (Rspamd)")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Spam filtering and greylisting")]), createVNode(Switch_default, {
												checked: settings.value.antiSpamEnabled,
												"onUpdate:checked": ($event) => settings.value.antiSpamEnabled = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("TLS/SSL")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Encrypted connections only")]), createVNode(Switch_default, {
												checked: settings.value.tlsEnabled,
												"onUpdate:checked": ($event) => settings.value.tlsEnabled = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Max Message Size (MB)")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: settings.value.maxMessageSizeMB,
												"onUpdate:modelValue": ($event) => settings.value.maxMessageSizeMB = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "1",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])])
										]), createVNode("div", { class: "flex justify-end" }, [createVNode(Button_default, {
											disabled: saving.value,
											onClick: saveSettings
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Settings"), 1)]),
											_: 1
										}, 8, ["disabled"])])]),
										_: 1
									})]),
									_: 1
								})) : (openBlock(), createBlock(Skeleton_default, {
									key: 1,
									class: "h-64 w-full"
								}))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(TabsList_default, { class: "mb-4" }, {
							default: withCtx(() => [
								createVNode(TabsTrigger_default, { value: "domains" }, {
									default: withCtx(() => [createTextVNode("Domains")]),
									_: 1
								}),
								createVNode(TabsTrigger_default, { value: "accounts" }, {
									default: withCtx(() => [createTextVNode("Mailboxes")]),
									_: 1
								}),
								createVNode(TabsTrigger_default, { value: "queue" }, {
									default: withCtx(() => [createTextVNode("Queue (" + toDisplayString(queue.value.length) + ")", 1)]),
									_: 1
								}),
								createVNode(TabsTrigger_default, { value: "settings" }, {
									default: withCtx(() => [createTextVNode("Settings")]),
									_: 1
								})
							]),
							_: 1
						}),
						createVNode(TabsContent_default, { value: "domains" }, {
							default: withCtx(() => [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
								size: "sm",
								onClick: ($event) => showDomainDialog.value = true
							}, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mail Domain ")]),
								_: 1
							}, 8, ["onClick"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
								default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
									default: withCtx(() => [createVNode(Table_default, null, {
										default: withCtx(() => [createVNode(TableHeader_default, null, {
											default: withCtx(() => [createVNode(TableRow_default, null, {
												default: withCtx(() => [
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Domain")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Mailboxes")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Quota")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("DKIM")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("SPF")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("DMARC")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
												return openBlock(), createBlock("tr", {
													key: d.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2 font-medium" }, [createVNode(unref(Mail), { class: "h-4 w-4 text-primary" }), createTextVNode(" " + toDisplayString(d.domain), 1)])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(d.accountCount), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(d.quotaMB >= 1024 ? `${d.quotaMB / 1024} GB` : `${d.quotaMB} MB`), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createVNode(Badge_default, { variant: d.dkimEnabled ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.dkimEnabled ? "On" : "Off"), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createVNode(Badge_default, { variant: d.spfEnabled ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.spfEnabled ? "On" : "Off"), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createVNode(Badge_default, { variant: d.dmarcEnabled ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.dmarcEnabled ? "On" : "Off"), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: d.status === "active" ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(d.status), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => domainToDelete.value = d
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									}), domains.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
										key: 0,
										title: "No mail domains",
										description: "Add a domain to start creating mailboxes."
									})) : createCommentVNode("", true)]),
									_: 1
								})]),
								_: 1
							})) : (openBlock(), createBlock(Skeleton_default, {
								key: 1,
								class: "h-64 w-full"
							}))]),
							_: 1
						}),
						createVNode(TabsContent_default, { value: "accounts" }, {
							default: withCtx(() => [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
								size: "sm",
								disabled: domains.value.length === 0,
								onClick: ($event) => showAccountDialog.value = true
							}, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Mailbox ")]),
								_: 1
							}, 8, ["disabled", "onClick"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
								default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
									default: withCtx(() => [createVNode(Table_default, null, {
										default: withCtx(() => [createVNode(TableHeader_default, null, {
											default: withCtx(() => [createVNode(TableRow_default, null, {
												default: withCtx(() => [
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Address")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Quota Usage")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(accounts.value, (a) => {
												return openBlock(), createBlock("tr", {
													key: a.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, { class: "font-mono font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(a.address) + "@" + toDisplayString(domainMap.value.get(a.domainId)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createVNode("div", { class: "text-sm" }, toDisplayString(a.usedMB) + " / " + toDisplayString(a.quotaMB) + " MB", 1), createVNode("div", { class: "mt-1 h-1.5 w-24 rounded-full bg-secondary" }, [createVNode("div", {
															class: ["h-1.5 rounded-full", a.usedMB / a.quotaMB > .9 ? "bg-destructive" : "bg-primary"],
															style: { width: `${Math.min(100, a.usedMB / a.quotaMB * 100)}%` }
														}, null, 6)])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: a.status === "active" ? "success" : "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(a.status), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(a.lastLoginAt ? new Date(a.lastLoginAt).toLocaleString() : "Never"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => unref(toast).info("Password reset", { description: "Reset flow available when backend connects." })
														}, {
															default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
															_: 1
														}, 8, ["onClick"])]),
														_: 1
													})
												]);
											}), 128))]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024), accounts.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
										key: 0,
										title: "No mailboxes",
										description: "Create a mailbox for one of your mail domains."
									})) : createCommentVNode("", true)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)) : (openBlock(), createBlock(Skeleton_default, {
								key: 1,
								class: "h-64 w-full"
							}))]),
							_: 2
						}, 1024),
						createVNode(TabsContent_default, { value: "queue" }, {
							default: withCtx(() => [createVNode("div", { class: "mb-3 flex justify-end" }, [createVNode(Button_default, {
								variant: "destructive",
								size: "sm",
								disabled: queue.value.length === 0,
								onClick: flushQueue
							}, {
								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Flush Queue ")]),
								_: 1
							}, 8, ["disabled"])]), !loading.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
								default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
									default: withCtx(() => [createVNode(Table_default, null, {
										default: withCtx(() => [createVNode(TableHeader_default, null, {
											default: withCtx(() => [createVNode(TableRow_default, null, {
												default: withCtx(() => [
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("From")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("To")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Subject")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(queue.value, (q) => {
												return openBlock(), createBlock("tr", {
													key: q.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, { class: "font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(q.from), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(q.to), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden max-w-xs truncate md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(q.subject), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(formatSize(q.size)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: q.status === "queued" ? "secondary" : q.status === "sending" ? "success" : q.status === "deferred" ? "warning" : "destructive" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(q.status), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => deleteQueueItem(q)
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									}), queue.value.length === 0 ? (openBlock(), createBlock(EmptyState_default, {
										key: 0,
										title: "Queue is empty",
										description: "No messages waiting for delivery."
									})) : createCommentVNode("", true)]),
									_: 1
								})]),
								_: 1
							})) : (openBlock(), createBlock(Skeleton_default, {
								key: 1,
								class: "h-64 w-full"
							}))]),
							_: 1
						}),
						createVNode(TabsContent_default, { value: "settings" }, {
							default: withCtx(() => [settings.value ? (openBlock(), createBlock(Card_default, { key: 0 }, {
								default: withCtx(() => [createVNode(CardContent_default, { class: "space-y-6 p-5" }, {
									default: withCtx(() => [createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("SMTP")]),
											_: 1
										}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.smtpPort) + " / " + toDisplayString(settings.value.smtpsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
											checked: settings.value.smtpEnabled,
											"onUpdate:checked": ($event) => settings.value.smtpEnabled = $event
										}, null, 8, ["checked", "onUpdate:checked"])]),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("IMAP")]),
											_: 1
										}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.imapPort) + " / " + toDisplayString(settings.value.imapsPort) + " (TLS)", 1)]), createVNode(Switch_default, {
											checked: settings.value.imapEnabled,
											"onUpdate:checked": ($event) => settings.value.imapEnabled = $event
										}, null, 8, ["checked", "onUpdate:checked"])]),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("POP3")]),
											_: 1
										}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Port " + toDisplayString(settings.value.pop3Port) + " / " + toDisplayString(settings.value.pop3sPort) + " (TLS)", 1)]), createVNode(Switch_default, {
											checked: settings.value.pop3Enabled,
											"onUpdate:checked": ($event) => settings.value.pop3Enabled = $event
										}, null, 8, ["checked", "onUpdate:checked"])]),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Anti-Spam (Rspamd)")]),
											_: 1
										}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Spam filtering and greylisting")]), createVNode(Switch_default, {
											checked: settings.value.antiSpamEnabled,
											"onUpdate:checked": ($event) => settings.value.antiSpamEnabled = $event
										}, null, 8, ["checked", "onUpdate:checked"])]),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("TLS/SSL")]),
											_: 1
										}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Encrypted connections only")]), createVNode(Switch_default, {
											checked: settings.value.tlsEnabled,
											"onUpdate:checked": ($event) => settings.value.tlsEnabled = $event
										}, null, 8, ["checked", "onUpdate:checked"])]),
										createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Max Message Size (MB)")]),
											_: 1
										}), createVNode(Input_default, {
											modelValue: settings.value.maxMessageSizeMB,
											"onUpdate:modelValue": ($event) => settings.value.maxMessageSizeMB = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "1",
											class: "mt-1"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])])
									]), createVNode("div", { class: "flex justify-end" }, [createVNode(Button_default, {
										disabled: saving.value,
										onClick: saveSettings
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Settings"), 1)]),
										_: 1
									}, 8, ["disabled"])])]),
									_: 1
								})]),
								_: 1
							})) : (openBlock(), createBlock(Skeleton_default, {
								key: 1,
								class: "h-64 w-full"
							}))]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Dialog_default, {
				open: showDomainDialog.value,
				"onUpdate:open": ($event) => showDomainDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Add Mail Domain`);
												else return [createTextVNode("Add Mail Domain")];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Add Mail Domain")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Domain *`);
										else return [createTextVNode("Domain *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: domainForm.value.domain,
									"onUpdate:modelValue": ($event) => domainForm.value.domain = $event,
									placeholder: "example.com",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Total Quota (MB)`);
										else return [createTextVNode("Total Quota (MB)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: domainForm.value.quotaMB,
									"onUpdate:modelValue": ($event) => domainForm.value.quotaMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, _parent, _scopeId));
								_push(`</div><p class="text-xs text-muted-foreground"${_scopeId}> DKIM keys will be generated automatically. Add the SPF, DKIM and DMARC records to DNS for delivery. </p></div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => showDomainDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												disabled: saving.value,
												onClick: createDomain
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(saving.value ? "Creating..." : "Create")}`);
													else return [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showDomainDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: createDomain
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
										default: withCtx(() => [createTextVNode("Add Mail Domain")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Domain *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: domainForm.value.domain,
										"onUpdate:modelValue": ($event) => domainForm.value.domain = $event,
										placeholder: "example.com",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Total Quota (MB)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: domainForm.value.quotaMB,
										"onUpdate:modelValue": ($event) => domainForm.value.quotaMB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("p", { class: "text-xs text-muted-foreground" }, " DKIM keys will be generated automatically. Add the SPF, DKIM and DMARC records to DNS for delivery. ")
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showDomainDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: saving.value,
										onClick: createDomain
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
									default: withCtx(() => [createTextVNode("Add Mail Domain")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Domain *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: domainForm.value.domain,
									"onUpdate:modelValue": ($event) => domainForm.value.domain = $event,
									placeholder: "example.com",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Total Quota (MB)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: domainForm.value.quotaMB,
									"onUpdate:modelValue": ($event) => domainForm.value.quotaMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("p", { class: "text-xs text-muted-foreground" }, " DKIM keys will be generated automatically. Add the SPF, DKIM and DMARC records to DNS for delivery. ")
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showDomainDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: createDomain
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
				open: showAccountDialog.value,
				"onUpdate:open": ($event) => showAccountDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Create Mailbox`);
												else return [createTextVNode("Create Mailbox")];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Create Mailbox")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Domain *`);
										else return [createTextVNode("Domain *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<select class="w-full rounded-md border bg-background px-3 py-2 text-sm"${_scopeId}><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(accountForm.value.domainId) ? ssrLooseContain(accountForm.value.domainId, "") : ssrLooseEqual(accountForm.value.domainId, "")) ? " selected" : ""}${_scopeId}>Select domain</option><!--[-->`);
								ssrRenderList(domains.value, (d) => {
									_push(`<option${ssrRenderAttr("value", d.id)}${ssrIncludeBooleanAttr(Array.isArray(accountForm.value.domainId) ? ssrLooseContain(accountForm.value.domainId, d.id) : ssrLooseEqual(accountForm.value.domainId, d.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(d.domain)}</option>`);
								});
								_push(`<!--]--></select></div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Mailbox Name *`);
										else return [createTextVNode("Mailbox Name *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: accountForm.value.address,
									"onUpdate:modelValue": ($event) => accountForm.value.address = $event,
									placeholder: "info",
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
								_push(ssrRenderComponent(Input_default, {
									modelValue: accountForm.value.password,
									"onUpdate:modelValue": ($event) => accountForm.value.password = $event,
									type: "password"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Quota (MB)`);
										else return [createTextVNode("Quota (MB)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: accountForm.value.quotaMB,
									"onUpdate:modelValue": ($event) => accountForm.value.quotaMB = $event,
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
												onClick: ($event) => showAccountDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												disabled: saving.value,
												onClick: createAccount
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(saving.value ? "Creating..." : "Create")}`);
													else return [createTextVNode(toDisplayString(saving.value ? "Creating..." : "Create"), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showAccountDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: createAccount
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
										default: withCtx(() => [createTextVNode("Create Mailbox")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Domain *")]),
										_: 1
									}), withDirectives(createVNode("select", {
										"onUpdate:modelValue": ($event) => accountForm.value.domainId = $event,
										class: "w-full rounded-md border bg-background px-3 py-2 text-sm"
									}, [createVNode("option", {
										value: "",
										disabled: ""
									}, "Select domain"), (openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
										return openBlock(), createBlock("option", {
											key: d.id,
											value: d.id
										}, toDisplayString(d.domain), 9, ["value"]);
									}), 128))], 8, ["onUpdate:modelValue"]), [[vModelSelect, accountForm.value.domainId]])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Mailbox Name *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: accountForm.value.address,
										"onUpdate:modelValue": ($event) => accountForm.value.address = $event,
										placeholder: "info",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Password *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: accountForm.value.password,
										"onUpdate:modelValue": ($event) => accountForm.value.password = $event,
										type: "password"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Quota (MB)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: accountForm.value.quotaMB,
										"onUpdate:modelValue": ($event) => accountForm.value.quotaMB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showAccountDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: saving.value,
										onClick: createAccount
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
									default: withCtx(() => [createTextVNode("Create Mailbox")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Domain *")]),
									_: 1
								}), withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => accountForm.value.domainId = $event,
									class: "w-full rounded-md border bg-background px-3 py-2 text-sm"
								}, [createVNode("option", {
									value: "",
									disabled: ""
								}, "Select domain"), (openBlock(true), createBlock(Fragment, null, renderList(domains.value, (d) => {
									return openBlock(), createBlock("option", {
										key: d.id,
										value: d.id
									}, toDisplayString(d.domain), 9, ["value"]);
								}), 128))], 8, ["onUpdate:modelValue"]), [[vModelSelect, accountForm.value.domainId]])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Mailbox Name *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: accountForm.value.address,
									"onUpdate:modelValue": ($event) => accountForm.value.address = $event,
									placeholder: "info",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Password *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: accountForm.value.password,
									"onUpdate:modelValue": ($event) => accountForm.value.password = $event,
									type: "password"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Quota (MB)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: accountForm.value.quotaMB,
									"onUpdate:modelValue": ($event) => accountForm.value.quotaMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showAccountDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: createAccount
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
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: !!domainToDelete.value,
				title: "Delete mail domain?",
				description: `All mailboxes and aliases for ${domainToDelete.value?.domain} will be removed.`,
				"confirm-label": "Delete",
				"onUpdate:open": ($event) => domainToDelete.value = null,
				onConfirm: confirmDeleteDomain
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/mail.vue
var _sfc_setup = mail_vue_vue_type_script_setup_true_lang_default.setup;
mail_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/mail.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var mail_default = mail_vue_vue_type_script_setup_true_lang_default;

export { mail_default as default };
//# sourceMappingURL=mail-DBg0VzpH.mjs.map
