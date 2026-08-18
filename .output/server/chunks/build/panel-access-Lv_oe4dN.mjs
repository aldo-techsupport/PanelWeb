import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { b as usePanelSettings, p as panelSettingsService } from './useModules-BRVIweGk.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { C as CardDescription_default } from './CardDescription-CNfd-mvc.mjs';
import { defineComponent, ref, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, resolveComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { Link, ShieldAlert, Dices, Save, RefreshCw, ShieldCheck, KeyRound, Check, Copy } from '@lucide/vue';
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

//#region app/components/shared/Copier.vue?vue&type=script&setup=true&lang.ts
var Copier_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Copier",
	__ssrInlineRender: true,
	props: {
		value: {},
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
		let copied = false;
		async function copy() {
			try {
				await (void 0).clipboard.writeText(props.value);
				copied = true;
				setTimeout(() => {
					copied = false;
				}, 2e3);
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Tooltip = resolveComponent("Tooltip");
			_push(ssrRenderComponent(_component_Tooltip, mergeProps({ text: "Copy to clipboard" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "ghost",
						size: "icon-sm",
						onClick: copy
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (unref(copied)) _push(ssrRenderComponent(unref(Check), { class: "h-4 w-4" }, null, _parent, _scopeId));
								else _push(ssrRenderComponent(unref(Copy), { class: "h-4 w-4" }, null, _parent, _scopeId));
							} else return [unref(copied) ? (openBlock(), createBlock(unref(Check), {
								key: 0,
								class: "h-4 w-4"
							})) : (openBlock(), createBlock(unref(Copy), {
								key: 1,
								class: "h-4 w-4"
							}))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "ghost",
						size: "icon-sm",
						onClick: copy
					}, {
						default: withCtx(() => [unref(copied) ? (openBlock(), createBlock(unref(Check), {
							key: 0,
							class: "h-4 w-4"
						})) : (openBlock(), createBlock(unref(Copy), {
							key: 1,
							class: "h-4 w-4"
						}))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/shared/Copier.vue
var _sfc_setup$1 = Copier_vue_vue_type_script_setup_true_lang_default.setup;
Copier_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/Copier.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Copier_default = Object.assign(Copier_vue_vue_type_script_setup_true_lang_default, { __name: "SharedCopier" });
//#endregion
//#region app/pages/panel-access.vue?vue&type=script&setup=true&lang.ts
var serverIp = "203.0.113.10";
var panel_access_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "panel-access",
	__ssrInlineRender: true,
	setup(__props) {
		const { settings, loading, update, changePort, regeneratePath, setAccessPath } = usePanelSettings();
		const portInput = ref("");
		const pathInput = ref("");
		const portValidation = ref(null);
		const savingPort = ref(false);
		const savingPath = ref(false);
		const savingSecurity = ref(false);
		const showPortConfirm = ref(false);
		const showPathConfirm = ref(false);
		const panelUrl = computed(() => {
			if (!settings.value) return "";
			return `https://${serverIp}:${settings.value.panelPort}${settings.value.accessPath}`;
		});
		async function validatePort() {
			const port = Number.parseInt(portInput.value, 10);
			if (Number.isNaN(port)) {
				portValidation.value = {
					valid: false,
					reason: "Enter a valid port number"
				};
				return;
			}
			portValidation.value = await panelSettingsService.validatePort(port);
		}
		async function handleRandomPort() {
			const port = await panelSettingsService.randomPort();
			portInput.value = String(port);
			await validatePort();
		}
		async function applyPortChange() {
			const port = Number.parseInt(portInput.value, 10);
			showPortConfirm.value = false;
			savingPort.value = true;
			const ok = await changePort(port);
			savingPort.value = false;
			if (ok) {
				toast.success(`Panel port changed to ${port}`, { description: "The panel will be available on the new port after the agent applies the change." });
				portValidation.value = null;
			} else toast.error("Failed to change panel port");
		}
		async function handleRegeneratePath() {
			showPathConfirm.value = false;
			savingPath.value = true;
			const ok = await regeneratePath();
			savingPath.value = false;
			if (ok) toast.success("Secure access path regenerated", { description: `New path: ${settings.value?.accessPath}` });
		}
		async function handleSetCustomPath() {
			if (!pathInput.value.trim()) {
				toast.error("Enter a path");
				return;
			}
			savingPath.value = true;
			const result = await setAccessPath(pathInput.value.trim());
			savingPath.value = false;
			if (result.valid) {
				toast.success("Access path updated");
				pathInput.value = "";
			} else toast.error(result.reason || "Invalid path");
		}
		async function saveSecuritySettings() {
			if (!settings.value) return;
			savingSecurity.value = true;
			const ok = await update({
				forceHttps: settings.value.forceHttps,
				sessionTimeoutMinutes: settings.value.sessionTimeoutMinutes,
				maxSessions: settings.value.maxSessions,
				loginRateLimit: settings.value.loginRateLimit,
				loginRateWindowMinutes: settings.value.loginRateWindowMinutes,
				failedLoginLockoutMinutes: settings.value.failedLoginLockoutMinutes
			});
			savingSecurity.value = false;
			if (ok) toast.success("Security settings saved");
			else toast.error("Failed to save settings");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Panel Access",
				description: "Panel port, secure path and login protection"
			}, null, _parent));
			if (unref(loading)) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Skeleton_default, { class: "h-40 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (unref(settings)) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Card_default, { class: "border-primary/30" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-2 text-sm font-medium"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Link), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(` Current Panel Access URL </div><div class="mt-2 flex flex-wrap items-center gap-2"${_scopeId}><code class="rounded bg-muted px-3 py-2 font-mono text-sm break-all"${_scopeId}>${ssrInterpolate(panelUrl.value)}</code>`);
									_push(ssrRenderComponent(Copier_default, { text: panelUrl.value }, null, _parent, _scopeId));
									_push(`</div><p class="mt-2 text-xs text-muted-foreground"${_scopeId}> Port `);
									_push(ssrRenderComponent(Badge_default, {
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(settings).panelPort)}`);
											else return [createTextVNode(toDisplayString(unref(settings).panelPort), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` · Secure path `);
									_push(ssrRenderComponent(Badge_default, {
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(settings).accessPath)}`);
											else return [createTextVNode(toDisplayString(unref(settings).accessPath), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(` — the path hides the panel from automated scanners. </p>`);
								} else return [
									createVNode("div", { class: "flex items-center gap-2 text-sm font-medium" }, [createVNode(unref(Link), { class: "h-4 w-4 text-primary" }), createTextVNode(" Current Panel Access URL ")]),
									createVNode("div", { class: "mt-2 flex flex-wrap items-center gap-2" }, [createVNode("code", { class: "rounded bg-muted px-3 py-2 font-mono text-sm break-all" }, toDisplayString(panelUrl.value), 1), createVNode(Copier_default, { text: panelUrl.value }, null, 8, ["text"])]),
									createVNode("p", { class: "mt-2 text-xs text-muted-foreground" }, [
										createTextVNode(" Port "),
										createVNode(Badge_default, {
											variant: "secondary",
											class: "font-mono"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).panelPort), 1)]),
											_: 1
										}),
										createTextVNode(" · Secure path "),
										createVNode(Badge_default, {
											variant: "secondary",
											class: "font-mono"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).accessPath), 1)]),
											_: 1
										}),
										createTextVNode(" — the path hides the panel from automated scanners. ")
									])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [
								createVNode("div", { class: "flex items-center gap-2 text-sm font-medium" }, [createVNode(unref(Link), { class: "h-4 w-4 text-primary" }), createTextVNode(" Current Panel Access URL ")]),
								createVNode("div", { class: "mt-2 flex flex-wrap items-center gap-2" }, [createVNode("code", { class: "rounded bg-muted px-3 py-2 font-mono text-sm break-all" }, toDisplayString(panelUrl.value), 1), createVNode(Copier_default, { text: panelUrl.value }, null, 8, ["text"])]),
								createVNode("p", { class: "mt-2 text-xs text-muted-foreground" }, [
									createTextVNode(" Port "),
									createVNode(Badge_default, {
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).panelPort), 1)]),
										_: 1
									}),
									createTextVNode(" · Secure path "),
									createVNode(Badge_default, {
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).accessPath), 1)]),
										_: 1
									}),
									createTextVNode(" — the path hides the panel from automated scanners. ")
								])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Alert_default, { variant: "warning" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(ShieldAlert), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(ssrRenderComponent(AlertDescription_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(` Changing the port or access path signs out other sessions. The server agent opens the new firewall port before applying the change to prevent lockout. `);
									else return [createTextVNode(" Changing the port or access path signs out other sessions. The server agent opens the new firewall port before applying the change to prevent lockout. ")];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(unref(ShieldAlert), { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
							default: withCtx(() => [createTextVNode(" Changing the port or access path signs out other sessions. The server agent opens the new firewall port before applying the change to prevent lockout. ")]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<div class="grid gap-4 lg:grid-cols-2">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(CardTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Panel Port`);
												else return [createTextVNode("Panel Port")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Current: ${ssrInterpolate(unref(settings).panelPort)}`);
												else return [createTextVNode("Current: " + toDisplayString(unref(settings).panelPort), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("Panel Port")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("Current: " + toDisplayString(unref(settings).panelPort), 1)]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`New Port`);
												else return [createTextVNode("New Port")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<div class="mt-1 flex gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Input_default, {
											modelValue: portInput.value,
											"onUpdate:modelValue": ($event) => portInput.value = $event,
											type: "number",
											min: "1024",
											max: "65535",
											placeholder: "e.g. 28945",
											class: "font-mono",
											onInput: ($event) => portValidation.value = null
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											type: "button",
											title: "Random secure port",
											onClick: handleRandomPort
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Dices), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Dices), { class: "h-4 w-4" })];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
										if (portValidation.value && !portValidation.value.valid) _push(`<p class="mt-1 text-xs text-destructive"${_scopeId}>${ssrInterpolate(portValidation.value.reason)}</p>`);
										else if (portValidation.value?.valid) _push(`<p class="mt-1 text-xs text-success"${_scopeId}>Port is available</p>`);
										else _push(`<!---->`);
										_push(`</div><div class="flex justify-end gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											disabled: !portInput.value,
											onClick: validatePort
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Validate`);
												else return [createTextVNode("Validate")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											disabled: !portValidation.value?.valid || savingPort.value,
											onClick: ($event) => showPortConfirm.value = true
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(Save), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(savingPort.value ? "Applying..." : "Apply Port")}`);
												} else return [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPort.value ? "Applying..." : "Apply Port"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [createVNode("div", null, [
										createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("New Port")]),
											_: 1
										}),
										createVNode("div", { class: "mt-1 flex gap-2" }, [createVNode(Input_default, {
											modelValue: portInput.value,
											"onUpdate:modelValue": ($event) => portInput.value = $event,
											type: "number",
											min: "1024",
											max: "65535",
											placeholder: "e.g. 28945",
											class: "font-mono",
											onInput: ($event) => portValidation.value = null
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"onInput"
										]), createVNode(Button_default, {
											variant: "outline",
											type: "button",
											title: "Random secure port",
											onClick: handleRandomPort
										}, {
											default: withCtx(() => [createVNode(unref(Dices), { class: "h-4 w-4" })]),
											_: 1
										})]),
										portValidation.value && !portValidation.value.valid ? (openBlock(), createBlock("p", {
											key: 0,
											class: "mt-1 text-xs text-destructive"
										}, toDisplayString(portValidation.value.reason), 1)) : portValidation.value?.valid ? (openBlock(), createBlock("p", {
											key: 1,
											class: "mt-1 text-xs text-success"
										}, "Port is available")) : createCommentVNode("", true)
									]), createVNode("div", { class: "flex justify-end gap-2" }, [createVNode(Button_default, {
										variant: "outline",
										disabled: !portInput.value,
										onClick: validatePort
									}, {
										default: withCtx(() => [createTextVNode("Validate")]),
										_: 1
									}, 8, ["disabled"]), createVNode(Button_default, {
										disabled: !portValidation.value?.valid || savingPort.value,
										onClick: ($event) => showPortConfirm.value = true
									}, {
										default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPort.value ? "Applying..." : "Apply Port"), 1)]),
										_: 1
									}, 8, ["disabled", "onClick"])])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("Panel Port")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("Current: " + toDisplayString(unref(settings).panelPort), 1)]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-4" }, {
							default: withCtx(() => [createVNode("div", null, [
								createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("New Port")]),
									_: 1
								}),
								createVNode("div", { class: "mt-1 flex gap-2" }, [createVNode(Input_default, {
									modelValue: portInput.value,
									"onUpdate:modelValue": ($event) => portInput.value = $event,
									type: "number",
									min: "1024",
									max: "65535",
									placeholder: "e.g. 28945",
									class: "font-mono",
									onInput: ($event) => portValidation.value = null
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"onInput"
								]), createVNode(Button_default, {
									variant: "outline",
									type: "button",
									title: "Random secure port",
									onClick: handleRandomPort
								}, {
									default: withCtx(() => [createVNode(unref(Dices), { class: "h-4 w-4" })]),
									_: 1
								})]),
								portValidation.value && !portValidation.value.valid ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mt-1 text-xs text-destructive"
								}, toDisplayString(portValidation.value.reason), 1)) : portValidation.value?.valid ? (openBlock(), createBlock("p", {
									key: 1,
									class: "mt-1 text-xs text-success"
								}, "Port is available")) : createCommentVNode("", true)
							]), createVNode("div", { class: "flex justify-end gap-2" }, [createVNode(Button_default, {
								variant: "outline",
								disabled: !portInput.value,
								onClick: validatePort
							}, {
								default: withCtx(() => [createTextVNode("Validate")]),
								_: 1
							}, 8, ["disabled"]), createVNode(Button_default, {
								disabled: !portValidation.value?.valid || savingPort.value,
								onClick: ($event) => showPortConfirm.value = true
							}, {
								default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPort.value ? "Applying..." : "Apply Port"), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])])]),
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
												if (_push) _push(`Secure Access Path`);
												else return [createTextVNode("Secure Access Path")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Current: ${ssrInterpolate(unref(settings).accessPath)}`);
												else return [createTextVNode("Current: " + toDisplayString(unref(settings).accessPath), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("Secure Access Path")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("Current: " + toDisplayString(unref(settings).accessPath), 1)]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Custom Path`);
												else return [createTextVNode("Custom Path")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: pathInput.value,
											"onUpdate:modelValue": ($event) => pathInput.value = $event,
											placeholder: "/myadmin123",
											class: "mt-1 font-mono"
										}, null, _parent, _scopeId));
										_push(`<p class="mt-1 text-xs text-muted-foreground"${_scopeId}>4-32 characters: letters, numbers, dash, underscore. Must start with /</p></div><div class="flex flex-wrap justify-end gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											onClick: ($event) => showPathConfirm.value = true
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` Regenerate Random `);
												} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Regenerate Random ")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											disabled: !pathInput.value || savingPath.value,
											onClick: handleSetCustomPath
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(Save), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(savingPath.value ? "Applying..." : "Apply Path")}`);
												} else return [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPath.value ? "Applying..." : "Apply Path"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [createVNode("div", null, [
										createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Custom Path")]),
											_: 1
										}),
										createVNode(Input_default, {
											modelValue: pathInput.value,
											"onUpdate:modelValue": ($event) => pathInput.value = $event,
											placeholder: "/myadmin123",
											class: "mt-1 font-mono"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "4-32 characters: letters, numbers, dash, underscore. Must start with /")
									]), createVNode("div", { class: "flex flex-wrap justify-end gap-2" }, [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showPathConfirm.value = true
									}, {
										default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Regenerate Random ")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: !pathInput.value || savingPath.value,
										onClick: handleSetCustomPath
									}, {
										default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPath.value ? "Applying..." : "Apply Path"), 1)]),
										_: 1
									}, 8, ["disabled"])])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("Secure Access Path")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("Current: " + toDisplayString(unref(settings).accessPath), 1)]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-4" }, {
							default: withCtx(() => [createVNode("div", null, [
								createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Custom Path")]),
									_: 1
								}),
								createVNode(Input_default, {
									modelValue: pathInput.value,
									"onUpdate:modelValue": ($event) => pathInput.value = $event,
									placeholder: "/myadmin123",
									class: "mt-1 font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "4-32 characters: letters, numbers, dash, underscore. Must start with /")
							]), createVNode("div", { class: "flex flex-wrap justify-end gap-2" }, [createVNode(Button_default, {
								variant: "outline",
								onClick: ($event) => showPathConfirm.value = true
							}, {
								default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Regenerate Random ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								disabled: !pathInput.value || savingPath.value,
								onClick: handleSetCustomPath
							}, {
								default: withCtx(() => [createVNode(unref(Save), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingPath.value ? "Applying..." : "Apply Path"), 1)]),
								_: 1
							}, 8, ["disabled"])])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(CardHeader_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(CardTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Login Protection`);
												else return [createTextVNode("Login Protection")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Rate limiting, sessions and lockout policy`);
												else return [createTextVNode("Rate limiting, sessions and lockout policy")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("Login Protection")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("Rate limiting, sessions and lockout policy")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "space-y-6" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="grid gap-6 md:grid-cols-3"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Session Timeout (minutes)`);
												else return [createTextVNode("Session Timeout (minutes)")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: unref(settings).sessionTimeoutMinutes,
											"onUpdate:modelValue": ($event) => unref(settings).sessionTimeoutMinutes = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "5",
											class: "mt-1"
										}, null, _parent, _scopeId));
										_push(`</div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Max Concurrent Sessions`);
												else return [createTextVNode("Max Concurrent Sessions")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: unref(settings).maxSessions,
											"onUpdate:modelValue": ($event) => unref(settings).maxSessions = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "1",
											class: "mt-1"
										}, null, _parent, _scopeId));
										_push(`</div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Login Attempts Limit`);
												else return [createTextVNode("Login Attempts Limit")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: unref(settings).loginRateLimit,
											"onUpdate:modelValue": ($event) => unref(settings).loginRateLimit = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "1",
											class: "mt-1"
										}, null, _parent, _scopeId));
										_push(`</div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Rate Limit Window (minutes)`);
												else return [createTextVNode("Rate Limit Window (minutes)")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: unref(settings).loginRateWindowMinutes,
											"onUpdate:modelValue": ($event) => unref(settings).loginRateWindowMinutes = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "1",
											class: "mt-1"
										}, null, _parent, _scopeId));
										_push(`</div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Lockout Duration (minutes)`);
												else return [createTextVNode("Lockout Duration (minutes)")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											modelValue: unref(settings).failedLoginLockoutMinutes,
											"onUpdate:modelValue": ($event) => unref(settings).failedLoginLockoutMinutes = $event,
											modelModifiers: { number: true },
											type: "number",
											min: "1",
											class: "mt-1"
										}, null, _parent, _scopeId));
										_push(`</div><div class="flex items-end justify-between pb-2"${_scopeId}><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Force HTTPS`);
												else return [createTextVNode("Force HTTPS")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<p class="text-xs text-muted-foreground"${_scopeId}>Redirect HTTP to HTTPS</p></div>`);
										_push(ssrRenderComponent(Switch_default, {
											checked: unref(settings).forceHttps,
											"onUpdate:checked": ($event) => unref(settings).forceHttps = $event
										}, null, _parent, _scopeId));
										_push(`</div></div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="flex items-center justify-between"${_scopeId}><div class="flex items-center gap-2 text-sm text-muted-foreground"${_scopeId}>`);
										_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-4 w-4" }, null, _parent, _scopeId));
										_push(` Two-Factor Authentication: `);
										_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(settings).twoFactorEnabled ? "Enabled" : "Available (backend ready)")}`);
												else return [createTextVNode(toDisplayString(unref(settings).twoFactorEnabled ? "Enabled" : "Available (backend ready)"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
										_push(ssrRenderComponent(Button_default, {
											disabled: savingSecurity.value,
											onClick: saveSecuritySettings
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(KeyRound), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(savingSecurity.value ? "Saving..." : "Save Security Settings")}`);
												} else return [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingSecurity.value ? "Saving..." : "Save Security Settings"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [
										createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Session Timeout (minutes)")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: unref(settings).sessionTimeoutMinutes,
												"onUpdate:modelValue": ($event) => unref(settings).sessionTimeoutMinutes = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "5",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Max Concurrent Sessions")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: unref(settings).maxSessions,
												"onUpdate:modelValue": ($event) => unref(settings).maxSessions = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "1",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Login Attempts Limit")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: unref(settings).loginRateLimit,
												"onUpdate:modelValue": ($event) => unref(settings).loginRateLimit = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "1",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Rate Limit Window (minutes)")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: unref(settings).loginRateWindowMinutes,
												"onUpdate:modelValue": ($event) => unref(settings).loginRateWindowMinutes = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "1",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Lockout Duration (minutes)")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: unref(settings).failedLoginLockoutMinutes,
												"onUpdate:modelValue": ($event) => unref(settings).failedLoginLockoutMinutes = $event,
												modelModifiers: { number: true },
												type: "number",
												min: "1",
												class: "mt-1"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
											createVNode("div", { class: "flex items-end justify-between pb-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("Force HTTPS")]),
												_: 1
											}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Redirect HTTP to HTTPS")]), createVNode(Switch_default, {
												checked: unref(settings).forceHttps,
												"onUpdate:checked": ($event) => unref(settings).forceHttps = $event
											}, null, 8, ["checked", "onUpdate:checked"])])
										]),
										createVNode(Separator_default),
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "flex items-center gap-2 text-sm text-muted-foreground" }, [
											createVNode(unref(ShieldCheck), { class: "h-4 w-4" }),
											createTextVNode(" Two-Factor Authentication: "),
											createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).twoFactorEnabled ? "Enabled" : "Available (backend ready)"), 1)]),
												_: 1
											})
										]), createVNode(Button_default, {
											disabled: savingSecurity.value,
											onClick: saveSecuritySettings
										}, {
											default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingSecurity.value ? "Saving..." : "Save Security Settings"), 1)]),
											_: 1
										}, 8, ["disabled"])])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("Login Protection")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("Rate limiting, sessions and lockout policy")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "space-y-6" }, {
							default: withCtx(() => [
								createVNode("div", { class: "grid gap-6 md:grid-cols-3" }, [
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Session Timeout (minutes)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: unref(settings).sessionTimeoutMinutes,
										"onUpdate:modelValue": ($event) => unref(settings).sessionTimeoutMinutes = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "5",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Max Concurrent Sessions")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: unref(settings).maxSessions,
										"onUpdate:modelValue": ($event) => unref(settings).maxSessions = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "1",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Login Attempts Limit")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: unref(settings).loginRateLimit,
										"onUpdate:modelValue": ($event) => unref(settings).loginRateLimit = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "1",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Rate Limit Window (minutes)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: unref(settings).loginRateWindowMinutes,
										"onUpdate:modelValue": ($event) => unref(settings).loginRateWindowMinutes = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "1",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Lockout Duration (minutes)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: unref(settings).failedLoginLockoutMinutes,
										"onUpdate:modelValue": ($event) => unref(settings).failedLoginLockoutMinutes = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "1",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "flex items-end justify-between pb-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Force HTTPS")]),
										_: 1
									}), createVNode("p", { class: "text-xs text-muted-foreground" }, "Redirect HTTP to HTTPS")]), createVNode(Switch_default, {
										checked: unref(settings).forceHttps,
										"onUpdate:checked": ($event) => unref(settings).forceHttps = $event
									}, null, 8, ["checked", "onUpdate:checked"])])
								]),
								createVNode(Separator_default),
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "flex items-center gap-2 text-sm text-muted-foreground" }, [
									createVNode(unref(ShieldCheck), { class: "h-4 w-4" }),
									createTextVNode(" Two-Factor Authentication: "),
									createVNode(Badge_default, { variant: "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(settings).twoFactorEnabled ? "Enabled" : "Available (backend ready)"), 1)]),
										_: 1
									})
								]), createVNode(Button_default, {
									disabled: savingSecurity.value,
									onClick: saveSecuritySettings
								}, {
									default: withCtx(() => [createVNode(unref(KeyRound), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(savingSecurity.value ? "Saving..." : "Save Security Settings"), 1)]),
									_: 1
								}, 8, ["disabled"])])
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
									if (_push) {
										_push(ssrRenderComponent(CardTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`IP Access Lists`);
												else return [createTextVNode("IP Access Lists")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(CardDescription_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Whitelist, blacklist and trusted IPs`);
												else return [createTextVNode("Whitelist, blacklist and trusted IPs")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode("IP Access Lists")]),
										_: 1
									}), createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode("Whitelist, blacklist and trusted IPs")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(CardContent_default, { class: "grid gap-4 md:grid-cols-3" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`IP Whitelist`);
												else return [createTextVNode("IP Whitelist")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<div class="mt-2 space-y-1"${_scopeId}><!--[-->`);
										ssrRenderList(unref(settings).ipWhitelist, (ip) => {
											_push(ssrRenderComponent(Badge_default, {
												key: ip,
												variant: "success",
												class: "font-mono"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(ip)}`);
													else return [createTextVNode(toDisplayString(ip), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
										if (unref(settings).ipWhitelist.length === 0) _push(`<p class="text-xs text-muted-foreground"${_scopeId}>No whitelisted IPs</p>`);
										else _push(`<!---->`);
										_push(`</div></div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`IP Blacklist`);
												else return [createTextVNode("IP Blacklist")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<div class="mt-2 space-y-1"${_scopeId}><!--[-->`);
										ssrRenderList(unref(settings).ipBlacklist, (ip) => {
											_push(ssrRenderComponent(Badge_default, {
												key: ip,
												variant: "destructive",
												class: "font-mono"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(ip)}`);
													else return [createTextVNode(toDisplayString(ip), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
										if (unref(settings).ipBlacklist.length === 0) _push(`<p class="text-xs text-muted-foreground"${_scopeId}>No blacklisted IPs</p>`);
										else _push(`<!---->`);
										_push(`</div></div><div${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Trusted IPs`);
												else return [createTextVNode("Trusted IPs")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<div class="mt-2 space-y-1"${_scopeId}><!--[-->`);
										ssrRenderList(unref(settings).trustedIps, (ip) => {
											_push(ssrRenderComponent(Badge_default, {
												key: ip,
												variant: "secondary",
												class: "font-mono"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(ip)}`);
													else return [createTextVNode(toDisplayString(ip), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
										if (unref(settings).trustedIps.length === 0) _push(`<p class="text-xs text-muted-foreground"${_scopeId}>No trusted IPs</p>`);
										else _push(`<!---->`);
										_push(`</div></div>`);
									} else return [
										createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("IP Whitelist")]),
											_: 1
										}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).ipWhitelist, (ip) => {
											return openBlock(), createBlock(Badge_default, {
												key: ip,
												variant: "success",
												class: "font-mono"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
												_: 2
											}, 1024);
										}), 128)), unref(settings).ipWhitelist.length === 0 ? (openBlock(), createBlock("p", {
											key: 0,
											class: "text-xs text-muted-foreground"
										}, "No whitelisted IPs")) : createCommentVNode("", true)])]),
										createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("IP Blacklist")]),
											_: 1
										}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).ipBlacklist, (ip) => {
											return openBlock(), createBlock(Badge_default, {
												key: ip,
												variant: "destructive",
												class: "font-mono"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
												_: 2
											}, 1024);
										}), 128)), unref(settings).ipBlacklist.length === 0 ? (openBlock(), createBlock("p", {
											key: 0,
											class: "text-xs text-muted-foreground"
										}, "No blacklisted IPs")) : createCommentVNode("", true)])]),
										createVNode("div", null, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Trusted IPs")]),
											_: 1
										}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).trustedIps, (ip) => {
											return openBlock(), createBlock(Badge_default, {
												key: ip,
												variant: "secondary",
												class: "font-mono"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
												_: 2
											}, 1024);
										}), 128)), unref(settings).trustedIps.length === 0 ? (openBlock(), createBlock("p", {
											key: 0,
											class: "text-xs text-muted-foreground"
										}, "No trusted IPs")) : createCommentVNode("", true)])])
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(CardHeader_default, null, {
							default: withCtx(() => [createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode("IP Access Lists")]),
								_: 1
							}), createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode("Whitelist, blacklist and trusted IPs")]),
								_: 1
							})]),
							_: 1
						}), createVNode(CardContent_default, { class: "grid gap-4 md:grid-cols-3" }, {
							default: withCtx(() => [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("IP Whitelist")]),
									_: 1
								}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).ipWhitelist, (ip) => {
									return openBlock(), createBlock(Badge_default, {
										key: ip,
										variant: "success",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
										_: 2
									}, 1024);
								}), 128)), unref(settings).ipWhitelist.length === 0 ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-xs text-muted-foreground"
								}, "No whitelisted IPs")) : createCommentVNode("", true)])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("IP Blacklist")]),
									_: 1
								}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).ipBlacklist, (ip) => {
									return openBlock(), createBlock(Badge_default, {
										key: ip,
										variant: "destructive",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
										_: 2
									}, 1024);
								}), 128)), unref(settings).ipBlacklist.length === 0 ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-xs text-muted-foreground"
								}, "No blacklisted IPs")) : createCommentVNode("", true)])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Trusted IPs")]),
									_: 1
								}), createVNode("div", { class: "mt-2 space-y-1" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(settings).trustedIps, (ip) => {
									return openBlock(), createBlock(Badge_default, {
										key: ip,
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(ip), 1)]),
										_: 2
									}, 1024);
								}), 128)), unref(settings).trustedIps.length === 0 ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-xs text-muted-foreground"
								}, "No trusted IPs")) : createCommentVNode("", true)])])
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: showPortConfirm.value,
				title: "Change panel port?",
				description: `The panel will move from port ${unref(settings)?.panelPort} to port ${portInput.value}. You will need to use the new URL after the change completes.`,
				"confirm-label": "Change Port",
				"onUpdate:open": ($event) => showPortConfirm.value = $event,
				onConfirm: applyPortChange
			}, null, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: showPathConfirm.value,
				title: "Regenerate secure path?",
				description: `The current path ${unref(settings)?.accessPath} will be replaced with a new random path. Bookmark the new URL after the change.`,
				"confirm-label": "Regenerate",
				"onUpdate:open": ($event) => showPathConfirm.value = $event,
				onConfirm: handleRegeneratePath
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/panel-access.vue
var _sfc_setup = panel_access_vue_vue_type_script_setup_true_lang_default.setup;
panel_access_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/panel-access.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var panel_access_default = panel_access_vue_vue_type_script_setup_true_lang_default;

export { panel_access_default as default };
//# sourceMappingURL=panel-access-Lv_oe4dN.mjs.map
