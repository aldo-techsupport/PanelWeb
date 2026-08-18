import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { defineComponent, resolveComponent, mergeProps, withCtx, createVNode, createTextVNode, ref, computed, unref, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Server, CheckCircle2, Loader2, Shield, Terminal, RefreshCw } from '@lucide/vue';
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
import './utils-BfrtGQwS.mjs';
import 'clsx';
import 'tailwind-merge';
import 'reka-ui';
import 'class-variance-authority';
import '@vueuse/core';

//#region app/mocks/service-port.ts
var servicePorts = [
	{
		id: "svc-postgresql",
		serviceName: "PostgreSQL",
		serviceType: "postgresql",
		description: "Advanced object-relational database",
		category: "database",
		defaultPort: 5432,
		currentConfiguredPort: 5432,
		currentListeningPort: 5432,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-mysql",
		serviceName: "MySQL",
		serviceType: "mysql",
		description: "Popular relational database server",
		category: "database",
		defaultPort: 3306,
		currentConfiguredPort: 3306,
		currentListeningPort: 3306,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-mariadb",
		serviceName: "MariaDB",
		serviceType: "mariadb",
		description: "MySQL-compatible database server",
		category: "database",
		defaultPort: 3306,
		currentConfiguredPort: 3307,
		currentListeningPort: 3307,
		protocol: "tcp",
		isDefaultPort: false,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-redis",
		serviceName: "Redis",
		serviceType: "redis",
		description: "In-memory data structure store",
		category: "storage",
		defaultPort: 6379,
		currentConfiguredPort: 6379,
		currentListeningPort: 6379,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-mongodb",
		serviceName: "MongoDB",
		serviceType: "mongodb",
		description: "Document-based NoSQL database",
		category: "database",
		defaultPort: 27017,
		currentConfiguredPort: 27017,
		currentListeningPort: null,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: false,
		supportsCustomPort: true
	},
	{
		id: "svc-ftp",
		serviceName: "vsftpd",
		serviceType: "ftp",
		description: "FTP file transfer server",
		category: "other",
		defaultPort: 21,
		currentConfiguredPort: 2121,
		currentListeningPort: 2121,
		protocol: "tcp",
		isDefaultPort: false,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-ssh",
		serviceName: "OpenSSH",
		serviceType: "ssh",
		description: "Secure shell daemon",
		category: "management",
		defaultPort: 22,
		currentConfiguredPort: 22,
		currentListeningPort: 22,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-nginx-http",
		serviceName: "Nginx HTTP",
		serviceType: "nginx",
		description: "High-performance web server (HTTP)",
		category: "webserver",
		defaultPort: 80,
		currentConfiguredPort: 80,
		currentListeningPort: 80,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-nginx-https",
		serviceName: "Nginx HTTPS",
		serviceType: "nginx",
		description: "High-performance web server (HTTPS)",
		category: "webserver",
		defaultPort: 443,
		currentConfiguredPort: 443,
		currentListeningPort: 443,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-apache-http",
		serviceName: "Apache HTTP",
		serviceType: "apache",
		description: "Apache HTTP Server (HTTP)",
		category: "webserver",
		defaultPort: 80,
		currentConfiguredPort: 8080,
		currentListeningPort: 8080,
		protocol: "tcp",
		isDefaultPort: false,
		isActive: true,
		supportsCustomPort: true
	},
	{
		id: "svc-panel",
		serviceName: "MyPanel Agent",
		serviceType: "panel",
		description: "Control panel management agent",
		category: "management",
		defaultPort: 8888,
		currentConfiguredPort: 8888,
		currentListeningPort: 8888,
		protocol: "tcp",
		isDefaultPort: true,
		isActive: true,
		supportsCustomPort: true
	}
];
(/* @__PURE__ */ new Date(Date.now() - 2592e6)).toISOString();
//#endregion
//#region app/services/servicePort.ts
/**
* Service Port Management Service.
*
* API CONTRACT (future backend):
*   GET    /api/services/:service/port          -> getServicePort()
*   PUT    /api/services/:service/port          -> updateServicePort()
*   POST   /api/services/:service/port/validate -> validatePort()
*   POST   /api/services/:service/restart       -> restartService()
*
* The frontend sends requests; the server agent executes privileged commands.
*/
var state = { services: clone(servicePorts) };
var servicePortService = {
	/** Get current port configuration for a service */
	getServicePort(serviceName) {
		return mockResult(() => {
			const svc = state.services.find((s) => s.serviceName === serviceName || s.id === serviceName);
			if (!svc) return null;
			return clone(svc);
		});
	},
	/** List all detectable services */
	listServices() {
		return mockResult(() => clone(state.services));
	},
	/** Validate if a port is available */
	async validatePort(request) {
		return mockResult(async () => {
			const { port, excludeService } = request;
			const conflict = state.services.find((s) => s.currentListeningPort === port && s.isActive && s.id !== excludeService);
			if (conflict) return {
				valid: false,
				conflictsWith: {
					serviceId: conflict.id,
					serviceName: conflict.serviceName,
					port
				},
				alreadyInUse: true
			};
			return {
				valid: true,
				alreadyInUse: false
			};
		}, 400);
	},
	/** Update service port with full workflow */
	async updateServicePort(serviceName, request) {
		return mockMutation(async () => {
			const service = state.services.find((s) => s.serviceName === serviceName || s.id === serviceName);
			if (!service) return null;
			const oldPort = service.currentListeningPort ?? service.defaultPort;
			const newPort = request.port;
			await new Promise((resolve) => setTimeout(resolve, 800));
			service.currentConfiguredPort = newPort;
			service.currentListeningPort = newPort;
			service.isDefaultPort = newPort === service.defaultPort;
			return {
				success: true,
				message: `Port updated from ${oldPort} to ${newPort}`,
				oldPort,
				newPort,
				firewallUpdated: request.updateFirewall ?? false,
				serviceRestarted: request.restartService ?? false,
				verificationPassed: true,
				historyId: `hist-${Date.now()}`
			};
		}, 1500);
	},
	/** Restart a service safely */
	async restartService(serviceName, request) {
		return mockMutation(async () => {
			await new Promise((resolve) => setTimeout(resolve, 600));
			return {
				success: true,
				wasRestarted: true,
				nowListening: true
			};
		}, 2e3);
	}
};
//#endregion
//#region app/composables/useServicePorts.ts
function useServicePorts() {
	const services = ref([]);
	const currentService = ref(null);
	const loading = ref(true);
	const updating = ref(false);
	const restarting = ref(false);
	const error = ref(null);
	const newPort = ref("");
	const validateResult = ref(null);
	async function loadServices() {
		loading.value = true;
		error.value = null;
		try {
			services.value = await servicePortService.listServices();
			if (services.value.length > 0) {
				currentService.value = services.value[0];
				newPort.value = "";
				validateResult.value = null;
			}
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load services";
		} finally {
			loading.value = false;
		}
	}
	async function selectService(serviceName) {
		currentService.value = await servicePortService.getServicePort(serviceName);
		newPort.value = "";
		validateResult.value = null;
	}
	/** Validate a port before applying */
	async function validatePort(port) {
		const request = {
			port,
			excludeService: currentService.value?.id
		};
		return await servicePortService.validatePort(request);
	}
	/** Full update workflow with validation */
	async function updatePort(port, options) {
		if (!currentService.value) return null;
		updating.value = true;
		try {
			const response = await servicePortService.updateServicePort(currentService.value.serviceName, {
				port,
				...options
			});
			if (response) {
				await loadServices();
				const updated = await servicePortService.getServicePort(currentService.value.serviceName);
				if (updated) currentService.value = updated;
			}
			return response;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to update port";
			return null;
		} finally {
			updating.value = false;
		}
	}
	async function restartCurrentService() {
		if (!currentService.value) return false;
		restarting.value = true;
		try {
			return (await servicePortService.restartService(currentService.value.serviceName)).success;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to restart service";
			return false;
		} finally {
			restarting.value = false;
		}
	}
	return {
		services,
		currentService,
		loading,
		updating,
		restarting,
		error,
		selectService,
		validatePort,
		updatePort,
		restartCurrentService
	};
}
//#endregion
//#region app/components/services/ServicePortSettings.vue?vue&type=script&setup=true&lang.ts
var ServicePortSettings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ServicePortSettings",
	__ssrInlineRender: true,
	setup(__props) {
		const { services, currentService, loading, updating, restarting, selectService, validatePort, updatePort, restartCurrentService } = useServicePorts();
		const showRestartConfirm = ref(false);
		const applyOptions = ref({
			updateFirewall: true,
			restartService: true
		});
		const validationResult = ref(null);
		const newPortInput = ref("");
		const applying = ref(false);
		const isDefaultPort = computed(() => currentService.value?.isDefaultPort ?? false);
		const isValidPortInput = computed(() => {
			if (!newPortInput.value) return false;
			const port = Number.parseInt(newPortInput.value, 10);
			return !Number.isNaN(port) && port >= 1 && port <= 65535;
		});
		async function handleValidate() {
			if (!currentService.value || !isValidPortInput.value) return;
			const port = Number.parseInt(newPortInput.value, 10);
			const result = await validatePort(port);
			validationResult.value = result ? {
				valid: result.valid,
				conflictsWith: result.conflictsWith?.serviceName
			} : null;
		}
		async function handleApply() {
			if (!currentService.value || !isValidPortInput.value || !validationResult.value?.valid) return;
			applying.value = true;
			try {
				const response = await updatePort(Number.parseInt(newPortInput.value, 10), applyOptions.value);
				if (response) {
					toast.success("Port updated successfully", { description: `${currentService.value.serviceName}: ${response.oldPort} → ${response.newPort}` });
					newPortInput.value = "";
					validationResult.value = null;
					await fetchLogs(response);
				} else toast.error("Failed to update port");
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Update failed");
			} finally {
				applying.value = false;
			}
		}
		async function handleRestart() {
			showRestartConfirm.value = true;
		}
		async function confirmRestart() {
			const success = await restartCurrentService();
			showRestartConfirm.value = false;
			if (success) toast.success("Service restarted");
			else toast.error("Restart failed");
		}
		async function fetchLogs(response) {
			console.log("Task created for:", response.message);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_WarningTriangle = resolveComponent("WarningTriangle");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
			if (unref(loading)) _push(ssrRenderComponent(Card_default, { class: "animate-pulse" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-6" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(Skeleton_default, { class: "h-10 w-full" }, null, _parent, _scopeId));
							else return [createVNode(Skeleton_default, { class: "h-10 w-full" })];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-6" }, {
						default: withCtx(() => [createVNode(Skeleton_default, { class: "h-10 w-full" })]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else if (unref(services).length > 0) _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Service Port Configuration`);
										else return [createTextVNode("Service Port Configuration")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Service Port Configuration")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="mb-6"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Select Service`);
											else return [createTextVNode("Select Service")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										"model-value": unref(currentService)?.serviceType,
										"onUpdate:modelValue": ($event) => unref(selectService)($event)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(SelectTrigger_default, { class: "mt-1" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "Choose a service..." }, null, _parent, _scopeId));
														else return [createVNode(SelectValue_default, { placeholder: "Choose a service..." })];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<!--[-->`);
															ssrRenderList(unref(services), (svc) => {
																_push(ssrRenderComponent(SelectItem_default, {
																	key: svc.id,
																	value: svc.serviceType
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(svc.serviceName)}`);
																		else return [createTextVNode(toDisplayString(svc.serviceName), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
															});
															_push(`<!--]-->`);
														} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(services), (svc) => {
															return openBlock(), createBlock(SelectItem_default, {
																key: svc.id,
																value: svc.serviceType
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(svc.serviceName), 1)]),
																_: 2
															}, 1032, ["value"]);
														}), 128))];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, { class: "mt-1" }, {
												default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Choose a service..." })]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(services), (svc) => {
													return openBlock(), createBlock(SelectItem_default, {
														key: svc.id,
														value: svc.serviceType
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(svc.serviceName), 1)]),
														_: 2
													}, 1032, ["value"]);
												}), 128))]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									if (unref(currentService)) {
										_push(`<div class="rounded-md border bg-muted/50 p-4"${_scopeId}><div class="flex items-center justify-between mb-4"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Server), { class: "h-5 w-5 text-primary" }, null, _parent, _scopeId));
										_push(`<span class="font-medium"${_scopeId}>${ssrInterpolate(unref(currentService).serviceName)}</span></div>`);
										_push(ssrRenderComponent(StatusBadge_default, { status: unref(currentService).isActive ? "running" : "stopped" }, null, _parent, _scopeId));
										_push(`</div>`);
										_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
										_push(`<div class="grid gap-3 md:grid-cols-2"${_scopeId}><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Category</p>`);
										_push(ssrRenderComponent(Badge_default, {
											variant: "secondary",
											class: "capitalize"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(currentService).category)}`);
												else return [createTextVNode(toDisplayString(unref(currentService).category), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Protocol</p>`);
										_push(ssrRenderComponent(Badge_default, {
											variant: "secondary",
											class: "uppercase"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(unref(currentService).protocol)}`);
												else return [createTextVNode(toDisplayString(unref(currentService).protocol), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Default Port</p><code class="rounded bg-background px-2 py-1 font-mono text-sm"${_scopeId}>${ssrInterpolate(unref(currentService).defaultPort)}</code></div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Configured Port</p><code class="rounded bg-background px-2 py-1 font-mono text-sm"${_scopeId}>${ssrInterpolate(unref(currentService).currentConfiguredPort)}</code></div>`);
										if (unref(currentService).currentListeningPort !== null) {
											_push(`<div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Currently Listening On</p><code class="rounded bg-background px-2 py-1 font-mono text-sm flex items-center gap-2"${_scopeId}>${ssrInterpolate(unref(currentService).currentListeningPort)} `);
											if (unref(currentService).currentListeningPort === unref(currentService).currentConfiguredPort) _push(ssrRenderComponent(unref(CheckCircle2), { class: "h-3.5 w-3.5 text-success" }, null, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`</code></div>`);
										} else _push(`<div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Currently Listening On</p><span class="text-sm text-destructive"${_scopeId}>Not listening</span></div>`);
										_push(`</div></div>`);
									} else _push(`<!---->`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div class="mt-6 space-y-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Change Port`);
											else return [createTextVNode("Change Port")];
										}),
										_: 1
									}, _parent, _scopeId));
									if (isDefaultPort.value) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Using default`);
											else return [createTextVNode("Using default")];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Badge_default, { variant: "success" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Custom port`);
											else return [createTextVNode("Custom port")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="grid gap-2 md:grid-cols-[1fr_auto_1fr]"${_scopeId}><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`New Port *`);
											else return [createTextVNode("New Port *")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: newPortInput.value,
										"onUpdate:modelValue": ($event) => newPortInput.value = $event,
										type: "number",
										min: "1",
										max: "65535",
										placeholder: "Enter port number",
										disabled: unref(updating)
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, {
										disabled: !isValidPortInput.value || unref(updating),
										onClick: handleValidate
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(updating)) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Shield), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
												_push(` Validate `);
											} else return [unref(updating) ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "mr-2 h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Shield), {
												key: 1,
												class: "mr-2 h-4 w-4"
											})), createTextVNode(" Validate ")];
										}),
										_: 1
									}, _parent, _scopeId));
									if (validationResult.value) {
										_push(`<div class="flex items-center"${_scopeId}>`);
										if (validationResult.value.valid) _push(`<span class="text-success"${_scopeId}>✓ Available</span>`);
										else if (validationResult.value.conflictsWith) _push(`<span class="text-destructive"${_scopeId}> ✗ Conflict: ${ssrInterpolate(validationResult.value.conflictsWith)}</span>`);
										else _push(`<!---->`);
										_push(`</div>`);
									} else _push(`<!---->`);
									_push(`</div>`);
									if (validationResult.value && validationResult.value.conflictsWith) _push(ssrRenderComponent(Alert_default, { variant: "destructive" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(_component_WarningTriangle, { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(ssrRenderComponent(AlertDescription_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` Port ${ssrInterpolate(newPortInput.value)} is already in use by ${ssrInterpolate(validationResult.value.conflictsWith)}. Please choose a different port. `);
														else return [createTextVNode(" Port " + toDisplayString(newPortInput.value) + " is already in use by " + toDisplayString(validationResult.value.conflictsWith) + ". Please choose a different port. ", 1)];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(_component_WarningTriangle, { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
												default: withCtx(() => [createTextVNode(" Port " + toDisplayString(newPortInput.value) + " is already in use by " + toDisplayString(validationResult.value.conflictsWith) + ". Please choose a different port. ", 1)]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`<div class="space-y-2 rounded-md border p-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Switch_default, {
										id: "firewall",
										modelValue: applyOptions.value.updateFirewall,
										"onUpdate:modelValue": ($event) => applyOptions.value.updateFirewall = $event,
										disabled: unref(updating)
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(Label_default, { for: "firewall" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Update firewall rules automatically`);
											else return [createTextVNode("Update firewall rules automatically")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Switch_default, {
										id: "restart",
										modelValue: applyOptions.value.restartService,
										"onUpdate:modelValue": ($event) => applyOptions.value.restartService = $event,
										disabled: unref(updating)
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(Label_default, { for: "restart" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Restart service automatically`);
											else return [createTextVNode("Restart service automatically")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div><div class="flex gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										disabled: !isValidPortInput.value || !!validationResult.value?.conflictsWith || unref(updating),
										onClick: handleApply
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (applying.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Terminal), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
												_push(` Apply Changes `);
											} else return [applying.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "mr-2 h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Terminal), {
												key: 1,
												class: "mr-2 h-4 w-4"
											})), createTextVNode(" Apply Changes ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										onClick: handleRestart,
										disabled: unref(restarting) || !unref(currentService)?.isActive
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(restarting)) _push(ssrRenderComponent(unref(RefreshCw), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(` Restart Now `);
											} else return [unref(restarting) ? (openBlock(), createBlock(unref(RefreshCw), {
												key: 0,
												class: "mr-2 h-4 w-4 animate-spin"
											})) : createCommentVNode("", true), createTextVNode(" Restart Now ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div class="mt-6 flex justify-end"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "ghost",
										size: "sm",
										onClick: ($event) => unref(selectService)(unref(currentService)?.serviceType || "")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Reset to Default Port `);
											else return [createTextVNode(" Reset to Default Port ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [
									createVNode("div", { class: "mb-6" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Select Service")]),
										_: 1
									}), createVNode(Select_default, {
										"model-value": unref(currentService)?.serviceType,
										"onUpdate:modelValue": ($event) => unref(selectService)($event)
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, { class: "mt-1" }, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Choose a service..." })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(services), (svc) => {
												return openBlock(), createBlock(SelectItem_default, {
													key: svc.id,
													value: svc.serviceType
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(svc.serviceName), 1)]),
													_: 2
												}, 1032, ["value"]);
											}), 128))]),
											_: 1
										})]),
										_: 1
									}, 8, ["model-value", "onUpdate:modelValue"])]),
									unref(currentService) ? (openBlock(), createBlock("div", {
										key: 0,
										class: "rounded-md border bg-muted/50 p-4"
									}, [
										createVNode("div", { class: "flex items-center justify-between mb-4" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Server), { class: "h-5 w-5 text-primary" }), createVNode("span", { class: "font-medium" }, toDisplayString(unref(currentService).serviceName), 1)]), createVNode(StatusBadge_default, { status: unref(currentService).isActive ? "running" : "stopped" }, null, 8, ["status"])]),
										createVNode(Separator_default),
										createVNode("div", { class: "grid gap-3 md:grid-cols-2" }, [
											createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Category"), createVNode(Badge_default, {
												variant: "secondary",
												class: "capitalize"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(currentService).category), 1)]),
												_: 1
											})]),
											createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Protocol"), createVNode(Badge_default, {
												variant: "secondary",
												class: "uppercase"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(currentService).protocol), 1)]),
												_: 1
											})]),
											createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Default Port"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm" }, toDisplayString(unref(currentService).defaultPort), 1)]),
											createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configured Port"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm" }, toDisplayString(unref(currentService).currentConfiguredPort), 1)]),
											unref(currentService).currentListeningPort !== null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Currently Listening On"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm flex items-center gap-2" }, [createTextVNode(toDisplayString(unref(currentService).currentListeningPort) + " ", 1), unref(currentService).currentListeningPort === unref(currentService).currentConfiguredPort ? (openBlock(), createBlock(unref(CheckCircle2), {
												key: 0,
												class: "h-3.5 w-3.5 text-success"
											})) : createCommentVNode("", true)])])) : (openBlock(), createBlock("div", { key: 1 }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Currently Listening On"), createVNode("span", { class: "text-sm text-destructive" }, "Not listening")]))
										])
									])) : createCommentVNode("", true),
									createVNode(Separator_default),
									createVNode("div", { class: "mt-6 space-y-4" }, [
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode(Label_default, null, {
											default: withCtx(() => [createTextVNode("Change Port")]),
											_: 1
										}), isDefaultPort.value ? (openBlock(), createBlock(Badge_default, {
											key: 0,
											variant: "secondary"
										}, {
											default: withCtx(() => [createTextVNode("Using default")]),
											_: 1
										})) : (openBlock(), createBlock(Badge_default, {
											key: 1,
											variant: "success"
										}, {
											default: withCtx(() => [createTextVNode("Custom port")]),
											_: 1
										}))]),
										createVNode("div", { class: "grid gap-2 md:grid-cols-[1fr_auto_1fr]" }, [
											createVNode("div", null, [createVNode(Label_default, null, {
												default: withCtx(() => [createTextVNode("New Port *")]),
												_: 1
											}), createVNode(Input_default, {
												modelValue: newPortInput.value,
												"onUpdate:modelValue": ($event) => newPortInput.value = $event,
												type: "number",
												min: "1",
												max: "65535",
												placeholder: "Enter port number",
												disabled: unref(updating)
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"disabled"
											])]),
											createVNode(Button_default, {
												disabled: !isValidPortInput.value || unref(updating),
												onClick: handleValidate
											}, {
												default: withCtx(() => [unref(updating) ? (openBlock(), createBlock(unref(Loader2), {
													key: 0,
													class: "mr-2 h-4 w-4 animate-spin"
												})) : (openBlock(), createBlock(unref(Shield), {
													key: 1,
													class: "mr-2 h-4 w-4"
												})), createTextVNode(" Validate ")]),
												_: 1
											}, 8, ["disabled"]),
											validationResult.value ? (openBlock(), createBlock("div", {
												key: 0,
												class: "flex items-center"
											}, [validationResult.value.valid ? (openBlock(), createBlock("span", {
												key: 0,
												class: "text-success"
											}, "✓ Available")) : validationResult.value.conflictsWith ? (openBlock(), createBlock("span", {
												key: 1,
												class: "text-destructive"
											}, " ✗ Conflict: " + toDisplayString(validationResult.value.conflictsWith), 1)) : createCommentVNode("", true)])) : createCommentVNode("", true)
										]),
										validationResult.value && validationResult.value.conflictsWith ? (openBlock(), createBlock(Alert_default, {
											key: 0,
											variant: "destructive"
										}, {
											default: withCtx(() => [createVNode(_component_WarningTriangle, { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
												default: withCtx(() => [createTextVNode(" Port " + toDisplayString(newPortInput.value) + " is already in use by " + toDisplayString(validationResult.value.conflictsWith) + ". Please choose a different port. ", 1)]),
												_: 1
											})]),
											_: 1
										})) : createCommentVNode("", true),
										createVNode("div", { class: "space-y-2 rounded-md border p-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
											id: "firewall",
											modelValue: applyOptions.value.updateFirewall,
											"onUpdate:modelValue": ($event) => applyOptions.value.updateFirewall = $event,
											disabled: unref(updating)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"disabled"
										]), createVNode(Label_default, { for: "firewall" }, {
											default: withCtx(() => [createTextVNode("Update firewall rules automatically")]),
											_: 1
										})]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
											id: "restart",
											modelValue: applyOptions.value.restartService,
											"onUpdate:modelValue": ($event) => applyOptions.value.restartService = $event,
											disabled: unref(updating)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"disabled"
										]), createVNode(Label_default, { for: "restart" }, {
											default: withCtx(() => [createTextVNode("Restart service automatically")]),
											_: 1
										})])]),
										createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
											disabled: !isValidPortInput.value || !!validationResult.value?.conflictsWith || unref(updating),
											onClick: handleApply
										}, {
											default: withCtx(() => [applying.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "mr-2 h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Terminal), {
												key: 1,
												class: "mr-2 h-4 w-4"
											})), createTextVNode(" Apply Changes ")]),
											_: 1
										}, 8, ["disabled"]), createVNode(Button_default, {
											variant: "outline",
											onClick: handleRestart,
											disabled: unref(restarting) || !unref(currentService)?.isActive
										}, {
											default: withCtx(() => [unref(restarting) ? (openBlock(), createBlock(unref(RefreshCw), {
												key: 0,
												class: "mr-2 h-4 w-4 animate-spin"
											})) : createCommentVNode("", true), createTextVNode(" Restart Now ")]),
											_: 1
										}, 8, ["disabled"])])
									]),
									createVNode(Separator_default),
									createVNode("div", { class: "mt-6 flex justify-end" }, [createVNode(Button_default, {
										variant: "ghost",
										size: "sm",
										onClick: ($event) => unref(selectService)(unref(currentService)?.serviceType || "")
									}, {
										default: withCtx(() => [createTextVNode(" Reset to Default Port ")]),
										_: 1
									}, 8, ["onClick"])])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Service Port Configuration")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [
							createVNode("div", { class: "mb-6" }, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Select Service")]),
								_: 1
							}), createVNode(Select_default, {
								"model-value": unref(currentService)?.serviceType,
								"onUpdate:modelValue": ($event) => unref(selectService)($event)
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, { class: "mt-1" }, {
									default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Choose a service..." })]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(services), (svc) => {
										return openBlock(), createBlock(SelectItem_default, {
											key: svc.id,
											value: svc.serviceType
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(svc.serviceName), 1)]),
											_: 2
										}, 1032, ["value"]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							}, 8, ["model-value", "onUpdate:modelValue"])]),
							unref(currentService) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "rounded-md border bg-muted/50 p-4"
							}, [
								createVNode("div", { class: "flex items-center justify-between mb-4" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Server), { class: "h-5 w-5 text-primary" }), createVNode("span", { class: "font-medium" }, toDisplayString(unref(currentService).serviceName), 1)]), createVNode(StatusBadge_default, { status: unref(currentService).isActive ? "running" : "stopped" }, null, 8, ["status"])]),
								createVNode(Separator_default),
								createVNode("div", { class: "grid gap-3 md:grid-cols-2" }, [
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Category"), createVNode(Badge_default, {
										variant: "secondary",
										class: "capitalize"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(currentService).category), 1)]),
										_: 1
									})]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Protocol"), createVNode(Badge_default, {
										variant: "secondary",
										class: "uppercase"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(currentService).protocol), 1)]),
										_: 1
									})]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Default Port"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm" }, toDisplayString(unref(currentService).defaultPort), 1)]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Configured Port"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm" }, toDisplayString(unref(currentService).currentConfiguredPort), 1)]),
									unref(currentService).currentListeningPort !== null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Currently Listening On"), createVNode("code", { class: "rounded bg-background px-2 py-1 font-mono text-sm flex items-center gap-2" }, [createTextVNode(toDisplayString(unref(currentService).currentListeningPort) + " ", 1), unref(currentService).currentListeningPort === unref(currentService).currentConfiguredPort ? (openBlock(), createBlock(unref(CheckCircle2), {
										key: 0,
										class: "h-3.5 w-3.5 text-success"
									})) : createCommentVNode("", true)])])) : (openBlock(), createBlock("div", { key: 1 }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Currently Listening On"), createVNode("span", { class: "text-sm text-destructive" }, "Not listening")]))
								])
							])) : createCommentVNode("", true),
							createVNode(Separator_default),
							createVNode("div", { class: "mt-6 space-y-4" }, [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Change Port")]),
									_: 1
								}), isDefaultPort.value ? (openBlock(), createBlock(Badge_default, {
									key: 0,
									variant: "secondary"
								}, {
									default: withCtx(() => [createTextVNode("Using default")]),
									_: 1
								})) : (openBlock(), createBlock(Badge_default, {
									key: 1,
									variant: "success"
								}, {
									default: withCtx(() => [createTextVNode("Custom port")]),
									_: 1
								}))]),
								createVNode("div", { class: "grid gap-2 md:grid-cols-[1fr_auto_1fr]" }, [
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("New Port *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: newPortInput.value,
										"onUpdate:modelValue": ($event) => newPortInput.value = $event,
										type: "number",
										min: "1",
										max: "65535",
										placeholder: "Enter port number",
										disabled: unref(updating)
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"disabled"
									])]),
									createVNode(Button_default, {
										disabled: !isValidPortInput.value || unref(updating),
										onClick: handleValidate
									}, {
										default: withCtx(() => [unref(updating) ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "mr-2 h-4 w-4 animate-spin"
										})) : (openBlock(), createBlock(unref(Shield), {
											key: 1,
											class: "mr-2 h-4 w-4"
										})), createTextVNode(" Validate ")]),
										_: 1
									}, 8, ["disabled"]),
									validationResult.value ? (openBlock(), createBlock("div", {
										key: 0,
										class: "flex items-center"
									}, [validationResult.value.valid ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-success"
									}, "✓ Available")) : validationResult.value.conflictsWith ? (openBlock(), createBlock("span", {
										key: 1,
										class: "text-destructive"
									}, " ✗ Conflict: " + toDisplayString(validationResult.value.conflictsWith), 1)) : createCommentVNode("", true)])) : createCommentVNode("", true)
								]),
								validationResult.value && validationResult.value.conflictsWith ? (openBlock(), createBlock(Alert_default, {
									key: 0,
									variant: "destructive"
								}, {
									default: withCtx(() => [createVNode(_component_WarningTriangle, { class: "h-4 w-4" }), createVNode(AlertDescription_default, null, {
										default: withCtx(() => [createTextVNode(" Port " + toDisplayString(newPortInput.value) + " is already in use by " + toDisplayString(validationResult.value.conflictsWith) + ". Please choose a different port. ", 1)]),
										_: 1
									})]),
									_: 1
								})) : createCommentVNode("", true),
								createVNode("div", { class: "space-y-2 rounded-md border p-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
									id: "firewall",
									modelValue: applyOptions.value.updateFirewall,
									"onUpdate:modelValue": ($event) => applyOptions.value.updateFirewall = $event,
									disabled: unref(updating)
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"disabled"
								]), createVNode(Label_default, { for: "firewall" }, {
									default: withCtx(() => [createTextVNode("Update firewall rules automatically")]),
									_: 1
								})]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
									id: "restart",
									modelValue: applyOptions.value.restartService,
									"onUpdate:modelValue": ($event) => applyOptions.value.restartService = $event,
									disabled: unref(updating)
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"disabled"
								]), createVNode(Label_default, { for: "restart" }, {
									default: withCtx(() => [createTextVNode("Restart service automatically")]),
									_: 1
								})])]),
								createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
									disabled: !isValidPortInput.value || !!validationResult.value?.conflictsWith || unref(updating),
									onClick: handleApply
								}, {
									default: withCtx(() => [applying.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(Terminal), {
										key: 1,
										class: "mr-2 h-4 w-4"
									})), createTextVNode(" Apply Changes ")]),
									_: 1
								}, 8, ["disabled"]), createVNode(Button_default, {
									variant: "outline",
									onClick: handleRestart,
									disabled: unref(restarting) || !unref(currentService)?.isActive
								}, {
									default: withCtx(() => [unref(restarting) ? (openBlock(), createBlock(unref(RefreshCw), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : createCommentVNode("", true), createTextVNode(" Restart Now ")]),
									_: 1
								}, 8, ["disabled"])])
							]),
							createVNode(Separator_default),
							createVNode("div", { class: "mt-6 flex justify-end" }, [createVNode(Button_default, {
								variant: "ghost",
								size: "sm",
								onClick: ($event) => unref(selectService)(unref(currentService)?.serviceType || "")
							}, {
								default: withCtx(() => [createTextVNode(" Reset to Default Port ")]),
								_: 1
							}, 8, ["onClick"])])
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-6 text-center" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<p${_scopeId}>No services detected.</p>`);
							else return [createVNode("p", null, "No services detected.")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-6 text-center" }, {
						default: withCtx(() => [createVNode("p", null, "No services detected.")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (showRestartConfirm.value) _push(ssrRenderComponent(ConfirmDialog_default, {
				open: showRestartConfirm.value,
				title: "Restart Service?",
				description: `${unref(currentService)?.serviceName} will be restarted.`,
				"confirm-label": "Restart",
				"onUpdate:open": ($event) => showRestartConfirm.value = $event,
				onConfirm: confirmRestart
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/services/ServicePortSettings.vue
var _sfc_setup$1 = ServicePortSettings_vue_vue_type_script_setup_true_lang_default.setup;
ServicePortSettings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/services/ServicePortSettings.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ServicePortSettings_default = Object.assign(ServicePortSettings_vue_vue_type_script_setup_true_lang_default, { __name: "ServicesServicePortSettings" });
//#endregion
//#region app/pages/services/port-settings.vue?vue&type=script&setup=true&lang.ts
var port_settings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "port-settings",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_CardContent = resolveComponent("CardContent");
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Service Ports",
				description: "Configure custom ports for installed services"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ; else return [];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(ServicePortSettings_default, null, null, _parent, _scopeId));
					else return [createVNode(ServicePortSettings_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_CardContent, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<p class="text-sm text-muted-foreground"${_scopeId}> When you change a service port and enable &quot;Update firewall rules automatically&quot;, the new port will be allowed in the firewall. The existing rule on the old port will remain unless manually removed. Review your firewall rules at `);
								_push(ssrRenderComponent(_component_NuxtLink, {
									to: "/firewall",
									class: "font-mono underline hover:no-underline"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`/firewall`);
										else return [createTextVNode("/firewall")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`. </p>`);
							} else return [createVNode("p", { class: "text-sm text-muted-foreground" }, [
								createTextVNode(" When you change a service port and enable \"Update firewall rules automatically\", the new port will be allowed in the firewall. The existing rule on the old port will remain unless manually removed. Review your firewall rules at "),
								createVNode(_component_NuxtLink, {
									to: "/firewall",
									class: "font-mono underline hover:no-underline"
								}, {
									default: withCtx(() => [createTextVNode("/firewall")]),
									_: 1
								}),
								createTextVNode(". ")
							])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_CardContent, { class: "p-5" }, {
						default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, [
							createTextVNode(" When you change a service port and enable \"Update firewall rules automatically\", the new port will be allowed in the firewall. The existing rule on the old port will remain unless manually removed. Review your firewall rules at "),
							createVNode(_component_NuxtLink, {
								to: "/firewall",
								class: "font-mono underline hover:no-underline"
							}, {
								default: withCtx(() => [createTextVNode("/firewall")]),
								_: 1
							}),
							createTextVNode(". ")
						])]),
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
//#region app/pages/services/port-settings.vue
var _sfc_setup = port_settings_vue_vue_type_script_setup_true_lang_default.setup;
port_settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/port-settings.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var port_settings_default = port_settings_vue_vue_type_script_setup_true_lang_default;

export { port_settings_default as default };
//# sourceMappingURL=port-settings-Cq08eKvf.mjs.map
