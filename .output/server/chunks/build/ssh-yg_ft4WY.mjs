import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { s as securityManager } from './securityManager-qf3ToDzk.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { C as CardDescription_default } from './CardDescription-CNfd-mvc.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, ShieldAlert, KeyRound, Save } from '@lucide/vue';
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

//#region app/pages/ssh.vue?vue&type=script&setup=true&lang.ts
var ssh_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ssh",
	__ssrInlineRender: true,
	setup(__props) {
		const config = ref(null);
		const loading = ref(true);
		const saving = ref(false);
		const showRestartConfirm = ref(false);
		const portInput = ref("");
		async function load() {
			loading.value = true;
			try {
				config.value = await securityManager.getSshConfig();
				portInput.value = String(config.value.port);
			} finally {
				loading.value = false;
			}
		}
		async function saveConfig() {
			if (!config.value) return;
			const port = Number.parseInt(portInput.value, 10);
			if (Number.isNaN(port) || port < 1 || port > 65535) {
				toast.error("Invalid SSH port");
				return;
			}
			saving.value = true;
			try {
				config.value = await securityManager.updateSshConfig({
					port,
					rootLogin: config.value.rootLogin,
					passwordAuth: config.value.passwordAuth,
					publicKeyAuth: config.value.publicKeyAuth
				});
				toast.success("SSH configuration saved", { description: "Restart SSH to apply changes." });
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Failed to save SSH config");
			} finally {
				saving.value = false;
			}
		}
		async function restartSsh() {
			showRestartConfirm.value = false;
			try {
				await securityManager.restartSsh();
				toast.success("SSH service restarted");
				await load();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Failed to restart SSH");
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "SSH",
				description: "Configure secure shell access"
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
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (config.value) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Alert_default, { variant: "warning" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(ShieldAlert), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(ssrRenderComponent(AlertDescription_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(` Changing the SSH port or disabling authentication methods can lock you out. Keep an active session open while applying changes. The firewall rule for the new port must be opened before restarting SSH. `);
									else return [createTextVNode(" Changing the SSH port or disabling authentication methods can lock you out. Keep an active session open while applying changes. The firewall rule for the new port must be opened before restarting SSH. ")];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(unref(ShieldAlert), { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
							default: withCtx(() => [createTextVNode(" Changing the SSH port or disabling authentication methods can lock you out. Keep an active session open while applying changes. The firewall rule for the new port must be opened before restarting SSH. ")]),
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
									if (_push) {
										_push(ssrRenderComponent(CardTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`SSH Configuration`);
												else return [createTextVNode("SSH Configuration")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Changes require an SSH service restart`);
												else return [createTextVNode("Changes require an SSH service restart")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("SSH Configuration")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("Changes require an SSH service restart")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-6" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="grid gap-6 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`SSH Port`);
												else return [createTextVNode("SSH Port")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: portInput.value,
											"onUpdate:modelValue": ($event) => portInput.value = $event,
											type: "number",
											min: "1",
											max: "65535",
											class: "mt-1 font-mono"
										}, null, _parent, _scopeId));
										_push(`<p class="mt-1 text-xs text-muted-foreground"${_scopeId}>Default: 22. Use a non-standard port to reduce automated attacks.</p></div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Active Sessions`);
												else return [createTextVNode("Active Sessions")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<div class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(config.value.sessions)}</div></div></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="space-y-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Allow Root Login`);
												else return [createTextVNode("Allow Root Login")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Permit direct root SSH access</p></div>`);
										_push(ssrRenderComponent(Switch_default, {
											checked: config.value.rootLogin,
											"onUpdate:checked": ($event) => config.value.rootLogin = $event
										}, null, _parent, _scopeId));
										_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Password Authentication`);
												else return [createTextVNode("Password Authentication")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Allow login with username/password</p></div>`);
										_push(ssrRenderComponent(Switch_default, {
											checked: config.value.passwordAuth,
											"onUpdate:checked": ($event) => config.value.passwordAuth = $event
										}, null, _parent, _scopeId));
										_push(`</div><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Public Key Authentication`);
												else return [createTextVNode("Public Key Authentication")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Allow login with SSH keys (recommended)</p></div>`);
										_push(ssrRenderComponent(Switch_default, {
											checked: config.value.publicKeyAuth,
											"onUpdate:checked": ($event) => config.value.publicKeyAuth = $event
										}, null, _parent, _scopeId));
										_push(`</div></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex justify-end gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											onClick: ($event) => showRestartConfirm.value = true
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(KeyRound), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` Restart SSH `);
												} else return [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" Restart SSH ")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											disabled: saving.value,
											onClick: saveConfig
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(Save), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(saving.value ? "Saving..." : "Save Configuration")}`);
												} else return [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(saving.value ? "Saving..." : "Save Configuration"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [
										createVNode("div", { class: "grid gap-6 md:grid-cols-2" }, [createVNode("div", null, [
											createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("SSH Port")]),
												_: 1
											}),
											createVNode(Input_default, {
												modelValue: portInput.value,
												"onUpdate:modelValue": ($event) => portInput.value = $event,
												type: "number",
												min: "1",
												max: "65535",
												class: "mt-1 font-mono"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "Default: 22. Use a non-standard port to reduce automated attacks.")
										]), createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Active Sessions")]),
											_: 1
										}), createVNode("div", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(config.value.sessions), 1)])]),
										createVNode(Separator_default),
										createVNode("div", { class: "space-y-4" }, [
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Allow Root Login")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Permit direct root SSH access")]), createVNode(Switch_default, {
												checked: config.value.rootLogin,
												"onUpdate:checked": ($event) => config.value.rootLogin = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Password Authentication")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Allow login with username/password")]), createVNode(Switch_default, {
												checked: config.value.passwordAuth,
												"onUpdate:checked": ($event) => config.value.passwordAuth = $event
											}, null, 8, ["checked", "onUpdate:checked"])]),
											createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Public Key Authentication")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Allow login with SSH keys (recommended)")]), createVNode(Switch_default, {
												checked: config.value.publicKeyAuth,
												"onUpdate:checked": ($event) => config.value.publicKeyAuth = $event
											}, null, 8, ["checked", "onUpdate:checked"])])
										]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex justify-end gap-2" }, [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showRestartConfirm.value = true
										}, {
											default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" Restart SSH ")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: saveConfig
										}, {
											default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(saving.value ? "Saving..." : "Save Configuration"), 1)]),
											_: 1
										}, 8, ["disabled"])])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("SSH Configuration")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("Changes require an SSH service restart")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-6" }, {
							default: withCtx(() => [
								createVNode("div", { class: "grid gap-6 md:grid-cols-2" }, [createVNode("div", null, [
									createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("SSH Port")]),
										_: 1
									}),
									createVNode(Input_default, {
										modelValue: portInput.value,
										"onUpdate:modelValue": ($event) => portInput.value = $event,
										type: "number",
										min: "1",
										max: "65535",
										class: "mt-1 font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "Default: 22. Use a non-standard port to reduce automated attacks.")
								]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Active Sessions")]),
									_: 1
								}), createVNode("div", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(config.value.sessions), 1)])]),
								createVNode(Separator_default),
								createVNode("div", { class: "space-y-4" }, [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Allow Root Login")]),
										_: 1
									}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Permit direct root SSH access")]), createVNode(Switch_default, {
										checked: config.value.rootLogin,
										"onUpdate:checked": ($event) => config.value.rootLogin = $event
									}, null, 8, ["checked", "onUpdate:checked"])]),
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Password Authentication")]),
										_: 1
									}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Allow login with username/password")]), createVNode(Switch_default, {
										checked: config.value.passwordAuth,
										"onUpdate:checked": ($event) => config.value.passwordAuth = $event
									}, null, 8, ["checked", "onUpdate:checked"])]),
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Public Key Authentication")]),
										_: 1
									}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Allow login with SSH keys (recommended)")]), createVNode(Switch_default, {
										checked: config.value.publicKeyAuth,
										"onUpdate:checked": ($event) => config.value.publicKeyAuth = $event
									}, null, 8, ["checked", "onUpdate:checked"])])
								]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex justify-end gap-2" }, [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showRestartConfirm.value = true
								}, {
									default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" Restart SSH ")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: saveConfig
								}, {
									default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(saving.value ? "Saving..." : "Save Configuration"), 1)]),
									_: 1
								}, 8, ["disabled"])])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: showRestartConfirm.value,
				title: "Restart SSH service?",
				description: "Active connections may be dropped. Make sure your current session stays open and the new port is allowed in the firewall.",
				"confirm-label": "Restart SSH",
				"onUpdate:open": ($event) => showRestartConfirm.value = $event,
				onConfirm: restartSsh
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/ssh.vue
var _sfc_setup = ssh_vue_vue_type_script_setup_true_lang_default.setup;
ssh_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ssh.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ssh_default = ssh_vue_vue_type_script_setup_true_lang_default;

export { ssh_default as default };
//# sourceMappingURL=ssh-yg_ft4WY.mjs.map
