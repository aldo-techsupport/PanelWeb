import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { c as cn } from './utils-BfrtGQwS.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, createVNode, unref, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Plus, KeyRound, Copy, Trash2 } from '@lucide/vue';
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
import 'clsx';
import 'tailwind-merge';
import 'reka-ui';
import 'class-variance-authority';
import '@vueuse/core';

//#region app/components/AvatarFallback.vue?vue&type=script&setup=true&lang.ts
var AvatarFallback_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AvatarFallback",
	__ssrInlineRender: true,
	props: {
		fallback: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: unref(cn)("flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary font-semibold", props.class) }, _attrs))}>${ssrInterpolate(__props.fallback)}</span>`);
		};
	}
});
//#endregion
//#region app/components/AvatarFallback.vue
var _sfc_setup$1 = AvatarFallback_vue_vue_type_script_setup_true_lang_default.setup;
AvatarFallback_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AvatarFallback.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AvatarFallback_default = Object.assign(AvatarFallback_vue_vue_type_script_setup_true_lang_default, { __name: "AvatarFallback" });
//#endregion
//#region app/pages/settings.vue?vue&type=script&setup=true&lang.ts
var settings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "settings",
	__ssrInlineRender: true,
	setup(__props) {
		const serverName = ref("mypanel-srv-01");
		const timezone = ref("UTC");
		const language = ref("en-US");
		const users = ref([{
			id: "usr_01",
			name: "Admin User",
			email: "admin@example.com",
			role: "administrator",
			lastLogin: "2h ago"
		}, {
			id: "usr_02",
			name: "Developer",
			email: "dev@example.com",
			role: "developer",
			lastLogin: "1d ago"
		}]);
		const apiKeyLabel = ref("");
		const apiKeys = ref([{
			id: "key_01",
			label: "Production Backup",
			prefix: "mp_live_x7Kq…",
			createdAt: "6mo ago",
			lastUsed: null
		}, {
			id: "key_02",
			label: "Staging CI",
			prefix: "mp_live_9aLm…",
			createdAt: "2mo ago",
			lastUsed: "8h ago"
		}]);
		async function copy(value) {
			await (void 0).clipboard.writeText(value);
			toast.success("Copied to clipboard");
		}
		function addApiKey() {
			if (!apiKeyLabel.value.trim()) {
				toast.error("Please enter a label for the API key");
				return;
			}
			const newKey = {
				id: `key_${Date.now()}`,
				label: apiKeyLabel.value.trim(),
				prefix: `mp_live_${Math.random().toString(36).slice(2, 6)}…`,
				createdAt: "just now",
				lastUsed: null
			};
			apiKeys.value.unshift(newKey);
			apiKeyLabel.value = "";
			toast.success("API key created");
		}
		function removeApiKey(id) {
			apiKeys.value = apiKeys.value.filter((k) => k.id !== id);
			toast.success("API key revoked");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AvatarFallback = AvatarFallback_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))} data-v-5718c4a2><div data-v-5718c4a2>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Settings",
				description: "Configure system settings, users and API access"
			}, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Server Information`);
										else return [createTextVNode("Server Information")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Server Information")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="grid gap-2 sm:grid-cols-3" data-v-5718c4a2${_scopeId}><div class="sm:col-span-2" data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "hostname" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Hostname`);
											else return [createTextVNode("Hostname")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "hostname",
										modelValue: serverName.value,
										"onUpdate:modelValue": ($event) => serverName.value = $event
									}, null, _parent, _scopeId));
									_push(`</div><div data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`OS &amp; Version`);
											else return [createTextVNode("OS & Version")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Ubuntu 24.04 LTS`);
											else return [createTextVNode("Ubuntu 24.04 LTS")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div><div class="grid gap-2 sm:grid-cols-3" data-v-5718c4a2${_scopeId}><div class="sm:col-span-2" data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "timezone" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Timezone`);
											else return [createTextVNode("Timezone")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "timezone",
										modelValue: timezone.value,
										"onUpdate:modelValue": ($event) => timezone.value = $event
									}, null, _parent, _scopeId));
									_push(`</div><div data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "language" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Language`);
											else return [createTextVNode("Language")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "language",
										modelValue: language.value,
										"onUpdate:modelValue": ($event) => language.value = $event,
										disabled: ""
									}, null, _parent, _scopeId));
									_push(`</div></div>`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div class="flex items-center justify-between rounded-md border p-3" data-v-5718c4a2${_scopeId}><div data-v-5718c4a2${_scopeId}><p class="font-medium" data-v-5718c4a2${_scopeId}>System Updates</p><p class="text-xs text-muted-foreground" data-v-5718c4a2${_scopeId}>Check for panel updates and OS patches</p></div>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										size: "sm"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Check Now `);
											} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Check Now ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [
									createVNode("div", { class: "grid gap-2 sm:grid-cols-3" }, [createVNode("div", { class: "sm:col-span-2" }, [createVNode(Label_default, { for: "hostname" }, {
										default: withCtx(() => [createTextVNode("Hostname")]),
										_: 1
									}), createVNode(Input_default, {
										id: "hostname",
										modelValue: serverName.value,
										"onUpdate:modelValue": ($event) => serverName.value = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("OS & Version")]),
										_: 1
									}), createVNode(Badge_default, { variant: "secondary" }, {
										default: withCtx(() => [createTextVNode("Ubuntu 24.04 LTS")]),
										_: 1
									})])]),
									createVNode("div", { class: "grid gap-2 sm:grid-cols-3" }, [createVNode("div", { class: "sm:col-span-2" }, [createVNode(Label_default, { for: "timezone" }, {
										default: withCtx(() => [createTextVNode("Timezone")]),
										_: 1
									}), createVNode(Input_default, {
										id: "timezone",
										modelValue: timezone.value,
										"onUpdate:modelValue": ($event) => timezone.value = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, { for: "language" }, {
										default: withCtx(() => [createTextVNode("Language")]),
										_: 1
									}), createVNode(Input_default, {
										id: "language",
										modelValue: language.value,
										"onUpdate:modelValue": ($event) => language.value = $event,
										disabled: ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
									createVNode(Separator_default),
									createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "System Updates"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Check for panel updates and OS patches")]), createVNode(Button_default, {
										variant: "outline",
										size: "sm"
									}, {
										default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Check Now ")]),
										_: 1
									})])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Server Information")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [
							createVNode("div", { class: "grid gap-2 sm:grid-cols-3" }, [createVNode("div", { class: "sm:col-span-2" }, [createVNode(Label_default, { for: "hostname" }, {
								default: withCtx(() => [createTextVNode("Hostname")]),
								_: 1
							}), createVNode(Input_default, {
								id: "hostname",
								modelValue: serverName.value,
								"onUpdate:modelValue": ($event) => serverName.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("OS & Version")]),
								_: 1
							}), createVNode(Badge_default, { variant: "secondary" }, {
								default: withCtx(() => [createTextVNode("Ubuntu 24.04 LTS")]),
								_: 1
							})])]),
							createVNode("div", { class: "grid gap-2 sm:grid-cols-3" }, [createVNode("div", { class: "sm:col-span-2" }, [createVNode(Label_default, { for: "timezone" }, {
								default: withCtx(() => [createTextVNode("Timezone")]),
								_: 1
							}), createVNode(Input_default, {
								id: "timezone",
								modelValue: timezone.value,
								"onUpdate:modelValue": ($event) => timezone.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, { for: "language" }, {
								default: withCtx(() => [createTextVNode("Language")]),
								_: 1
							}), createVNode(Input_default, {
								id: "language",
								modelValue: language.value,
								"onUpdate:modelValue": ($event) => language.value = $event,
								disabled: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
							createVNode(Separator_default),
							createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "System Updates"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Check for panel updates and OS patches")]), createVNode(Button_default, {
								variant: "outline",
								size: "sm"
							}, {
								default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Check Now ")]),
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
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`User Accounts`);
										else return [createTextVNode("User Accounts")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("User Accounts")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="rounded-lg border bg-muted/50 p-4" data-v-5718c4a2${_scopeId}><p class="text-sm font-medium mb-2" data-v-5718c4a2${_scopeId}>Active Users</p>`);
									if (users.value.length) {
										_push(`<div class="space-y-2" data-v-5718c4a2${_scopeId}><!--[-->`);
										ssrRenderList(users.value, (user) => {
											_push(`<div class="flex items-center justify-between rounded-md border bg-background px-3 py-2" data-v-5718c4a2${_scopeId}><div class="flex items-center gap-3" data-v-5718c4a2${_scopeId}>`);
											_push(ssrRenderComponent(_component_AvatarFallback, {
												class: "h-8 w-8 text-xs",
												fallback: user.name.charAt(0)
											}, null, _parent, _scopeId));
											_push(`<div data-v-5718c4a2${_scopeId}><p class="font-medium text-sm" data-v-5718c4a2${_scopeId}>${ssrInterpolate(user.name)}</p><p class="text-xs text-muted-foreground" data-v-5718c4a2${_scopeId}>${ssrInterpolate(user.email)}</p></div></div><div class="flex items-center gap-2" data-v-5718c4a2${_scopeId}>`);
											_push(ssrRenderComponent(Badge_default, { variant: user.role === "administrator" ? "destructive" : "secondary" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(user.role)}`);
													else return [createTextVNode(toDisplayString(user.role), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`<span class="text-xs text-muted-nowrap text-muted-foreground" data-v-5718c4a2${_scopeId}>${ssrInterpolate(user.lastLogin)}</span></div></div>`);
										});
										_push(`<!--]--></div>`);
									} else _push(`<div class="text-center text-sm text-muted-foreground" data-v-5718c4a2${_scopeId}> No users found </div>`);
									_push(`<div class="mt-4 flex justify-end" data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, { size: "sm" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4 mr-1" }, null, _parent, _scopeId));
												_push(` Add User `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4 mr-1" }), createTextVNode(" Add User ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else return [createVNode("div", { class: "rounded-lg border bg-muted/50 p-4" }, [
									createVNode("p", { class: "text-sm font-medium mb-2" }, "Active Users"),
									users.value.length ? (openBlock(), createBlock("div", {
										key: 0,
										class: "space-y-2"
									}, [(openBlock(true), createBlock(Fragment, null, renderList(users.value, (user) => {
										return openBlock(), createBlock("div", {
											key: user.id,
											class: "flex items-center justify-between rounded-md border bg-background px-3 py-2"
										}, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(_component_AvatarFallback, {
											class: "h-8 w-8 text-xs",
											fallback: user.name.charAt(0)
										}, null, 8, ["fallback"]), createVNode("div", null, [createVNode("p", { class: "font-medium text-sm" }, toDisplayString(user.name), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(user.email), 1)])]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: user.role === "administrator" ? "destructive" : "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(user.role), 1)]),
											_: 2
										}, 1032, ["variant"]), createVNode("span", { class: "text-xs text-muted-nowrap text-muted-foreground" }, toDisplayString(user.lastLogin), 1)])]);
									}), 128))])) : (openBlock(), createBlock("div", {
										key: 1,
										class: "text-center text-sm text-muted-foreground"
									}, " No users found ")),
									createVNode("div", { class: "mt-4 flex justify-end" }, [createVNode(Button_default, { size: "sm" }, {
										default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 mr-1" }), createTextVNode(" Add User ")]),
										_: 1
									})])
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("User Accounts")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [createVNode("div", { class: "rounded-lg border bg-muted/50 p-4" }, [
							createVNode("p", { class: "text-sm font-medium mb-2" }, "Active Users"),
							users.value.length ? (openBlock(), createBlock("div", {
								key: 0,
								class: "space-y-2"
							}, [(openBlock(true), createBlock(Fragment, null, renderList(users.value, (user) => {
								return openBlock(), createBlock("div", {
									key: user.id,
									class: "flex items-center justify-between rounded-md border bg-background px-3 py-2"
								}, [createVNode("div", { class: "flex items-center gap-3" }, [createVNode(_component_AvatarFallback, {
									class: "h-8 w-8 text-xs",
									fallback: user.name.charAt(0)
								}, null, 8, ["fallback"]), createVNode("div", null, [createVNode("p", { class: "font-medium text-sm" }, toDisplayString(user.name), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(user.email), 1)])]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: user.role === "administrator" ? "destructive" : "secondary" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(user.role), 1)]),
									_: 2
								}, 1032, ["variant"]), createVNode("span", { class: "text-xs text-muted-nowrap text-muted-foreground" }, toDisplayString(user.lastLogin), 1)])]);
							}), 128))])) : (openBlock(), createBlock("div", {
								key: 1,
								class: "text-center text-sm text-muted-foreground"
							}, " No users found ")),
							createVNode("div", { class: "mt-4 flex justify-end" }, [createVNode(Button_default, { size: "sm" }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 mr-1" }), createTextVNode(" Add User ")]),
								_: 1
							})])
						])]),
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
											_push(ssrRenderComponent(unref(KeyRound), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` API Keys `);
										} else return [createVNode(unref(KeyRound), { class: "h-4 w-4 text-primary" }), createTextVNode(" API Keys ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4 text-primary" }), createTextVNode(" API Keys ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex gap-2" data-v-5718c4a2${_scopeId}>`);
									_push(ssrRenderComponent(Input_default, {
										modelValue: apiKeyLabel.value,
										"onUpdate:modelValue": ($event) => apiKeyLabel.value = $event,
										placeholder: "Give this key a label (e.g., 'Production Backup')"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, { onClick: addApiKey }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Generate `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Generate ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="space-y-2" data-v-5718c4a2${_scopeId}><!--[-->`);
									ssrRenderList(apiKeys.value, (key) => {
										_push(`<div class="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2" data-v-5718c4a2${_scopeId}><div class="min-w-0 flex-1" data-v-5718c4a2${_scopeId}><div class="flex items-center gap-2" data-v-5718c4a2${_scopeId}><p class="font-medium text-sm truncate" data-v-5718c4a2${_scopeId}>${ssrInterpolate(key.label)}</p>`);
										_push(ssrRenderComponent(Badge_default, {
											variant: key.lastUsed ? "success" : "muted",
											class: "text-[10px]"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(key.lastUsed ? "Used" : "New")}`);
												else return [createTextVNode(toDisplayString(key.lastUsed ? "Used" : "New"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div><div class="flex items-center gap-2 mt-1" data-v-5718c4a2${_scopeId}><code class="text-xs font-mono text-muted-foreground" data-v-5718c4a2${_scopeId}>${ssrInterpolate(key.prefix)}</code><span class="text-xs text-muted-foreground" data-v-5718c4a2${_scopeId}>Created ${ssrInterpolate(key.createdAt)}</span></div>`);
										if (key.lastUsed) _push(`<div class="text-xs text-muted-foreground" data-v-5718c4a2${_scopeId}> Last used ${ssrInterpolate(key.lastUsed)}</div>`);
										else _push(`<!---->`);
										_push(`</div><div class="flex shrink-0 items-center gap-1" data-v-5718c4a2${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => copy(key.prefix)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Copy), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
												else return [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											class: "text-destructive hover:text-destructive",
											onClick: ($event) => removeApiKey(key.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
												else return [createVNode(unref(Trash2), { class: "h-3.5 w-3.5" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div>`);
									});
									_push(`<!--]-->`);
									if (!apiKeys.value.length) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground" data-v-5718c4a2${_scopeId}> No API keys yet. Create one to automate server operations. </div>`);
									else _push(`<!---->`);
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
									modelValue: apiKeyLabel.value,
									"onUpdate:modelValue": ($event) => apiKeyLabel.value = $event,
									placeholder: "Give this key a label (e.g., 'Production Backup')"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, { onClick: addApiKey }, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Generate ")]),
									_: 1
								})]), createVNode("div", { class: "space-y-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(apiKeys.value, (key) => {
									return openBlock(), createBlock("div", {
										key: key.id,
										class: "flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2"
									}, [createVNode("div", { class: "min-w-0 flex-1" }, [
										createVNode("div", { class: "flex items-center gap-2" }, [createVNode("p", { class: "font-medium text-sm truncate" }, toDisplayString(key.label), 1), createVNode(Badge_default, {
											variant: key.lastUsed ? "success" : "muted",
											class: "text-[10px]"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(key.lastUsed ? "Used" : "New"), 1)]),
											_: 2
										}, 1032, ["variant"])]),
										createVNode("div", { class: "flex items-center gap-2 mt-1" }, [createVNode("code", { class: "text-xs font-mono text-muted-foreground" }, toDisplayString(key.prefix), 1), createVNode("span", { class: "text-xs text-muted-foreground" }, "Created " + toDisplayString(key.createdAt), 1)]),
										key.lastUsed ? (openBlock(), createBlock("div", {
											key: 0,
											class: "text-xs text-muted-foreground"
										}, " Last used " + toDisplayString(key.lastUsed), 1)) : createCommentVNode("", true)
									]), createVNode("div", { class: "flex shrink-0 items-center gap-1" }, [createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										onClick: ($event) => copy(key.prefix)
									}, {
										default: withCtx(() => [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										class: "text-destructive hover:text-destructive",
										onClick: ($event) => removeApiKey(key.id)
									}, {
										default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5" })]),
										_: 1
									}, 8, ["onClick"])])]);
								}), 128)), !apiKeys.value.length ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
								}, " No API keys yet. Create one to automate server operations. ")) : createCommentVNode("", true)])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4 text-primary" }), createTextVNode(" API Keys ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
							modelValue: apiKeyLabel.value,
							"onUpdate:modelValue": ($event) => apiKeyLabel.value = $event,
							placeholder: "Give this key a label (e.g., 'Production Backup')"
						}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, { onClick: addApiKey }, {
							default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Generate ")]),
							_: 1
						})]), createVNode("div", { class: "space-y-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(apiKeys.value, (key) => {
							return openBlock(), createBlock("div", {
								key: key.id,
								class: "flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2"
							}, [createVNode("div", { class: "min-w-0 flex-1" }, [
								createVNode("div", { class: "flex items-center gap-2" }, [createVNode("p", { class: "font-medium text-sm truncate" }, toDisplayString(key.label), 1), createVNode(Badge_default, {
									variant: key.lastUsed ? "success" : "muted",
									class: "text-[10px]"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(key.lastUsed ? "Used" : "New"), 1)]),
									_: 2
								}, 1032, ["variant"])]),
								createVNode("div", { class: "flex items-center gap-2 mt-1" }, [createVNode("code", { class: "text-xs font-mono text-muted-foreground" }, toDisplayString(key.prefix), 1), createVNode("span", { class: "text-xs text-muted-foreground" }, "Created " + toDisplayString(key.createdAt), 1)]),
								key.lastUsed ? (openBlock(), createBlock("div", {
									key: 0,
									class: "text-xs text-muted-foreground"
								}, " Last used " + toDisplayString(key.lastUsed), 1)) : createCommentVNode("", true)
							]), createVNode("div", { class: "flex shrink-0 items-center gap-1" }, [createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm",
								onClick: ($event) => copy(key.prefix)
							}, {
								default: withCtx(() => [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm",
								class: "text-destructive hover:text-destructive",
								onClick: ($event) => removeApiKey(key.id)
							}, {
								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-3.5 w-3.5" })]),
								_: 1
							}, 8, ["onClick"])])]);
						}), 128)), !apiKeys.value.length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
						}, " No API keys yet. Create one to automate server operations. ")) : createCommentVNode("", true)])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, { class: "border-destructive/40" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-destructive" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Danger Zone`);
										else return [createTextVNode("Danger Zone")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "text-destructive" }, {
									default: withCtx(() => [createTextVNode("Danger Zone")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between border-b pb-3" data-v-5718c4a2${_scopeId}><div data-v-5718c4a2${_scopeId}><p class="font-medium" data-v-5718c4a2${_scopeId}>Reset All Settings</p><p class="text-xs text-muted-foreground" data-v-5718c4a2${_scopeId}>Restore factory defaults for the panel</p></div>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "destructive",
										size: "sm"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Reset `);
											else return [createTextVNode(" Reset ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Reset All Settings"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Restore factory defaults for the panel")]), createVNode(Button_default, {
									variant: "destructive",
									size: "sm"
								}, {
									default: withCtx(() => [createTextVNode(" Reset ")]),
									_: 1
								})])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "text-destructive" }, {
							default: withCtx(() => [createTextVNode("Danger Zone")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between border-b pb-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Reset All Settings"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Restore factory defaults for the panel")]), createVNode(Button_default, {
							variant: "destructive",
							size: "sm"
						}, {
							default: withCtx(() => [createTextVNode(" Reset ")]),
							_: 1
						})])]),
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
//#region app/pages/settings.vue
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5718c4a2"]]);

export { settings_default as default };
//# sourceMappingURL=settings-opkIXDwl.mjs.map
