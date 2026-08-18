import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { m as mockMutation, c as clone, a as mockResult } from './api-0DQVgFcn.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { T as Tabs_default, a as TabsList_default, b as TabsTrigger_default } from './TabsTrigger-aCzTw8G6.mjs';
import { T as TabsContent_default } from './TabsContent-C8xuSSxc.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogDescription_default } from './DialogDescription-B0TG9Rtm.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, mergeProps, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { RefreshCw, Shield, Lock, Network, Activity, Plus, Trash2, ShieldAlert, Loader2 } from '@lucide/vue';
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

//#region app/components/firewall/PortRuleDialog.vue?vue&type=script&setup=true&lang.ts
var PortRuleDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PortRuleDialog",
	__ssrInlineRender: true,
	props: {
		open: {
			type: Boolean,
			default: false
		},
		managementPorts: {}
	},
	emits: ["update:open", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const action = ref("allow");
		const protocol = ref("tcp");
		const port = ref("");
		const portEnd = ref("");
		const source = ref("any");
		const comment = ref("");
		const submitting = ref(false);
		const portNumber = computed(() => Number.parseInt(port.value, 10));
		const portEndNumber = computed(() => portEnd.value ? Number.parseInt(portEnd.value, 10) : null);
		const validationError = computed(() => {
			if (!port.value) return "Port is required";
			if (Number.isNaN(portNumber.value) || portNumber.value < 1 || portNumber.value > 65535) return "Port must be between 1 and 65535";
			if (portEndNumber.value !== null) {
				if (Number.isNaN(portEndNumber.value) || portEndNumber.value < 1 || portEndNumber.value > 65535) return "End port must be between 1 and 65535";
				if (portEndNumber.value < portNumber.value) return "End port must be greater than start port";
			}
			return null;
		});
		const managementWarning = computed(() => {
			if (!props.managementPorts || Number.isNaN(portNumber.value)) return null;
			const mp = props.managementPorts;
			if ([
				mp.sshPort,
				mp.panelPort,
				mp.httpPort,
				mp.httpsPort
			].includes(portNumber.value)) {
				const names = [];
				if (portNumber.value === mp.sshPort) names.push("SSH");
				if (portNumber.value === mp.panelPort) names.push("panel");
				if (portNumber.value === mp.httpPort) names.push("HTTP");
				if (portNumber.value === mp.httpsPort) names.push("HTTPS");
				return `This is a management port (${names.join(", ")}). It is protected to prevent locking you out of the server.`;
			}
			return null;
		});
		function reset() {
			action.value = "allow";
			protocol.value = "tcp";
			port.value = "";
			portEnd.value = "";
			source.value = "any";
			comment.value = "";
		}
		function submit() {
			if (validationError.value) return;
			emit("submit", {
				action: action.value,
				protocol: protocol.value,
				port: portNumber.value,
				portEnd: portEndNumber.value ?? void 0,
				source: source.value,
				comment: comment.value || void 0
			});
			reset();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Port Rule`);
													else return [createTextVNode("Port Rule")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Allow or block a TCP/UDP port`);
													else return [createTextVNode("Allow or block a TCP/UDP port")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Port Rule")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode("Allow or block a TCP/UDP port")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<form class="space-y-4"${_scopeId}><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Action`);
										else return [createTextVNode("Action")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: action.value,
									"onUpdate:modelValue": ($event) => action.value = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "allow" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Allow`);
																else return [createTextVNode("Allow")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "block" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Block`);
																else return [createTextVNode("Block")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(SelectItem_default, { value: "allow" }, {
														default: withCtx(() => [createTextVNode("Allow")]),
														_: 1
													}), createVNode(SelectItem_default, { value: "block" }, {
														default: withCtx(() => [createTextVNode("Block")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
												default: withCtx(() => [createTextVNode("Allow")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "block" }, {
												default: withCtx(() => [createTextVNode("Block")]),
												_: 1
											})]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Protocol`);
										else return [createTextVNode("Protocol")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: protocol.value,
									"onUpdate:modelValue": ($event) => protocol.value = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "tcp" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`TCP`);
																else return [createTextVNode("TCP")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "udp" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`UDP`);
																else return [createTextVNode("UDP")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(SelectItem_default, { value: "tcp" }, {
														default: withCtx(() => [createTextVNode("TCP")]),
														_: 1
													}), createVNode(SelectItem_default, { value: "udp" }, {
														default: withCtx(() => [createTextVNode("UDP")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "tcp" }, {
												default: withCtx(() => [createTextVNode("TCP")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "udp" }, {
												default: withCtx(() => [createTextVNode("UDP")]),
												_: 1
											})]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Port *`);
										else return [createTextVNode("Port *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: port.value,
									"onUpdate:modelValue": ($event) => port.value = $event,
									type: "number",
									min: "1",
									max: "65535",
									placeholder: "8080"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`End Port (range)`);
										else return [createTextVNode("End Port (range)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: portEnd.value,
									"onUpdate:modelValue": ($event) => portEnd.value = $event,
									type: "number",
									min: "1",
									max: "65535",
									placeholder: "Optional"
								}, null, _parent, _scopeId));
								_push(`</div></div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Source`);
										else return [createTextVNode("Source")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: source.value,
									"onUpdate:modelValue": ($event) => source.value = $event,
									placeholder: "any or 192.168.1.0/24",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Comment`);
										else return [createTextVNode("Comment")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: comment.value,
									"onUpdate:modelValue": ($event) => comment.value = $event,
									placeholder: "Optional description"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (managementWarning.value) _push(ssrRenderComponent(Alert_default, { variant: "warning" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(ShieldAlert), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(ssrRenderComponent(AlertDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(managementWarning.value)}`);
													else return [createTextVNode(toDisplayString(managementWarning.value), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(unref(ShieldAlert), { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(managementWarning.value), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								if (validationError.value && port.value) _push(`<p class="text-sm text-destructive"${_scopeId}>${ssrInterpolate(validationError.value)}</p>`);
								else _push(`<!---->`);
								_push(`<div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
								_push(ssrRenderComponent(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Cancel`);
										else return [createTextVNode("Cancel")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									type: "submit",
									disabled: !!validationError.value || submitting.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (submitting.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(` ${ssrInterpolate(action.value === "allow" ? "Allow" : "Block")} Port `);
										} else return [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "mr-2 h-4 w-4 animate-spin"
										})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " Port ", 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></form>`);
							} else return [createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("Port Rule")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode("Allow or block a TCP/UDP port")]),
									_: 1
								})]),
								_: 1
							}), createVNode("form", {
								class: "space-y-4",
								onSubmit: withModifiers(submit, ["prevent"])
							}, [
								createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Action")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: action.value,
									"onUpdate:modelValue": ($event) => action.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
											default: withCtx(() => [createTextVNode("Allow")]),
											_: 1
										}), createVNode(SelectItem_default, { value: "block" }, {
											default: withCtx(() => [createTextVNode("Block")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Protocol")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: protocol.value,
									"onUpdate:modelValue": ($event) => protocol.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "tcp" }, {
											default: withCtx(() => [createTextVNode("TCP")]),
											_: 1
										}), createVNode(SelectItem_default, { value: "udp" }, {
											default: withCtx(() => [createTextVNode("UDP")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])]),
								createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Port *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: port.value,
									"onUpdate:modelValue": ($event) => port.value = $event,
									type: "number",
									min: "1",
									max: "65535",
									placeholder: "8080"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("End Port (range)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: portEnd.value,
									"onUpdate:modelValue": ($event) => portEnd.value = $event,
									type: "number",
									min: "1",
									max: "65535",
									placeholder: "Optional"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Source")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: source.value,
									"onUpdate:modelValue": ($event) => source.value = $event,
									placeholder: "any or 192.168.1.0/24",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Comment")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: comment.value,
									"onUpdate:modelValue": ($event) => comment.value = $event,
									placeholder: "Optional description"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								managementWarning.value ? (openBlock(), createBlock(Alert_default, {
									key: 0,
									variant: "warning"
								}, {
									default: withCtx(() => [createVNode(unref(ShieldAlert), { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(managementWarning.value), 1)]),
										_: 1
									})]),
									_: 1
								})) : createCommentVNode("", true),
								validationError.value && port.value ? (openBlock(), createBlock("p", {
									key: 1,
									class: "text-sm text-destructive"
								}, toDisplayString(validationError.value), 1)) : createCommentVNode("", true),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "submit",
									disabled: !!validationError.value || submitting.value
								}, {
									default: withCtx(() => [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " Port ", 1)]),
									_: 1
								}, 8, ["disabled"])])
							], 32)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [createVNode(DialogHeader_default, null, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode("Port Rule")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode("Allow or block a TCP/UDP port")]),
								_: 1
							})]),
							_: 1
						}), createVNode("form", {
							class: "space-y-4",
							onSubmit: withModifiers(submit, ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Action")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: action.value,
								"onUpdate:modelValue": ($event) => action.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
										default: withCtx(() => [createTextVNode("Allow")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "block" }, {
										default: withCtx(() => [createTextVNode("Block")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Protocol")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: protocol.value,
								"onUpdate:modelValue": ($event) => protocol.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "tcp" }, {
										default: withCtx(() => [createTextVNode("TCP")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "udp" }, {
										default: withCtx(() => [createTextVNode("UDP")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])])]),
							createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Port *")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: port.value,
								"onUpdate:modelValue": ($event) => port.value = $event,
								type: "number",
								min: "1",
								max: "65535",
								placeholder: "8080"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("End Port (range)")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: portEnd.value,
								"onUpdate:modelValue": ($event) => portEnd.value = $event,
								type: "number",
								min: "1",
								max: "65535",
								placeholder: "Optional"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Source")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: source.value,
								"onUpdate:modelValue": ($event) => source.value = $event,
								placeholder: "any or 192.168.1.0/24",
								class: "font-mono"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Comment")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: comment.value,
								"onUpdate:modelValue": ($event) => comment.value = $event,
								placeholder: "Optional description"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							managementWarning.value ? (openBlock(), createBlock(Alert_default, {
								key: 0,
								variant: "warning"
							}, {
								default: withCtx(() => [createVNode(unref(ShieldAlert), { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(managementWarning.value), 1)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true),
							validationError.value && port.value ? (openBlock(), createBlock("p", {
								key: 1,
								class: "text-sm text-destructive"
							}, toDisplayString(validationError.value), 1)) : createCommentVNode("", true),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => emit("update:open", false)
							}, {
								default: withCtx(() => [createTextVNode("Cancel")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "submit",
								disabled: !!validationError.value || submitting.value
							}, {
								default: withCtx(() => [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "mr-2 h-4 w-4 animate-spin"
								})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " Port ", 1)]),
								_: 1
							}, 8, ["disabled"])])
						], 32)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/firewall/PortRuleDialog.vue
var _sfc_setup$2 = PortRuleDialog_vue_vue_type_script_setup_true_lang_default.setup;
PortRuleDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/firewall/PortRuleDialog.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var PortRuleDialog_default = Object.assign(PortRuleDialog_vue_vue_type_script_setup_true_lang_default, { __name: "FirewallPortRuleDialog" });
//#endregion
//#region app/components/firewall/IpRuleDialog.vue?vue&type=script&setup=true&lang.ts
var IpRuleDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "IpRuleDialog",
	__ssrInlineRender: true,
	props: { open: {
		type: Boolean,
		default: false
	} },
	emits: ["update:open", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const action = ref("block");
		const address = ref("");
		const comment = ref("");
		const submitting = ref(false);
		const IP_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/;
		const CIDR_REGEX = /^(\d{1,3}\.){3}\d{1,3}\/(\d|[12]\d|3[0-2])$/;
		const validationError = computed(() => {
			if (!address.value.trim()) return "IP address or CIDR is required";
			const addr = address.value.trim();
			if (!IP_REGEX.test(addr) && !CIDR_REGEX.test(addr)) return "Invalid IP address or CIDR notation (e.g., 192.168.1.1 or 10.0.0.0/8)";
			if (IP_REGEX.test(addr)) {
				if (addr.split(".").map(Number).some((p) => p > 255)) return "Invalid IP address: octets must be 0-255";
			}
			return null;
		});
		function reset() {
			action.value = "block";
			address.value = "";
			comment.value = "";
		}
		function submit() {
			if (validationError.value) return;
			emit("submit", {
				action: action.value,
				address: address.value.trim(),
				comment: comment.value || void 0
			});
			reset();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`IP Rule`);
													else return [createTextVNode("IP Rule")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Allow or block an IP address or CIDR range`);
													else return [createTextVNode("Allow or block an IP address or CIDR range")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("IP Rule")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode("Allow or block an IP address or CIDR range")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<form class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Action`);
										else return [createTextVNode("Action")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: action.value,
									"onUpdate:modelValue": ($event) => action.value = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "allow" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Allow`);
																else return [createTextVNode("Allow")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "block" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Block`);
																else return [createTextVNode("Block")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(SelectItem_default, { value: "allow" }, {
														default: withCtx(() => [createTextVNode("Allow")]),
														_: 1
													}), createVNode(SelectItem_default, { value: "block" }, {
														default: withCtx(() => [createTextVNode("Block")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
												default: withCtx(() => [createTextVNode("Allow")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "block" }, {
												default: withCtx(() => [createTextVNode("Block")]),
												_: 1
											})]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`IP Address / CIDR *`);
										else return [createTextVNode("IP Address / CIDR *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: address.value,
									"onUpdate:modelValue": ($event) => address.value = $event,
									placeholder: "192.168.1.1 or 10.0.0.0/8",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Comment`);
										else return [createTextVNode("Comment")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: comment.value,
									"onUpdate:modelValue": ($event) => comment.value = $event,
									placeholder: "Optional description"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (validationError.value && address.value) _push(`<p class="text-sm text-destructive"${_scopeId}>${ssrInterpolate(validationError.value)}</p>`);
								else _push(`<!---->`);
								_push(`<div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
								_push(ssrRenderComponent(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Cancel`);
										else return [createTextVNode("Cancel")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									type: "submit",
									disabled: !!validationError.value || submitting.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (submitting.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(` ${ssrInterpolate(action.value === "allow" ? "Allow" : "Block")} IP `);
										} else return [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "mr-2 h-4 w-4 animate-spin"
										})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " IP ", 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></form>`);
							} else return [createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("IP Rule")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode("Allow or block an IP address or CIDR range")]),
									_: 1
								})]),
								_: 1
							}), createVNode("form", {
								class: "space-y-4",
								onSubmit: withModifiers(submit, ["prevent"])
							}, [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Action")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: action.value,
									"onUpdate:modelValue": ($event) => action.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
											default: withCtx(() => [createTextVNode("Allow")]),
											_: 1
										}), createVNode(SelectItem_default, { value: "block" }, {
											default: withCtx(() => [createTextVNode("Block")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("IP Address / CIDR *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: address.value,
									"onUpdate:modelValue": ($event) => address.value = $event,
									placeholder: "192.168.1.1 or 10.0.0.0/8",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Comment")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: comment.value,
									"onUpdate:modelValue": ($event) => comment.value = $event,
									placeholder: "Optional description"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								validationError.value && address.value ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-sm text-destructive"
								}, toDisplayString(validationError.value), 1)) : createCommentVNode("", true),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "submit",
									disabled: !!validationError.value || submitting.value
								}, {
									default: withCtx(() => [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " IP ", 1)]),
									_: 1
								}, 8, ["disabled"])])
							], 32)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [createVNode(DialogHeader_default, null, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode("IP Rule")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode("Allow or block an IP address or CIDR range")]),
								_: 1
							})]),
							_: 1
						}), createVNode("form", {
							class: "space-y-4",
							onSubmit: withModifiers(submit, ["prevent"])
						}, [
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Action")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: action.value,
								"onUpdate:modelValue": ($event) => action.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "allow" }, {
										default: withCtx(() => [createTextVNode("Allow")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "block" }, {
										default: withCtx(() => [createTextVNode("Block")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("IP Address / CIDR *")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: address.value,
								"onUpdate:modelValue": ($event) => address.value = $event,
								placeholder: "192.168.1.1 or 10.0.0.0/8",
								class: "font-mono"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Comment")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: comment.value,
								"onUpdate:modelValue": ($event) => comment.value = $event,
								placeholder: "Optional description"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							validationError.value && address.value ? (openBlock(), createBlock("p", {
								key: 0,
								class: "text-sm text-destructive"
							}, toDisplayString(validationError.value), 1)) : createCommentVNode("", true),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => emit("update:open", false)
							}, {
								default: withCtx(() => [createTextVNode("Cancel")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "submit",
								disabled: !!validationError.value || submitting.value
							}, {
								default: withCtx(() => [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "mr-2 h-4 w-4 animate-spin"
								})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(action.value === "allow" ? "Allow" : "Block") + " IP ", 1)]),
								_: 1
							}, 8, ["disabled"])])
						], 32)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/firewall/IpRuleDialog.vue
var _sfc_setup$1 = IpRuleDialog_vue_vue_type_script_setup_true_lang_default.setup;
IpRuleDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/firewall/IpRuleDialog.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var IpRuleDialog_default = Object.assign(IpRuleDialog_vue_vue_type_script_setup_true_lang_default, { __name: "FirewallIpRuleDialog" });
//#endregion
//#region app/mocks/firewall.ts
var firewallStatus = {
	enabled: true,
	backend: "ufw",
	defaultInboundPolicy: "deny",
	defaultOutboundPolicy: "allow",
	ruleCount: 12,
	lastReloadAt: (/* @__PURE__ */ new Date(Date.now() - 72e5)).toISOString()
};
var managementPorts = {
	sshPort: 22,
	panelPort: 8888,
	httpPort: 80,
	httpsPort: 443
};
var firewallRules = [
	{
		id: "fw-1",
		type: "port",
		source: "any",
		destination: "any",
		port: 22,
		portEnd: null,
		protocol: "tcp",
		action: "allow",
		active: true,
		protected: true,
		comment: "SSH access (protected)",
		createdAt: daysAgo(120)
	},
	{
		id: "fw-2",
		type: "port",
		source: "any",
		destination: "any",
		port: 8888,
		portEnd: null,
		protocol: "tcp",
		action: "allow",
		active: true,
		protected: true,
		comment: "Panel access (protected)",
		createdAt: daysAgo(120)
	},
	{
		id: "fw-3",
		type: "port",
		source: "any",
		destination: "any",
		port: 80,
		portEnd: null,
		protocol: "tcp",
		action: "allow",
		active: true,
		protected: true,
		comment: "HTTP (protected)",
		createdAt: daysAgo(120)
	},
	{
		id: "fw-4",
		type: "port",
		source: "any",
		destination: "any",
		port: 443,
		portEnd: null,
		protocol: "tcp",
		action: "allow",
		active: true,
		protected: true,
		comment: "HTTPS (protected)",
		createdAt: daysAgo(120)
	},
	{
		id: "fw-5",
		type: "port",
		source: "any",
		destination: "any",
		port: 3306,
		portEnd: null,
		protocol: "tcp",
		action: "block",
		active: true,
		comment: "Block external MySQL access",
		createdAt: daysAgo(90)
	},
	{
		id: "fw-6",
		type: "port",
		source: "192.168.1.0/24",
		destination: "any",
		port: 3306,
		portEnd: null,
		protocol: "tcp",
		action: "allow",
		active: true,
		comment: "Allow internal network MySQL",
		createdAt: daysAgo(90)
	},
	{
		id: "fw-7",
		type: "ip",
		source: "45.133.1.102",
		destination: "any",
		port: null,
		portEnd: null,
		protocol: null,
		action: "block",
		active: true,
		comment: "Blocked after brute force attempts",
		createdAt: daysAgo(14)
	},
	{
		id: "fw-8",
		type: "cidr",
		source: "10.0.0.0/8",
		destination: "any",
		port: null,
		portEnd: null,
		protocol: null,
		action: "allow",
		active: true,
		comment: "Internal network",
		createdAt: daysAgo(60)
	},
	{
		id: "fw-9",
		type: "port",
		source: "any",
		destination: "any",
		port: 53,
		portEnd: null,
		protocol: "udp",
		action: "allow",
		active: true,
		comment: "DNS queries",
		createdAt: daysAgo(45)
	},
	{
		id: "fw-10",
		type: "port",
		source: "any",
		destination: "any",
		port: 6379,
		portEnd: null,
		protocol: "tcp",
		action: "block",
		active: true,
		comment: "Block external Redis access",
		createdAt: daysAgo(30)
	},
	{
		id: "fw-11",
		type: "port",
		source: "any",
		destination: "any",
		port: 8e3,
		portEnd: 8100,
		protocol: "tcp",
		action: "allow",
		active: false,
		comment: "Dev app port range (disabled)",
		createdAt: daysAgo(7)
	},
	{
		id: "fw-12",
		type: "ip",
		source: "185.220.101.55",
		destination: "any",
		port: null,
		portEnd: null,
		protocol: null,
		action: "block",
		active: true,
		comment: "Known malicious IP",
		createdAt: daysAgo(3)
	}
];
//#endregion
//#region app/services/firewall.ts
/**
* Firewall service.
*
* API CONTRACT (future backend):
*   GET    /api/firewall                 -> getStatus()
*   GET    /api/firewall/rules           -> listRules()
*   POST   /api/firewall/rules           -> addPortRule() / addIpRule()
*   DELETE /api/firewall/rules/:id       -> removeRule()
*   POST   /api/firewall/reload          -> reload()
*   PUT    /api/firewall/toggle          -> setEnabled()
*   GET    /api/firewall/ports           -> listListeningPorts()
*   GET    /api/firewall/management-ports -> getManagementPorts()
*
* SECURITY: The backend/server agent must validate SSH + panel ports
* before applying changes. The frontend sends intent; the agent enforces safety.
*/
var state = {
	status: clone(firewallStatus),
	rules: clone(firewallRules),
	ports: clone([
		{
			port: 22,
			protocol: "tcp",
			process: "sshd",
			pid: 892,
			address: "0.0.0.0"
		},
		{
			port: 80,
			protocol: "tcp",
			process: "nginx",
			pid: 1204,
			address: "0.0.0.0"
		},
		{
			port: 443,
			protocol: "tcp",
			process: "nginx",
			pid: 1204,
			address: "0.0.0.0"
		},
		{
			port: 3306,
			protocol: "tcp",
			process: "mysqld",
			pid: 1567,
			address: "127.0.0.1"
		},
		{
			port: 6379,
			protocol: "tcp",
			process: "redis-server",
			pid: 1823,
			address: "127.0.0.1"
		},
		{
			port: 8888,
			protocol: "tcp",
			process: "mypanel-agent",
			pid: 2101,
			address: "0.0.0.0"
		},
		{
			port: 9e3,
			protocol: "tcp",
			process: "php-fpm",
			pid: 1345,
			address: "127.0.0.1"
		},
		{
			port: 53,
			protocol: "udp",
			process: "systemd-resolve",
			pid: 456,
			address: "127.0.0.53"
		},
		{
			port: 5432,
			protocol: "tcp",
			process: "postgres",
			pid: 1678,
			address: "127.0.0.1"
		},
		{
			port: 3e3,
			protocol: "tcp",
			process: "node",
			pid: 3421,
			address: "127.0.0.1"
		}
	])
};
function isManagementPort(port) {
	return [
		managementPorts.sshPort,
		managementPorts.panelPort,
		managementPorts.httpPort,
		managementPorts.httpsPort
	].includes(port);
}
var firewallService = {
	getStatus() {
		return mockResult(() => clone(state.status));
	},
	getManagementPorts() {
		return mockResult(() => clone(managementPorts));
	},
	listRules() {
		return mockResult(() => clone(state.rules));
	},
	listListeningPorts() {
		return mockResult(() => clone(state.ports));
	},
	setEnabled(enabled) {
		return mockMutation(() => {
			state.status.enabled = enabled;
			return clone(state.status);
		}, 700);
	},
	addPortRule(input) {
		return mockMutation(() => {
			const rule = {
				id: `fw-${Date.now()}`,
				type: "port",
				source: input.source || "any",
				destination: "any",
				port: input.port,
				portEnd: input.portEnd ?? null,
				protocol: input.protocol,
				action: input.action,
				active: true,
				protected: isManagementPort(input.port),
				comment: input.comment,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.rules.unshift(rule);
			state.status.ruleCount = state.rules.length;
			return {
				success: true,
				message: `Port ${input.port}/${input.protocol} ${input.action} rule added`
			};
		}, 900);
	},
	addIpRule(input) {
		return mockMutation(() => {
			const isCidr = input.address.includes("/");
			const rule = {
				id: `fw-${Date.now()}`,
				type: isCidr ? "cidr" : "ip",
				source: input.address,
				destination: "any",
				port: null,
				portEnd: null,
				protocol: null,
				action: input.action,
				active: true,
				comment: input.comment,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.rules.unshift(rule);
			state.status.ruleCount = state.rules.length;
			return {
				success: true,
				message: `IP ${input.address} ${input.action} rule added`
			};
		}, 900);
	},
	/**
	* Remove a rule. If the rule protects management access (SSH/panel/web),
	* the first call returns requiresConfirmation=true without removing it.
	* Only an explicit confirmed second call removes it.
	*/
	removeRule(id, confirmed = false) {
		return mockMutation(() => {
			const rule = state.rules.find((r) => r.id === id);
			if (!rule) return {
				success: false,
				message: "Rule not found"
			};
			if (rule.protected && !confirmed) return {
				success: false,
				requiresConfirmation: true,
				warning: `This rule protects management access (${rule.comment || `port ${rule.port}`}). Removing it may lock you out of the server.`,
				message: "Confirmation required"
			};
			state.rules = state.rules.filter((r) => r.id !== id);
			state.status.ruleCount = state.rules.length;
			return {
				success: true,
				message: "Rule removed"
			};
		}, 700);
	},
	toggleRule(id) {
		return mockMutation(() => {
			const rule = state.rules.find((r) => r.id === id);
			if (!rule) return {
				success: false,
				message: "Rule not found"
			};
			rule.active = !rule.active;
			return {
				success: true,
				message: rule.active ? "Rule enabled" : "Rule disabled"
			};
		}, 500);
	},
	reload() {
		return mockMutation(() => {
			state.status.lastReloadAt = (/* @__PURE__ */ new Date()).toISOString();
			return {
				success: true,
				message: `Firewall reloaded (${state.status.backend})`
			};
		}, 1200);
	}
};
//#endregion
//#region app/composables/useFirewall.ts
function useFirewall() {
	const status = ref(null);
	const rules = ref([]);
	const listeningPorts = ref([]);
	const managementPorts = ref(null);
	const loading = ref(true);
	const error = ref(null);
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			const [s, r, p, m] = await Promise.all([
				firewallService.getStatus(),
				firewallService.listRules(),
				firewallService.listListeningPorts(),
				firewallService.getManagementPorts()
			]);
			status.value = s;
			rules.value = r;
			listeningPorts.value = p;
			managementPorts.value = m;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load firewall data";
		} finally {
			loading.value = false;
		}
	}
	async function setEnabled(enabled) {
		try {
			status.value = await firewallService.setEnabled(enabled);
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update firewall";
			return false;
		}
	}
	async function addPortRule(input) {
		try {
			const result = await firewallService.addPortRule(input);
			if (result.success) {
				await load();
				return result.message;
			}
			return null;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to add rule";
			return null;
		}
	}
	async function addIpRule(input) {
		try {
			const result = await firewallService.addIpRule(input);
			if (result.success) {
				await load();
				return result.message;
			}
			return null;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to add rule";
			return null;
		}
	}
	/**
	* Remove a rule with management-port protection.
	* Returns { removed } or { warning } if confirmation is required.
	*/
	async function removeRule(id, confirmed = false) {
		try {
			const result = await firewallService.removeRule(id, confirmed);
			if (result.requiresConfirmation) return {
				removed: false,
				warning: result.warning
			};
			if (result.success) {
				await load();
				return { removed: true };
			}
			return {
				removed: false,
				warning: result.message
			};
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to remove rule";
			return { removed: false };
		}
	}
	async function toggleRule(id) {
		try {
			if ((await firewallService.toggleRule(id)).success) {
				await load();
				return true;
			}
			return false;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to toggle rule";
			return false;
		}
	}
	async function reload() {
		try {
			const result = await firewallService.reload();
			if (result.success) {
				await load();
				return result.message;
			}
			return null;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to reload firewall";
			return null;
		}
	}
	return {
		status,
		rules,
		listeningPorts,
		managementPorts,
		loading,
		error,
		reload,
		setEnabled,
		addPortRule,
		addIpRule,
		removeRule,
		toggleRule,
		refresh: load
	};
}
//#endregion
//#region app/pages/firewall.vue?vue&type=script&setup=true&lang.ts
var firewall_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "firewall",
	__ssrInlineRender: true,
	setup(__props) {
		const { status, rules, listeningPorts, managementPorts, loading, error, refresh, setEnabled, addPortRule, addIpRule, removeRule, toggleRule, reload } = useFirewall();
		const activeTab = ref("rules");
		const showPortDialog = ref(false);
		const showIpDialog = ref(false);
		const ruleToDelete = ref(null);
		const confirmProtectedDelete = ref(false);
		const protectedWarning = ref("");
		const reloading = ref(false);
		computed(() => rules.value.filter((r) => r.protected));
		computed(() => rules.value.filter((r) => r.type === "port" && !r.protected));
		computed(() => rules.value.filter((r) => r.type !== "port"));
		async function handleToggleEnabled(enabled) {
			if (await setEnabled(enabled)) toast.success(enabled ? "Firewall enabled" : "Firewall disabled");
		}
		async function handleAddPort(payload) {
			showPortDialog.value = false;
			const msg = await addPortRule(payload);
			if (msg) toast.success(msg);
			else toast.error("Failed to add port rule");
		}
		async function handleAddIp(payload) {
			showIpDialog.value = false;
			const msg = await addIpRule(payload);
			if (msg) toast.success(msg);
			else toast.error("Failed to add IP rule");
		}
		async function handleDelete(rule) {
			const result = await removeRule(rule.id, false);
			if (result.warning && !result.removed) {
				protectedWarning.value = result.warning;
				ruleToDelete.value = rule;
				confirmProtectedDelete.value = true;
				return;
			}
			if (result.removed) toast.success("Rule removed");
		}
		async function handleConfirmedDelete() {
			if (!ruleToDelete.value) return;
			const result = await removeRule(ruleToDelete.value.id, true);
			confirmProtectedDelete.value = false;
			ruleToDelete.value = null;
			protectedWarning.value = "";
			if (result.removed) toast.success("Protected rule removed");
			else toast.error(result.warning || "Failed to remove rule");
		}
		async function handleToggleRule(rule) {
			await toggleRule(rule.id);
		}
		async function handleReload() {
			reloading.value = true;
			const msg = await reload();
			reloading.value = false;
			if (msg) toast.success(msg);
			else toast.error("Failed to reload firewall");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Firewall",
				description: "Manage firewall rules, ports and IP access"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						disabled: reloading.value,
						onClick: handleReload
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": reloading.value }] }, null, _parent, _scopeId));
								_push(` Reload Firewall `);
							} else return [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": reloading.value }] }, null, 8, ["class"]), createTextVNode(" Reload Firewall ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						disabled: reloading.value,
						onClick: handleReload
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": reloading.value }] }, null, 8, ["class"]), createTextVNode(" Reload Firewall ")]),
						_: 1
					}, 8, ["disabled"])];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(refresh)()
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(Card_default, { class: "mb-6" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (unref(loading)) {
										_push(`<div class="flex items-center gap-4"${_scopeId}>`);
										_push(ssrRenderComponent(Skeleton_default, { class: "h-10 w-10 rounded-full" }, null, _parent, _scopeId));
										_push(`<div class="space-y-2"${_scopeId}>`);
										_push(ssrRenderComponent(Skeleton_default, { class: "h-4 w-40" }, null, _parent, _scopeId));
										_push(ssrRenderComponent(Skeleton_default, { class: "h-3 w-60" }, null, _parent, _scopeId));
										_push(`</div></div>`);
									} else if (unref(status)) {
										_push(`<div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"${_scopeId}><div class="flex items-center gap-4"${_scopeId}><div class="${ssrRenderClass([unref(status).enabled ? "bg-success/10" : "bg-destructive/10", "flex h-12 w-12 items-center justify-center rounded-full"])}"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Shield), { class: ["h-6 w-6", unref(status).enabled ? "text-success" : "text-destructive"] }, null, _parent, _scopeId));
										_push(`</div><div${_scopeId}><p class="text-lg font-semibold"${_scopeId}> Firewall ${ssrInterpolate(unref(status).enabled ? "Active" : "Inactive")}</p><p class="text-sm text-muted-foreground"${_scopeId}> Backend: `);
										_push(ssrRenderComponent(Badge_default, {
											variant: "secondary",
											class: "font-mono"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(status).backend)}`);
												else return [createTextVNode(toDisplayString(unref(status).backend), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(` · Inbound policy: `);
										_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(status).defaultInboundPolicy)}`);
												else return [createTextVNode(toDisplayString(unref(status).defaultInboundPolicy), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(` · ${ssrInterpolate(unref(status).ruleCount)} rules </p></div></div><div class="flex items-center gap-3"${_scopeId}><span class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(unref(status).enabled ? "Enabled" : "Disabled")}</span>`);
										_push(ssrRenderComponent(Switch_default, {
											checked: unref(status).enabled,
											"onUpdate:checked": handleToggleEnabled
										}, null, _parent, _scopeId));
										_push(`</div></div>`);
									} else _push(`<!---->`);
								} else return [unref(loading) ? (openBlock(), createBlock("div", {
									key: 0,
									class: "flex items-center gap-4"
								}, [createVNode(Skeleton_default, { class: "h-10 w-10 rounded-full" }), createVNode("div", { class: "space-y-2" }, [createVNode(Skeleton_default, { class: "h-4 w-40" }), createVNode(Skeleton_default, { class: "h-3 w-60" })])])) : unref(status) ? (openBlock(), createBlock("div", {
									key: 1,
									class: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
								}, [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("div", { class: ["flex h-12 w-12 items-center justify-center rounded-full", unref(status).enabled ? "bg-success/10" : "bg-destructive/10"] }, [createVNode(unref(Shield), { class: ["h-6 w-6", unref(status).enabled ? "text-success" : "text-destructive"] }, null, 8, ["class"])], 2), createVNode("div", null, [createVNode("p", { class: "text-lg font-semibold" }, " Firewall " + toDisplayString(unref(status).enabled ? "Active" : "Inactive"), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, [
									createTextVNode(" Backend: "),
									createVNode(Badge_default, {
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(status).backend), 1)]),
										_: 1
									}),
									createTextVNode(" · Inbound policy: "),
									createVNode(Badge_default, { variant: "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(status).defaultInboundPolicy), 1)]),
										_: 1
									}),
									createTextVNode(" · " + toDisplayString(unref(status).ruleCount) + " rules ", 1)
								])])]), createVNode("div", { class: "flex items-center gap-3" }, [createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(unref(status).enabled ? "Enabled" : "Disabled"), 1), createVNode(Switch_default, {
									checked: unref(status).enabled,
									"onUpdate:checked": handleToggleEnabled
								}, null, 8, ["checked"])])])) : createCommentVNode("", true)];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-5" }, {
							default: withCtx(() => [unref(loading) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "flex items-center gap-4"
							}, [createVNode(Skeleton_default, { class: "h-10 w-10 rounded-full" }), createVNode("div", { class: "space-y-2" }, [createVNode(Skeleton_default, { class: "h-4 w-40" }), createVNode(Skeleton_default, { class: "h-3 w-60" })])])) : unref(status) ? (openBlock(), createBlock("div", {
								key: 1,
								class: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
							}, [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("div", { class: ["flex h-12 w-12 items-center justify-center rounded-full", unref(status).enabled ? "bg-success/10" : "bg-destructive/10"] }, [createVNode(unref(Shield), { class: ["h-6 w-6", unref(status).enabled ? "text-success" : "text-destructive"] }, null, 8, ["class"])], 2), createVNode("div", null, [createVNode("p", { class: "text-lg font-semibold" }, " Firewall " + toDisplayString(unref(status).enabled ? "Active" : "Inactive"), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, [
								createTextVNode(" Backend: "),
								createVNode(Badge_default, {
									variant: "secondary",
									class: "font-mono"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(status).backend), 1)]),
									_: 1
								}),
								createTextVNode(" · Inbound policy: "),
								createVNode(Badge_default, { variant: "secondary" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(status).defaultInboundPolicy), 1)]),
									_: 1
								}),
								createTextVNode(" · " + toDisplayString(unref(status).ruleCount) + " rules ", 1)
							])])]), createVNode("div", { class: "flex items-center gap-3" }, [createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(unref(status).enabled ? "Enabled" : "Disabled"), 1), createVNode(Switch_default, {
								checked: unref(status).enabled,
								"onUpdate:checked": handleToggleEnabled
							}, null, 8, ["checked"])])])) : createCommentVNode("", true)]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (unref(managementPorts) && !unref(loading)) _push(ssrRenderComponent(Card_default, { class: "mb-6 border-warning/50" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex items-start gap-3 p-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Lock), { class: "mt-0.5 h-4 w-4 shrink-0 text-warning" }, null, _parent, _scopeId));
									_push(`<div class="text-sm"${_scopeId}><p class="font-medium"${_scopeId}>Protected management access</p><p class="mt-1 text-muted-foreground"${_scopeId}> SSH (${ssrInterpolate(unref(managementPorts).sshPort)}), Panel (${ssrInterpolate(unref(managementPorts).panelPort)}), HTTP (${ssrInterpolate(unref(managementPorts).httpPort)}) and HTTPS (${ssrInterpolate(unref(managementPorts).httpsPort)}) are protected. Changes that could lock you out require explicit confirmation. </p></div>`);
								} else return [createVNode(unref(Lock), { class: "mt-0.5 h-4 w-4 shrink-0 text-warning" }), createVNode("div", { class: "text-sm" }, [createVNode("p", { class: "font-medium" }, "Protected management access"), createVNode("p", { class: "mt-1 text-muted-foreground" }, " SSH (" + toDisplayString(unref(managementPorts).sshPort) + "), Panel (" + toDisplayString(unref(managementPorts).panelPort) + "), HTTP (" + toDisplayString(unref(managementPorts).httpPort) + ") and HTTPS (" + toDisplayString(unref(managementPorts).httpsPort) + ") are protected. Changes that could lock you out require explicit confirmation. ", 1)])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "flex items-start gap-3 p-4" }, {
							default: withCtx(() => [createVNode(unref(Lock), { class: "mt-0.5 h-4 w-4 shrink-0 text-warning" }), createVNode("div", { class: "text-sm" }, [createVNode("p", { class: "font-medium" }, "Protected management access"), createVNode("p", { class: "mt-1 text-muted-foreground" }, " SSH (" + toDisplayString(unref(managementPorts).sshPort) + "), Panel (" + toDisplayString(unref(managementPorts).panelPort) + "), HTTP (" + toDisplayString(unref(managementPorts).httpPort) + ") and HTTPS (" + toDisplayString(unref(managementPorts).httpsPort) + ") are protected. Changes that could lock you out require explicit confirmation. ", 1)])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<div class="mb-6 grid gap-4 md:grid-cols-3">`);
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Total Rules</p><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(rules).length)}</p></div>`);
									_push(ssrRenderComponent(unref(Shield), { class: "h-8 w-8 text-primary/30" }, null, _parent, _scopeId));
								} else return [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total Rules"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(rules).length), 1)]), createVNode(unref(Shield), { class: "h-8 w-8 text-primary/30" })];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx(() => [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total Rules"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(rules).length), 1)]), createVNode(unref(Shield), { class: "h-8 w-8 text-primary/30" })]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Listening Ports</p><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(listeningPorts).length)}</p></div>`);
									_push(ssrRenderComponent(unref(Network), { class: "h-8 w-8 text-primary/30" }, null, _parent, _scopeId));
								} else return [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Listening Ports"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(listeningPorts).length), 1)]), createVNode(unref(Network), { class: "h-8 w-8 text-primary/30" })];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx(() => [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Listening Ports"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(listeningPorts).length), 1)]), createVNode(unref(Network), { class: "h-8 w-8 text-primary/30" })]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Active Rules</p><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(rules).filter((r) => r.active).length)}</p></div>`);
									_push(ssrRenderComponent(unref(Activity), { class: "h-8 w-8 text-primary/30" }, null, _parent, _scopeId));
								} else return [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active Rules"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(rules).filter((r) => r.active).length), 1)]), createVNode(unref(Activity), { class: "h-8 w-8 text-primary/30" })];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "flex items-center justify-between p-5" }, {
							default: withCtx(() => [createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active Rules"), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(rules).filter((r) => r.active).length), 1)]), createVNode(unref(Activity), { class: "h-8 w-8 text-primary/30" })]),
							_: 1
						})];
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
							_push(`<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}>`);
							_push(ssrRenderComponent(TabsList_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(TabsTrigger_default, { value: "rules" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Rules`);
												else return [createTextVNode("Rules")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "ports" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Listening Ports`);
												else return [createTextVNode("Listening Ports")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [createVNode(TabsTrigger_default, { value: "rules" }, {
										default: withCtx(() => [createTextVNode("Rules")]),
										_: 1
									}), createVNode(TabsTrigger_default, { value: "ports" }, {
										default: withCtx(() => [createTextVNode("Listening Ports")]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<div class="flex gap-2"${_scopeId}>`);
							_push(ssrRenderComponent(Button_default, {
								size: "sm",
								onClick: ($event) => showPortDialog.value = true
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
										_push(` Port Rule `);
									} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Port Rule ")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(Button_default, {
								size: "sm",
								variant: "outline",
								onClick: ($event) => showIpDialog.value = true
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
										_push(` IP Rule `);
									} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" IP Rule ")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div></div>`);
							_push(ssrRenderComponent(TabsContent_default, {
								value: "rules",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (unref(loading)) {
											_push(`<div class="space-y-2"${_scopeId}><!--[-->`);
											ssrRenderList(6, (n) => {
												_push(ssrRenderComponent(Skeleton_default, {
													key: n,
													class: "h-12 w-full"
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										} else if (unref(rules).length === 0) _push(ssrRenderComponent(Card_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(EmptyState_default, {
													title: "No firewall rules",
													description: "Add a port or IP rule to get started."
												}, {
													action: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => showPortDialog.value = true }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
																	_push(` Add Port Rule `);
																} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Port Rule ")];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(Button_default, { onClick: ($event) => showPortDialog.value = true }, {
															default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Port Rule ")]),
															_: 1
														}, 8, ["onClick"])];
													}),
													_: 1
												}, _parent, _scopeId));
												else return [createVNode(EmptyState_default, {
													title: "No firewall rules",
													description: "Add a port or IP rule to get started."
												}, {
													action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showPortDialog.value = true }, {
														default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Port Rule ")]),
														_: 1
													}, 8, ["onClick"])]),
													_: 1
												})];
											}),
											_: 1
										}, _parent, _scopeId));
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
																								if (_push) _push(`Type`);
																								else return [createTextVNode("Type")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Source`);
																								else return [createTextVNode("Source")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Destination`);
																								else return [createTextVNode("Destination")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Port`);
																								else return [createTextVNode("Port")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Protocol`);
																								else return [createTextVNode("Protocol")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Action`);
																								else return [createTextVNode("Action")];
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
																							default: withCtx(() => [createTextVNode("Type")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Source")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx(() => [createTextVNode("Destination")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Port")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																							default: withCtx(() => [createTextVNode("Protocol")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Action")]),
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
																						default: withCtx(() => [createTextVNode("Type")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Source")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode("Destination")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Port")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																						default: withCtx(() => [createTextVNode("Protocol")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Action")]),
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
																				ssrRenderList(unref(rules), (rule) => {
																					_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, {
																								variant: "secondary",
																								class: "uppercase"
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(rule.type)}`);
																									else return [createTextVNode(toDisplayString(rule.type), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, {
																								variant: "secondary",
																								class: "uppercase"
																							}, {
																								default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																								_: 2
																							}, 1024)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(rule.source)}`);
																							else return [createTextVNode(toDisplayString(rule.source), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(rule.destination)}`);
																							else return [createTextVNode(toDisplayString(rule.destination), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) {
																								if (rule.port) _push(`<!--[-->${ssrInterpolate(rule.port)}${ssrInterpolate(rule.portEnd ? `-${rule.portEnd}` : "")}<!--]-->`);
																								else _push(`<span class="text-muted-foreground"${_scopeId}>—</span>`);
																							} else return [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																								key: 1,
																								class: "text-muted-foreground"
																							}, "—"))];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(rule.protocol ?? "—")}`);
																							else return [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(rule.action.toUpperCase())}`);
																									else return [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																								_: 2
																							}, 1032, ["variant"])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) {
																								_push(`<div class="flex items-center gap-2"${_scopeId}>`);
																								_push(ssrRenderComponent(Badge_default, {
																									variant: rule.active ? "success" : "secondary",
																									class: "text-xs"
																								}, {
																									default: withCtx((_, _push, _parent, _scopeId) => {
																										if (_push) _push(`${ssrInterpolate(rule.active ? "Active" : "Inactive")}`);
																										else return [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)];
																									}),
																									_: 2
																								}, _parent, _scopeId));
																								if (rule.protected) _push(ssrRenderComponent(unref(Lock), {
																									class: "h-3.5 w-3.5 text-warning",
																									title: "Protected management rule"
																								}, null, _parent, _scopeId));
																								else _push(`<!---->`);
																								_push(`</div>`);
																							} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																								variant: rule.active ? "success" : "secondary",
																								class: "text-xs"
																							}, {
																								default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																								_: 2
																							}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																								key: 0,
																								class: "h-3.5 w-3.5 text-warning",
																								title: "Protected management rule"
																							})) : createCommentVNode("", true)])];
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
																									title: rule.active ? "Disable rule" : "Enable rule",
																									onClick: ($event) => handleToggleRule(rule)
																								}, {
																									default: withCtx((_, _push, _parent, _scopeId) => {
																										if (_push) _push(ssrRenderComponent(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, _parent, _scopeId));
																										else return [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])];
																									}),
																									_: 2
																								}, _parent, _scopeId));
																								_push(ssrRenderComponent(Button_default, {
																									variant: "ghost",
																									size: "icon-sm",
																									disabled: rule.protected && !confirmProtectedDelete.value,
																									onClick: ($event) => handleDelete(rule)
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
																								title: rule.active ? "Disable rule" : "Enable rule",
																								onClick: ($event) => handleToggleRule(rule)
																							}, {
																								default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																								_: 2
																							}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																								variant: "ghost",
																								size: "icon-sm",
																								disabled: rule.protected && !confirmProtectedDelete.value,
																								onClick: ($event) => handleDelete(rule)
																							}, {
																								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																								_: 1
																							}, 8, ["disabled", "onClick"])])];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(`</tr>`);
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
																				return openBlock(), createBlock("tr", {
																					key: rule.id,
																					class: "transition-colors hover:bg-muted/50"
																				}, [
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, {
																							variant: "secondary",
																							class: "uppercase"
																						}, {
																							default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																							_: 2
																						}, 1024)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																							key: 1,
																							class: "text-muted-foreground"
																						}, "—"))]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																							_: 2
																						}, 1032, ["variant"])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																							variant: rule.active ? "success" : "secondary",
																							class: "text-xs"
																						}, {
																							default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																							_: 2
																						}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																							key: 0,
																							class: "h-3.5 w-3.5 text-warning",
																							title: "Protected management rule"
																						})) : createCommentVNode("", true)])]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "text-right" }, {
																						default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																							variant: "ghost",
																							size: "icon-sm",
																							title: rule.active ? "Disable rule" : "Enable rule",
																							onClick: ($event) => handleToggleRule(rule)
																						}, {
																							default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																							_: 2
																						}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																							variant: "ghost",
																							size: "icon-sm",
																							disabled: rule.protected && !confirmProtectedDelete.value,
																							onClick: ($event) => handleDelete(rule)
																						}, {
																							default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																							_: 1
																						}, 8, ["disabled", "onClick"])])]),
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
																				default: withCtx(() => [createTextVNode("Type")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Source")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode("Destination")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Port")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																				default: withCtx(() => [createTextVNode("Protocol")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Action")]),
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
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
																		return openBlock(), createBlock("tr", {
																			key: rule.id,
																			class: "transition-colors hover:bg-muted/50"
																		}, [
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, {
																					variant: "secondary",
																					class: "uppercase"
																				}, {
																					default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																					_: 2
																				}, 1024)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																					key: 1,
																					class: "text-muted-foreground"
																				}, "—"))]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																					_: 2
																				}, 1032, ["variant"])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																					variant: rule.active ? "success" : "secondary",
																					class: "text-xs"
																				}, {
																					default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																					_: 2
																				}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																					key: 0,
																					class: "h-3.5 w-3.5 text-warning",
																					title: "Protected management rule"
																				})) : createCommentVNode("", true)])]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "text-right" }, {
																				default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					title: rule.active ? "Disable rule" : "Enable rule",
																					onClick: ($event) => handleToggleRule(rule)
																				}, {
																					default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																					_: 2
																				}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																					variant: "ghost",
																					size: "icon-sm",
																					disabled: rule.protected && !confirmProtectedDelete.value,
																					onClick: ($event) => handleDelete(rule)
																				}, {
																					default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																					_: 1
																				}, 8, ["disabled", "onClick"])])]),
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
																			default: withCtx(() => [createTextVNode("Type")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Source")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																			default: withCtx(() => [createTextVNode("Destination")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Port")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																			default: withCtx(() => [createTextVNode("Protocol")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Action")]),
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
																default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
																	return openBlock(), createBlock("tr", {
																		key: rule.id,
																		class: "transition-colors hover:bg-muted/50"
																	}, [
																		createVNode(TableCell_default, null, {
																			default: withCtx(() => [createVNode(Badge_default, {
																				variant: "secondary",
																				class: "uppercase"
																			}, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																				_: 2
																			}, 1024)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																			default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																				key: 1,
																				class: "text-muted-foreground"
																			}, "—"))]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, null, {
																			default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																				_: 2
																			}, 1032, ["variant"])]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, null, {
																			default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																				variant: rule.active ? "success" : "secondary",
																				class: "text-xs"
																			}, {
																				default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																				_: 2
																			}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																				key: 0,
																				class: "h-3.5 w-3.5 text-warning",
																				title: "Protected management rule"
																			})) : createCommentVNode("", true)])]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "text-right" }, {
																			default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																				variant: "ghost",
																				size: "icon-sm",
																				title: rule.active ? "Disable rule" : "Enable rule",
																				onClick: ($event) => handleToggleRule(rule)
																			}, {
																				default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																				_: 2
																			}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																				variant: "ghost",
																				size: "icon-sm",
																				disabled: rule.protected && !confirmProtectedDelete.value,
																				onClick: ($event) => handleDelete(rule)
																			}, {
																				default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																				_: 1
																			}, 8, ["disabled", "onClick"])])]),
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
																		default: withCtx(() => [createTextVNode("Type")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Source")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Destination")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Port")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																		default: withCtx(() => [createTextVNode("Protocol")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Action")]),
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
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
																return openBlock(), createBlock("tr", {
																	key: rule.id,
																	class: "transition-colors hover:bg-muted/50"
																}, [
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, {
																			variant: "secondary",
																			class: "uppercase"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																			_: 2
																		}, 1024)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																			key: 1,
																			class: "text-muted-foreground"
																		}, "—"))]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																			_: 2
																		}, 1032, ["variant"])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																			variant: rule.active ? "success" : "secondary",
																			class: "text-xs"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																			_: 2
																		}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																			key: 0,
																			class: "h-3.5 w-3.5 text-warning",
																			title: "Protected management rule"
																		})) : createCommentVNode("", true)])]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "text-right" }, {
																		default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			title: rule.active ? "Disable rule" : "Enable rule",
																			onClick: ($event) => handleToggleRule(rule)
																		}, {
																			default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																			_: 2
																		}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			disabled: rule.protected && !confirmProtectedDelete.value,
																			onClick: ($event) => handleDelete(rule)
																		}, {
																			default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																			_: 1
																		}, 8, ["disabled", "onClick"])])]),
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
										}, _parent, _scopeId));
									} else return [unref(loading) ? (openBlock(), createBlock("div", {
										key: 0,
										class: "space-y-2"
									}, [(openBlock(), createBlock(Fragment, null, renderList(6, (n) => {
										return createVNode(Skeleton_default, {
											key: n,
											class: "h-12 w-full"
										});
									}), 64))])) : unref(rules).length === 0 ? (openBlock(), createBlock(Card_default, { key: 1 }, {
										default: withCtx(() => [createVNode(EmptyState_default, {
											title: "No firewall rules",
											description: "Add a port or IP rule to get started."
										}, {
											action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showPortDialog.value = true }, {
												default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Port Rule ")]),
												_: 1
											}, 8, ["onClick"])]),
											_: 1
										})]),
										_: 1
									})) : (openBlock(), createBlock(Card_default, { key: 2 }, {
										default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
											default: withCtx(() => [createVNode(Table_default, null, {
												default: withCtx(() => [createVNode(TableHeader_default, null, {
													default: withCtx(() => [createVNode(TableRow_default, null, {
														default: withCtx(() => [
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Type")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Source")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Destination")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Port")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Protocol")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Action")]),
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
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
														return openBlock(), createBlock("tr", {
															key: rule.id,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, {
																	variant: "secondary",
																	class: "uppercase"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																	key: 1,
																	class: "text-muted-foreground"
																}, "—"))]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																	_: 2
																}, 1032, ["variant"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																	variant: rule.active ? "success" : "secondary",
																	class: "text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																	_: 2
																}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																	key: 0,
																	class: "h-3.5 w-3.5 text-warning",
																	title: "Protected management rule"
																})) : createCommentVNode("", true)])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	title: rule.active ? "Disable rule" : "Enable rule",
																	onClick: ($event) => handleToggleRule(rule)
																}, {
																	default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																	_: 2
																}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	disabled: rule.protected && !confirmProtectedDelete.value,
																	onClick: ($event) => handleDelete(rule)
																}, {
																	default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																	_: 1
																}, 8, ["disabled", "onClick"])])]),
																_: 2
															}, 1024)
														]);
													}), 128))]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}))];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, {
								value: "ports",
								class: "mt-4"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (unref(loading)) {
											_push(`<div class="space-y-2"${_scopeId}><!--[-->`);
											ssrRenderList(6, (n) => {
												_push(ssrRenderComponent(Skeleton_default, {
													key: n,
													class: "h-12 w-full"
												}, null, _parent, _scopeId));
											});
											_push(`<!--]--></div>`);
										} else _push(ssrRenderComponent(Card_default, null, {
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
																								if (_push) _push(`Port`);
																								else return [createTextVNode("Port")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Protocol`);
																								else return [createTextVNode("Protocol")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Address`);
																								else return [createTextVNode("Address")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`Process`);
																								else return [createTextVNode("Process")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(TableHead_default, null, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) _push(`PID`);
																								else return [createTextVNode("PID")];
																							}),
																							_: 1
																						}, _parent, _scopeId));
																					} else return [
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Port")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Protocol")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Address")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("Process")]),
																							_: 1
																						}),
																						createVNode(TableHead_default, null, {
																							default: withCtx(() => [createTextVNode("PID")]),
																							_: 1
																						})
																					];
																				}),
																				_: 1
																			}, _parent, _scopeId));
																			else return [createVNode(TableRow_default, null, {
																				default: withCtx(() => [
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Port")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Protocol")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Address")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("Process")]),
																						_: 1
																					}),
																					createVNode(TableHead_default, null, {
																						default: withCtx(() => [createTextVNode("PID")]),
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
																				ssrRenderList(unref(listeningPorts), (lp) => {
																					_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono font-medium" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(lp.port)}`);
																							else return [createTextVNode(toDisplayString(lp.port), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(Badge_default, {
																								variant: "secondary",
																								class: "uppercase"
																							}, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(lp.protocol)}`);
																									else return [createTextVNode(toDisplayString(lp.protocol), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							else return [createVNode(Badge_default, {
																								variant: "secondary",
																								class: "uppercase"
																							}, {
																								default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																								_: 2
																							}, 1024)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(lp.address)}`);
																							else return [createTextVNode(toDisplayString(lp.address), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(lp.process)}`);
																							else return [createTextVNode(toDisplayString(lp.process), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(lp.pid)}`);
																							else return [createTextVNode(toDisplayString(lp.pid), 1)];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					_push(`</tr>`);
																				});
																				_push(`<!--]-->`);
																			} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
																				return openBlock(), createBlock("tr", {
																					key: `${lp.protocol}-${lp.port}`,
																					class: "transition-colors hover:bg-muted/50"
																				}, [
																					createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, null, {
																						default: withCtx(() => [createVNode(Badge_default, {
																							variant: "secondary",
																							class: "uppercase"
																						}, {
																							default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																							_: 2
																						}, 1024)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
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
																				default: withCtx(() => [createTextVNode("Port")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Protocol")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Address")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("Process")]),
																				_: 1
																			}),
																			createVNode(TableHead_default, null, {
																				default: withCtx(() => [createTextVNode("PID")]),
																				_: 1
																			})
																		]),
																		_: 1
																	})]),
																	_: 1
																}), createVNode(TableBody_default, null, {
																	default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
																		return openBlock(), createBlock("tr", {
																			key: `${lp.protocol}-${lp.port}`,
																			class: "transition-colors hover:bg-muted/50"
																		}, [
																			createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, null, {
																				default: withCtx(() => [createVNode(Badge_default, {
																					variant: "secondary",
																					class: "uppercase"
																				}, {
																					default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																					_: 2
																				}, 1024)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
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
																			default: withCtx(() => [createTextVNode("Port")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Protocol")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Address")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("Process")]),
																			_: 1
																		}),
																		createVNode(TableHead_default, null, {
																			default: withCtx(() => [createTextVNode("PID")]),
																			_: 1
																		})
																	]),
																	_: 1
																})]),
																_: 1
															}), createVNode(TableBody_default, null, {
																default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
																	return openBlock(), createBlock("tr", {
																		key: `${lp.protocol}-${lp.port}`,
																		class: "transition-colors hover:bg-muted/50"
																	}, [
																		createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, null, {
																			default: withCtx(() => [createVNode(Badge_default, {
																				variant: "secondary",
																				class: "uppercase"
																			}, {
																				default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																				_: 2
																			}, 1024)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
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
																		default: withCtx(() => [createTextVNode("Port")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Protocol")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Address")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("Process")]),
																		_: 1
																	}),
																	createVNode(TableHead_default, null, {
																		default: withCtx(() => [createTextVNode("PID")]),
																		_: 1
																	})
																]),
																_: 1
															})]),
															_: 1
														}), createVNode(TableBody_default, null, {
															default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
																return openBlock(), createBlock("tr", {
																	key: `${lp.protocol}-${lp.port}`,
																	class: "transition-colors hover:bg-muted/50"
																}, [
																	createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, null, {
																		default: withCtx(() => [createVNode(Badge_default, {
																			variant: "secondary",
																			class: "uppercase"
																		}, {
																			default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																			_: 2
																		}, 1024)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
																		_: 2
																	}, 1024),
																	createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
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
										}, _parent, _scopeId));
									} else return [unref(loading) ? (openBlock(), createBlock("div", {
										key: 0,
										class: "space-y-2"
									}, [(openBlock(), createBlock(Fragment, null, renderList(6, (n) => {
										return createVNode(Skeleton_default, {
											key: n,
											class: "h-12 w-full"
										});
									}), 64))])) : (openBlock(), createBlock(Card_default, { key: 1 }, {
										default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
											default: withCtx(() => [createVNode(Table_default, null, {
												default: withCtx(() => [createVNode(TableHeader_default, null, {
													default: withCtx(() => [createVNode(TableRow_default, null, {
														default: withCtx(() => [
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Port")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Protocol")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Address")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Process")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("PID")]),
																_: 1
															})
														]),
														_: 1
													})]),
													_: 1
												}), createVNode(TableBody_default, null, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
														return openBlock(), createBlock("tr", {
															key: `${lp.protocol}-${lp.port}`,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, { class: "font-mono font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, {
																	variant: "secondary",
																	class: "uppercase"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
																_: 2
															}, 1024)
														]);
													}), 128))]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}))];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [
							createVNode("div", { class: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" }, [createVNode(TabsList_default, null, {
								default: withCtx(() => [createVNode(TabsTrigger_default, { value: "rules" }, {
									default: withCtx(() => [createTextVNode("Rules")]),
									_: 1
								}), createVNode(TabsTrigger_default, { value: "ports" }, {
									default: withCtx(() => [createTextVNode("Listening Ports")]),
									_: 1
								})]),
								_: 1
							}), createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
								size: "sm",
								onClick: ($event) => showPortDialog.value = true
							}, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Port Rule ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								size: "sm",
								variant: "outline",
								onClick: ($event) => showIpDialog.value = true
							}, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" IP Rule ")]),
								_: 1
							}, 8, ["onClick"])])]),
							createVNode(TabsContent_default, {
								value: "rules",
								class: "mt-4"
							}, {
								default: withCtx(() => [unref(loading) ? (openBlock(), createBlock("div", {
									key: 0,
									class: "space-y-2"
								}, [(openBlock(), createBlock(Fragment, null, renderList(6, (n) => {
									return createVNode(Skeleton_default, {
										key: n,
										class: "h-12 w-full"
									});
								}), 64))])) : unref(rules).length === 0 ? (openBlock(), createBlock(Card_default, { key: 1 }, {
									default: withCtx(() => [createVNode(EmptyState_default, {
										title: "No firewall rules",
										description: "Add a port or IP rule to get started."
									}, {
										action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showPortDialog.value = true }, {
											default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Port Rule ")]),
											_: 1
										}, 8, ["onClick"])]),
										_: 1
									})]),
									_: 1
								})) : (openBlock(), createBlock(Card_default, { key: 2 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
										default: withCtx(() => [createVNode(Table_default, null, {
											default: withCtx(() => [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Type")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Source")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Destination")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Port")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Protocol")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Action")]),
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
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(rules), (rule) => {
													return openBlock(), createBlock("tr", {
														key: rule.id,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, {
																variant: "secondary",
																class: "uppercase"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.type), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(rule.source), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(rule.destination), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [rule.port ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(rule.port) + toDisplayString(rule.portEnd ? `-${rule.portEnd}` : ""), 1)], 64)) : (openBlock(), createBlock("span", {
																key: 1,
																class: "text-muted-foreground"
															}, "—"))]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden font-mono text-sm uppercase md:table-cell" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(rule.protocol ?? "—"), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: rule.action === "allow" ? "success" : "destructive" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.action.toUpperCase()), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
																variant: rule.active ? "success" : "secondary",
																class: "text-xs"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(rule.active ? "Active" : "Inactive"), 1)]),
																_: 2
															}, 1032, ["variant"]), rule.protected ? (openBlock(), createBlock(unref(Lock), {
																key: 0,
																class: "h-3.5 w-3.5 text-warning",
																title: "Protected management rule"
															})) : createCommentVNode("", true)])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																title: rule.active ? "Disable rule" : "Enable rule",
																onClick: ($event) => handleToggleRule(rule)
															}, {
																default: withCtx(() => [createVNode(unref(Activity), { class: ["h-4 w-4", rule.active ? "text-success" : "text-muted-foreground"] }, null, 8, ["class"])]),
																_: 2
															}, 1032, ["title", "onClick"]), createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm",
																disabled: rule.protected && !confirmProtectedDelete.value,
																onClick: ($event) => handleDelete(rule)
															}, {
																default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																_: 1
															}, 8, ["disabled", "onClick"])])]),
															_: 2
														}, 1024)
													]);
												}), 128))]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}))]),
								_: 1
							}),
							createVNode(TabsContent_default, {
								value: "ports",
								class: "mt-4"
							}, {
								default: withCtx(() => [unref(loading) ? (openBlock(), createBlock("div", {
									key: 0,
									class: "space-y-2"
								}, [(openBlock(), createBlock(Fragment, null, renderList(6, (n) => {
									return createVNode(Skeleton_default, {
										key: n,
										class: "h-12 w-full"
									});
								}), 64))])) : (openBlock(), createBlock(Card_default, { key: 1 }, {
									default: withCtx(() => [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
										default: withCtx(() => [createVNode(Table_default, null, {
											default: withCtx(() => [createVNode(TableHeader_default, null, {
												default: withCtx(() => [createVNode(TableRow_default, null, {
													default: withCtx(() => [
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Port")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Protocol")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Address")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Process")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("PID")]),
															_: 1
														})
													]),
													_: 1
												})]),
												_: 1
											}), createVNode(TableBody_default, null, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(listeningPorts), (lp) => {
													return openBlock(), createBlock("tr", {
														key: `${lp.protocol}-${lp.port}`,
														class: "transition-colors hover:bg-muted/50"
													}, [
														createVNode(TableCell_default, { class: "font-mono font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(lp.port), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, {
																variant: "secondary",
																class: "uppercase"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(lp.protocol), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(lp.address), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(lp.process), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "font-mono text-sm text-muted-foreground" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(lp.pid), 1)]),
															_: 2
														}, 1024)
													]);
												}), 128))]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}))]),
								_: 1
							})
						];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(PortRuleDialog_default, {
				open: showPortDialog.value,
				"management-ports": unref(managementPorts),
				"onUpdate:open": ($event) => showPortDialog.value = $event,
				onSubmit: handleAddPort
			}, null, _parent));
			_push(ssrRenderComponent(IpRuleDialog_default, {
				open: showIpDialog.value,
				"onUpdate:open": ($event) => showIpDialog.value = $event,
				onSubmit: handleAddIp
			}, null, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: confirmProtectedDelete.value,
				title: "Remove protected rule?",
				description: protectedWarning.value || "This rule protects management access. Removing it may lock you out of the server.",
				"confirm-label": "Remove Anyway",
				"onUpdate:open": ($event) => confirmProtectedDelete.value = $event,
				onConfirm: handleConfirmedDelete
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/firewall.vue
var _sfc_setup = firewall_vue_vue_type_script_setup_true_lang_default.setup;
firewall_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/firewall.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var firewall_default = firewall_vue_vue_type_script_setup_true_lang_default;

export { firewall_default as default };
//# sourceMappingURL=firewall-BaLiv9mn.mjs.map
