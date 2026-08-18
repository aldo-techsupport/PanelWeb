import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { D as DropdownMenu_default, a as DropdownMenuTrigger_default, b as DropdownMenuContent_default, c as DropdownMenuItem_default, d as DropdownMenuSeparator_default } from './DropdownMenuSeparator-Cc-xiNPx.mjs';
import { h as hoursAgo, d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { m as mockMutation, c as clone, a as mockResult } from './api-0DQVgFcn.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogDescription_default } from './DialogDescription-B0TG9Rtm.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { T as Textarea_default } from './Textarea-Buvd_o8D.mjs';
import { A as AlertTitle_default, C as Checkbox_default } from './AlertTitle-D0x2iUS3.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, computed, mergeProps, withModifiers, resolveComponent, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { RefreshCw, Plus, ShieldCheck, AlertTriangle, RotateCw, MoreHorizontal, Eye, Ban, Loader2 } from '@lucide/vue';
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

//#region app/mocks/ssl.ts
var sslCertificates = [
	{
		id: "cert-1",
		commonName: "example.com",
		domains: ["example.com", "www.example.com"],
		issuer: "Let's Encrypt R11",
		serialNumber: "04:5e:7a:3b:c9:12:8f:4d:6e:23:91:ab:cd:ef:01:23",
		validFrom: (/* @__PURE__ */ new Date(Date.now() - 2592e6)).toISOString(),
		validUntil: new Date(Date.now() + 7776e6).toISOString(),
		signatureAlgorithm: "SHA256withRSA",
		keyType: "RSA",
		keySize: 2048,
		fingerprint: "AB:C4:D5:E6:F7:08:19:2A:3B:4C:5D:6E:7F:80:91:A2:B3:C4:D5:E6",
		status: "active",
		provider: "letsencrypt",
		email: "admin@example.com",
		challengeType: "http-01",
		autoRenew: true,
		renewalDaysBeforeExpiration: 30,
		nextRenewalAt: new Date(Date.now() + 5184e6).toISOString(),
		httpsRedirect: true,
		websiteId: "site-1",
		createdAt: daysAgo(31),
		installedAt: hoursAgo(2)
	},
	{
		id: "cert-2",
		commonName: "test.com",
		domains: ["test.com"],
		issuer: "Let's Encrypt R11",
		serialNumber: "12:3a:bc:de:f0:11:22:33:44:55:66:77:88:99:aa:bb",
		validFrom: (/* @__PURE__ */ new Date(Date.now() - 76896e5)).toISOString(),
		validUntil: new Date(Date.now() + 1296e6).toISOString(),
		signatureAlgorithm: "SHA256withRSA",
		keyType: "RSA",
		keySize: 2048,
		fingerprint: "CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF",
		status: "expiring",
		provider: "letsencrypt",
		email: "contact@test.com",
		challengeType: "http-01",
		autoRenew: false,
		renewalDaysBeforeExpiration: 30,
		httpsRedirect: true,
		websiteId: "site-2",
		createdAt: daysAgo(90),
		installedAt: hoursAgo(48)
	},
	{
		id: "cert-3",
		commonName: "blog.acme.io",
		domains: ["blog.acme.io"],
		issuer: "Let's Encrypt R11",
		serialNumber: "ab:cd:ef:01:23:45:67:89:01:23:45:67:89:ab:cd:ef",
		validFrom: (/* @__PURE__ */ new Date(Date.now() - 5184e6)).toISOString(),
		validUntil: new Date(Date.now() + 10368e6).toISOString(),
		signatureAlgorithm: "SHA256withRSA",
		keyType: "RSA",
		keySize: 2048,
		fingerprint: "AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD",
		status: "active",
		provider: "letsencrypt",
		email: "sysadmin@acme.io",
		challengeType: "http-01",
		autoRenew: true,
		renewalDaysBeforeExpiration: 30,
		nextRenewalAt: new Date(Date.now() + 2592e6).toISOString(),
		httpsRedirect: true,
		websiteId: "site-3",
		createdAt: daysAgo(61),
		installedAt: daysAgo(60)
	},
	{
		id: "cert-4",
		commonName: "api.myapp.dev",
		domains: ["api.myapp.dev"],
		issuer: "Let's Encrypt R11",
		serialNumber: "ff:ee:dd:cc:bb:aa:99:88:77:66:55:44:33:22:11:00",
		validFrom: (/* @__PURE__ */ new Date(Date.now() - 38016e5)).toISOString(),
		validUntil: new Date(Date.now() + 3888e6).toISOString(),
		signatureAlgorithm: "SHA256withRSA",
		keyType: "RSA",
		keySize: 2048,
		fingerprint: "11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44",
		status: "active",
		provider: "letsencrypt",
		email: "dev@myapp.dev",
		challengeType: "http-01",
		autoRenew: true,
		renewalDaysBeforeExpiration: 30,
		httpsRedirect: true,
		websiteId: "site-5",
		createdAt: hoursAgo(1200),
		installedAt: hoursAgo(1198)
	}
];
//#endregion
//#region app/services/certificates.ts
var state = { certificates: clone(sslCertificates) };
/**
* SSL Certificate service.
* Flask mapping later: GET /api/certificates, POST /api/certificates, DELETE /api/certificates/:id
*/
var certificateService = {
	list() {
		return mockResult(() => clone(state.certificates));
	},
	get(id) {
		return mockResult(() => {
			const cert = state.certificates.find((c) => c.id === id);
			if (!cert) throw new Error("Certificate not found");
			return clone(cert);
		});
	},
	issue(input) {
		return mockMutation(() => {
			const now = /* @__PURE__ */ new Date();
			const expires = new Date(now.getTime() + 7776e6);
			const cert = {
				id: `cert-${Date.now()}`,
				commonName: input.domains[0],
				domains: input.domains,
				issuer: "Let's Encrypt R11",
				serialNumber: generateSerial(),
				validFrom: now.toISOString(),
				validUntil: expires.toISOString(),
				signatureAlgorithm: "SHA256withRSA",
				keyType: "RSA",
				keySize: 2048,
				fingerprint: generateFingerprint(),
				status: "active",
				provider: "letsencrypt",
				email: input.email,
				challengeType: input.challengeType,
				autoRenew: input.autoRenew,
				renewalDaysBeforeExpiration: input.renewalDaysBeforeExpiration,
				nextRenewalAt: input.autoRenew ? (/* @__PURE__ */ new Date(expires.getTime() - input.renewalDaysBeforeExpiration * 24 * 60 * 60 * 1e3)).toISOString() : void 0,
				httpsRedirect: input.httpToHttpsRedirect,
				createdAt: now.toISOString(),
				installedAt: now.toISOString()
			};
			state.certificates.unshift(cert);
			return clone(cert);
		}, 2500);
	},
	renew(id) {
		return mockMutation(() => {
			const cert = state.certificates.find((c) => c.id === id);
			if (!cert) throw new Error("Certificate not found");
			const now = /* @__PURE__ */ new Date();
			cert.validUntil = new Date(now.getTime() + 7776e6).toISOString();
			cert.status = "active";
			cert.installedAt = now.toISOString();
			if (cert.autoRenew) cert.nextRenewalAt = new Date(now.getTime() + (90 - cert.renewalDaysBeforeExpiration) * 24 * 60 * 60 * 1e3).toISOString();
			return clone(cert);
		}, 1800);
	},
	revoke(id) {
		return mockMutation(() => {
			const idx = state.certificates.findIndex((c) => c.id === id);
			if (idx === -1) throw new Error("Certificate not found");
			state.certificates.splice(idx, 1);
		}, 800);
	}
};
function generateSerial() {
	const hex = "0123456789abcdef";
	let serial = "";
	for (let i = 0; i < 16; i++) {
		if (i > 0) serial += ":";
		serial += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)];
	}
	return serial;
}
function generateFingerprint() {
	const hex = "0123456789ABCDEF";
	let fp = "";
	for (let i = 0; i < 20; i++) {
		if (i > 0) fp += ":";
		fp += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)];
	}
	return fp;
}
//#endregion
//#region app/components/ssl/IssueCertificateDialog.vue?vue&type=script&setup=true&lang.ts
var IssueCertificateDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "IssueCertificateDialog",
	__ssrInlineRender: true,
	props: { open: {
		type: Boolean,
		default: false
	} },
	emits: ["update:open", "issued"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const domains = ref("");
		const email = ref("");
		const provider = ref("letsencrypt");
		const challengeType = ref("http-01");
		const autoRenew = ref(true);
		const httpToHttpsRedirect = ref(true);
		const issuing = ref(false);
		const domainList = () => domains.value.split("\n").map((d) => d.trim()).filter((d) => d.length > 0);
		async function issue() {
			const domainsArray = domainList();
			if (domainsArray.length === 0 || !email.value.includes("@")) {
				toast.error("Please provide valid domains and email");
				return;
			}
			issuing.value = true;
			try {
				const input = {
					domains: domainsArray,
					email: email.value,
					provider: provider.value,
					challengeType: challengeType.value,
					autoRenew: autoRenew.value,
					renewalDaysBeforeExpiration: 30,
					httpToHttpsRedirect: httpToHttpsRedirect.value
				};
				await certificateService.issue(input);
				toast.success("SSL certificate issued successfully");
				emit("issued");
				emit("update:open", false);
				resetForm();
			} catch (e) {
				toast.error("Failed to issue certificate", { description: e instanceof Error ? e.message : "Unknown error" });
			} finally {
				issuing.value = false;
			}
		}
		function resetForm() {
			domains.value = "";
			email.value = "";
			provider.value = "letsencrypt";
			challengeType.value = "http-01";
			autoRenew.value = true;
			httpToHttpsRedirect.value = true;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-h-[85vh] max-w-2xl overflow-y-auto" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, { class: "flex items-center gap-2" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-5 w-5 text-primary" }, null, _parent, _scopeId));
														_push(` Request SSL Certificate `);
													} else return [createVNode(unref(ShieldCheck), { class: "h-5 w-5 text-primary" }), createTextVNode(" Request SSL Certificate ")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` Issue a new SSL certificate for your domains `);
													else return [createTextVNode(" Issue a new SSL certificate for your domains ")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
											default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-5 w-5 text-primary" }), createTextVNode(" Request SSL Certificate ")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode(" Issue a new SSL certificate for your domains ")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<form class="space-y-4"${_scopeId}>`);
								_push(ssrRenderComponent(Alert_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(AlertTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Let&#39;s Encrypt`);
													else return [createTextVNode("Let's Encrypt")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(AlertDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` Let&#39;s Encrypt certificates are free and automatically renewable every 90 days `);
													else return [createTextVNode(" Let's Encrypt certificates are free and automatically renewable every 90 days ")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(AlertTitle_default, null, {
											default: withCtx(() => [createTextVNode("Let's Encrypt")]),
											_: 1
										}), createVNode(AlertDescription_default, null, {
											default: withCtx(() => [createTextVNode(" Let's Encrypt certificates are free and automatically renewable every 90 days ")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Domains *`);
										else return [createTextVNode("Domains *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Textarea_default, {
									modelValue: domains.value,
									"onUpdate:modelValue": ($event) => domains.value = $event,
									placeholder: "example.com\nwww.example.com",
									rows: "3",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`<p class="mt-1 text-xs text-muted-foreground"${_scopeId}> Enter one domain per line </p></div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Email Address *`);
										else return [createTextVNode("Email Address *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: email.value,
									"onUpdate:modelValue": ($event) => email.value = $event,
									type: "email",
									placeholder: "admin@example.com",
									required: ""
								}, null, _parent, _scopeId));
								_push(`</div><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Provider`);
										else return [createTextVNode("Provider")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: provider.value,
									"onUpdate:modelValue": ($event) => provider.value = $event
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
													if (_push) _push(ssrRenderComponent(SelectItem_default, { value: "letsencrypt" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`Let&#39;s Encrypt`);
															else return [createTextVNode("Let's Encrypt")];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(SelectItem_default, { value: "letsencrypt" }, {
														default: withCtx(() => [createTextVNode("Let's Encrypt")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "letsencrypt" }, {
												default: withCtx(() => [createTextVNode("Let's Encrypt")]),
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
										if (_push) _push(`Challenge Type`);
										else return [createTextVNode("Challenge Type")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: challengeType.value,
									"onUpdate:modelValue": ($event) => challengeType.value = $event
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
														_push(ssrRenderComponent(SelectItem_default, { value: "http-01" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`HTTP-01`);
																else return [createTextVNode("HTTP-01")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "dns-01" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`DNS-01`);
																else return [createTextVNode("DNS-01")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(SelectItem_default, { value: "http-01" }, {
														default: withCtx(() => [createTextVNode("HTTP-01")]),
														_: 1
													}), createVNode(SelectItem_default, { value: "dns-01" }, {
														default: withCtx(() => [createTextVNode("DNS-01")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "http-01" }, {
												default: withCtx(() => [createTextVNode("HTTP-01")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "dns-01" }, {
												default: withCtx(() => [createTextVNode("DNS-01")]),
												_: 1
											})]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div><div class="space-y-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Checkbox_default, {
									modelValue: autoRenew.value,
									"onUpdate:modelValue": ($event) => autoRenew.value = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Enable automatic renewal`);
										else return [createTextVNode("Enable automatic renewal")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div class="flex items-center gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Checkbox_default, {
									modelValue: httpToHttpsRedirect.value,
									"onUpdate:modelValue": ($event) => httpToHttpsRedirect.value = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Redirect HTTP → HTTPS`);
										else return [createTextVNode("Redirect HTTP → HTTPS")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div><div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
								_push(ssrRenderComponent(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(` Cancel `);
										else return [createTextVNode(" Cancel ")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									type: "submit",
									disabled: issuing.value || !domains.value || !email.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (issuing.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
											else _push(ssrRenderComponent(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
											_push(` Issue Certificate `);
										} else return [issuing.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "mr-2 h-4 w-4 animate-spin"
										})) : (openBlock(), createBlock(unref(ShieldCheck), {
											key: 1,
											class: "mr-2 h-4 w-4"
										})), createTextVNode(" Issue Certificate ")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></form>`);
							} else return [createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-5 w-5 text-primary" }), createTextVNode(" Request SSL Certificate ")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode(" Issue a new SSL certificate for your domains ")]),
									_: 1
								})]),
								_: 1
							}), createVNode("form", {
								class: "space-y-4",
								onSubmit: withModifiers(issue, ["prevent"])
							}, [
								createVNode(Alert_default, null, {
									default: withCtx(() => [createVNode(AlertTitle_default, null, {
										default: withCtx(() => [createTextVNode("Let's Encrypt")]),
										_: 1
									}), createVNode(AlertDescription_default, null, {
										default: withCtx(() => [createTextVNode(" Let's Encrypt certificates are free and automatically renewable every 90 days ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", null, [
									createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Domains *")]),
										_: 1
									}),
									createVNode(Textarea_default, {
										modelValue: domains.value,
										"onUpdate:modelValue": ($event) => domains.value = $event,
										placeholder: "example.com\nwww.example.com",
										rows: "3",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, " Enter one domain per line ")
								]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Email Address *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: email.value,
									"onUpdate:modelValue": ($event) => email.value = $event,
									type: "email",
									placeholder: "admin@example.com",
									required: ""
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Provider")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: provider.value,
									"onUpdate:modelValue": ($event) => provider.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "letsencrypt" }, {
											default: withCtx(() => [createTextVNode("Let's Encrypt")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Challenge Type")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: challengeType.value,
									"onUpdate:modelValue": ($event) => challengeType.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "http-01" }, {
											default: withCtx(() => [createTextVNode("HTTP-01")]),
											_: 1
										}), createVNode(SelectItem_default, { value: "dns-01" }, {
											default: withCtx(() => [createTextVNode("DNS-01")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])]),
								createVNode("div", { class: "space-y-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Checkbox_default, {
									modelValue: autoRenew.value,
									"onUpdate:modelValue": ($event) => autoRenew.value = $event
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "text-sm" }, {
									default: withCtx(() => [createTextVNode("Enable automatic renewal")]),
									_: 1
								})]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Checkbox_default, {
									modelValue: httpToHttpsRedirect.value,
									"onUpdate:modelValue": ($event) => httpToHttpsRedirect.value = $event
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "text-sm" }, {
									default: withCtx(() => [createTextVNode("Redirect HTTP → HTTPS")]),
									_: 1
								})])]),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx(() => [createTextVNode(" Cancel ")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "submit",
									disabled: issuing.value || !domains.value || !email.value
								}, {
									default: withCtx(() => [issuing.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(ShieldCheck), {
										key: 1,
										class: "mr-2 h-4 w-4"
									})), createTextVNode(" Issue Certificate ")]),
									_: 1
								}, 8, ["disabled"])])
							], 32)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-h-[85vh] max-w-2xl overflow-y-auto" }, {
						default: withCtx(() => [createVNode(DialogHeader_default, null, {
							default: withCtx(() => [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-5 w-5 text-primary" }), createTextVNode(" Request SSL Certificate ")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode(" Issue a new SSL certificate for your domains ")]),
								_: 1
							})]),
							_: 1
						}), createVNode("form", {
							class: "space-y-4",
							onSubmit: withModifiers(issue, ["prevent"])
						}, [
							createVNode(Alert_default, null, {
								default: withCtx(() => [createVNode(AlertTitle_default, null, {
									default: withCtx(() => [createTextVNode("Let's Encrypt")]),
									_: 1
								}), createVNode(AlertDescription_default, null, {
									default: withCtx(() => [createTextVNode(" Let's Encrypt certificates are free and automatically renewable every 90 days ")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", null, [
								createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Domains *")]),
									_: 1
								}),
								createVNode(Textarea_default, {
									modelValue: domains.value,
									"onUpdate:modelValue": ($event) => domains.value = $event,
									placeholder: "example.com\nwww.example.com",
									rows: "3",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"]),
								createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, " Enter one domain per line ")
							]),
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Email Address *")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: email.value,
								"onUpdate:modelValue": ($event) => email.value = $event,
								type: "email",
								placeholder: "admin@example.com",
								required: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Provider")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: provider.value,
								"onUpdate:modelValue": ($event) => provider.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "letsencrypt" }, {
										default: withCtx(() => [createTextVNode("Let's Encrypt")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Challenge Type")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: challengeType.value,
								"onUpdate:modelValue": ($event) => challengeType.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "http-01" }, {
										default: withCtx(() => [createTextVNode("HTTP-01")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "dns-01" }, {
										default: withCtx(() => [createTextVNode("DNS-01")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])])]),
							createVNode("div", { class: "space-y-3" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Checkbox_default, {
								modelValue: autoRenew.value,
								"onUpdate:modelValue": ($event) => autoRenew.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "text-sm" }, {
								default: withCtx(() => [createTextVNode("Enable automatic renewal")]),
								_: 1
							})]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Checkbox_default, {
								modelValue: httpToHttpsRedirect.value,
								"onUpdate:modelValue": ($event) => httpToHttpsRedirect.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "text-sm" }, {
								default: withCtx(() => [createTextVNode("Redirect HTTP → HTTPS")]),
								_: 1
							})])]),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => emit("update:open", false)
							}, {
								default: withCtx(() => [createTextVNode(" Cancel ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "submit",
								disabled: issuing.value || !domains.value || !email.value
							}, {
								default: withCtx(() => [issuing.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "mr-2 h-4 w-4 animate-spin"
								})) : (openBlock(), createBlock(unref(ShieldCheck), {
									key: 1,
									class: "mr-2 h-4 w-4"
								})), createTextVNode(" Issue Certificate ")]),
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
//#region app/components/ssl/IssueCertificateDialog.vue
var _sfc_setup$4 = IssueCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup;
IssueCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ssl/IssueCertificateDialog.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var IssueCertificateDialog_default = Object.assign(IssueCertificateDialog_vue_vue_type_script_setup_true_lang_default, { __name: "SslIssueCertificateDialog" });
//#endregion
//#region app/components/ssl/CertificateDetails.vue?vue&type=script&setup=true&lang.ts
var CertificateDetails_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CertificateDetails",
	__ssrInlineRender: true,
	props: {
		open: {
			type: Boolean,
			default: false
		},
		certificate: {}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		function getDaysRemaining(cert) {
			const expires = new Date(cert.validUntil).getTime();
			return Math.ceil((expires - Date.now()) / 864e5);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Alert = resolveComponent("Alert");
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open && !!__props.certificate,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-2xl max-h-[85vh] overflow-y-auto" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (__props.certificate) _push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(__props.certificate.commonName)}`);
												else return [createTextVNode(toDisplayString(__props.certificate.commonName), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.commonName), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								if (__props.certificate) {
									_push(`<div class="space-y-4"${_scopeId}><div class="grid gap-3 rounded-md border bg-muted/50 p-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-sm text-muted-foreground"${_scopeId}>Status</span>`);
									_push(ssrRenderComponent(StatusBadge_default, { status: __props.certificate.status }, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div class="grid gap-3 md:grid-cols-2"${_scopeId}><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Provider</p>`);
									_push(ssrRenderComponent(Badge_default, {
										variant: "secondary",
										class: "mt-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(__props.certificate.provider === "letsencrypt" ? "Let's Encrypt" : __props.certificate.provider.toUpperCase())}`);
											else return [createTextVNode(toDisplayString(__props.certificate.provider === "letsencrypt" ? "Let's Encrypt" : __props.certificate.provider.toUpperCase()), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Email</p><code class="mt-1 block truncate font-mono text-sm"${_scopeId}>${ssrInterpolate(__props.certificate.email)}</code></div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Issued</p><p class="mt-1 text-sm"${_scopeId}>${ssrInterpolate(new Date(__props.certificate.validFrom).toLocaleDateString())}</p></div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Expires</p><p class="mt-1 text-sm"${_scopeId}>${ssrInterpolate(new Date(__props.certificate.validUntil).toLocaleDateString())}</p></div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Days Remaining</p><p class="mt-1 text-sm"${_scopeId}><span class="${ssrRenderClass({
										"text-success": getDaysRemaining(__props.certificate) > 30,
										"text-warning": getDaysRemaining(__props.certificate) <= 30 && getDaysRemaining(__props.certificate) > 7,
										"text-destructive": getDaysRemaining(__props.certificate) <= 7
									})}"${_scopeId}>${ssrInterpolate(getDaysRemaining(__props.certificate))} days </span></p></div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Auto Renewal</p>`);
									_push(ssrRenderComponent(Badge_default, {
										variant: __props.certificate.autoRenew ? "success" : "secondary",
										class: "mt-1"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(__props.certificate.autoRenew ? "Enabled" : "Disabled")}`);
											else return [createTextVNode(toDisplayString(__props.certificate.autoRenew ? "Enabled" : "Disabled"), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div></div><div${_scopeId}><p class="mb-2 text-sm font-medium"${_scopeId}>Domains</p><div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
									ssrRenderList(__props.certificate.domains, (domain) => {
										_push(ssrRenderComponent(Badge_default, {
											key: domain,
											variant: "secondary",
											class: "font-mono"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(domain)}`);
												else return [createTextVNode(toDisplayString(domain), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]--></div></div>`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div${_scopeId}><p class="mb-2 text-sm font-medium"${_scopeId}>Technical Details</p><div class="grid gap-2"${_scopeId}><div class="grid gap-1 rounded-md border p-2"${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Issuer</p><p class="text-sm"${_scopeId}>${ssrInterpolate(__props.certificate.issuer)}</p></div><div class="grid gap-1 rounded-md border p-2"${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Serial Number</p><code class="text-sm"${_scopeId}>${ssrInterpolate(__props.certificate.serialNumber)}</code></div><div class="grid gap-1 rounded-md border p-2"${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Signature Algorithm</p><p class="text-sm"${_scopeId}>${ssrInterpolate(__props.certificate.signatureAlgorithm)}</p></div><div class="grid gap-1 rounded-md border p-2"${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Key Type / Size</p><p class="text-sm"${_scopeId}>${ssrInterpolate(__props.certificate.keyType)} / ${ssrInterpolate(__props.certificate.keySize)} bits</p></div><div class="grid gap-1 rounded-md border p-2"${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Fingerprint</p><code class="text-xs break-all"${_scopeId}>${ssrInterpolate(__props.certificate.fingerprint)}</code></div></div></div>`);
									_push(ssrRenderComponent(Separator_default, null, null, _parent, _scopeId));
									_push(`<div${_scopeId}><p class="mb-2 text-sm font-medium"${_scopeId}>Certificate Preview (PEM)</p><div class="rounded-md border bg-muted p-4 font-mono text-xs"${_scopeId}> -----BEGIN CERTIFICATE-----<br${_scopeId}> MIIF...[TRUNCATED]<br${_scopeId}> -----END CERTIFICATE----- </div></div>`);
									_push(ssrRenderComponent(_component_Alert, { variant: "destructive" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Private key is not shown for security reasons. Do not share your private key. `);
											else return [createTextVNode(" Private key is not shown for security reasons. Do not share your private key. ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
							} else return [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.commonName), 1)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", {
								key: 1,
								class: "space-y-4"
							}, [
								createVNode("div", { class: "grid gap-3 rounded-md border bg-muted/50 p-4" }, [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-sm text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: __props.certificate.status }, null, 8, ["status"])]),
									createVNode(Separator_default),
									createVNode("div", { class: "grid gap-3 md:grid-cols-2" }, [
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Provider"), createVNode(Badge_default, {
											variant: "secondary",
											class: "mt-1"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.provider === "letsencrypt" ? "Let's Encrypt" : __props.certificate.provider.toUpperCase()), 1)]),
											_: 1
										})]),
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Email"), createVNode("code", { class: "mt-1 block truncate font-mono text-sm" }, toDisplayString(__props.certificate.email), 1)]),
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Issued"), createVNode("p", { class: "mt-1 text-sm" }, toDisplayString(new Date(__props.certificate.validFrom).toLocaleDateString()), 1)]),
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expires"), createVNode("p", { class: "mt-1 text-sm" }, toDisplayString(new Date(__props.certificate.validUntil).toLocaleDateString()), 1)]),
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Days Remaining"), createVNode("p", { class: "mt-1 text-sm" }, [createVNode("span", { class: {
											"text-success": getDaysRemaining(__props.certificate) > 30,
											"text-warning": getDaysRemaining(__props.certificate) <= 30 && getDaysRemaining(__props.certificate) > 7,
											"text-destructive": getDaysRemaining(__props.certificate) <= 7
										} }, toDisplayString(getDaysRemaining(__props.certificate)) + " days ", 3)])]),
										createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Auto Renewal"), createVNode(Badge_default, {
											variant: __props.certificate.autoRenew ? "success" : "secondary",
											class: "mt-1"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.autoRenew ? "Enabled" : "Disabled"), 1)]),
											_: 1
										}, 8, ["variant"])])
									])
								]),
								createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Domains"), createVNode("div", { class: "flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.certificate.domains, (domain) => {
									return openBlock(), createBlock(Badge_default, {
										key: domain,
										variant: "secondary",
										class: "font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(domain), 1)]),
										_: 2
									}, 1024);
								}), 128))])]),
								createVNode(Separator_default),
								createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Technical Details"), createVNode("div", { class: "grid gap-2" }, [
									createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Issuer"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.issuer), 1)]),
									createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Serial Number"), createVNode("code", { class: "text-sm" }, toDisplayString(__props.certificate.serialNumber), 1)]),
									createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Signature Algorithm"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.signatureAlgorithm), 1)]),
									createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Key Type / Size"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.keyType) + " / " + toDisplayString(__props.certificate.keySize) + " bits", 1)]),
									createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Fingerprint"), createVNode("code", { class: "text-xs break-all" }, toDisplayString(__props.certificate.fingerprint), 1)])
								])]),
								createVNode(Separator_default),
								createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Certificate Preview (PEM)"), createVNode("div", { class: "rounded-md border bg-muted p-4 font-mono text-xs" }, [
									createTextVNode(" -----BEGIN CERTIFICATE-----"),
									createVNode("br"),
									createTextVNode(" MIIF...[TRUNCATED]"),
									createVNode("br"),
									createTextVNode(" -----END CERTIFICATE----- ")
								])]),
								createVNode(_component_Alert, { variant: "destructive" }, {
									default: withCtx(() => [createTextVNode(" Private key is not shown for security reasons. Do not share your private key. ")]),
									_: 1
								})
							])) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-2xl max-h-[85vh] overflow-y-auto" }, {
						default: withCtx(() => [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.commonName), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", {
							key: 1,
							class: "space-y-4"
						}, [
							createVNode("div", { class: "grid gap-3 rounded-md border bg-muted/50 p-4" }, [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-sm text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: __props.certificate.status }, null, 8, ["status"])]),
								createVNode(Separator_default),
								createVNode("div", { class: "grid gap-3 md:grid-cols-2" }, [
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Provider"), createVNode(Badge_default, {
										variant: "secondary",
										class: "mt-1"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.provider === "letsencrypt" ? "Let's Encrypt" : __props.certificate.provider.toUpperCase()), 1)]),
										_: 1
									})]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Email"), createVNode("code", { class: "mt-1 block truncate font-mono text-sm" }, toDisplayString(__props.certificate.email), 1)]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Issued"), createVNode("p", { class: "mt-1 text-sm" }, toDisplayString(new Date(__props.certificate.validFrom).toLocaleDateString()), 1)]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expires"), createVNode("p", { class: "mt-1 text-sm" }, toDisplayString(new Date(__props.certificate.validUntil).toLocaleDateString()), 1)]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Days Remaining"), createVNode("p", { class: "mt-1 text-sm" }, [createVNode("span", { class: {
										"text-success": getDaysRemaining(__props.certificate) > 30,
										"text-warning": getDaysRemaining(__props.certificate) <= 30 && getDaysRemaining(__props.certificate) > 7,
										"text-destructive": getDaysRemaining(__props.certificate) <= 7
									} }, toDisplayString(getDaysRemaining(__props.certificate)) + " days ", 3)])]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Auto Renewal"), createVNode(Badge_default, {
										variant: __props.certificate.autoRenew ? "success" : "secondary",
										class: "mt-1"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(__props.certificate.autoRenew ? "Enabled" : "Disabled"), 1)]),
										_: 1
									}, 8, ["variant"])])
								])
							]),
							createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Domains"), createVNode("div", { class: "flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(__props.certificate.domains, (domain) => {
								return openBlock(), createBlock(Badge_default, {
									key: domain,
									variant: "secondary",
									class: "font-mono"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(domain), 1)]),
									_: 2
								}, 1024);
							}), 128))])]),
							createVNode(Separator_default),
							createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Technical Details"), createVNode("div", { class: "grid gap-2" }, [
								createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Issuer"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.issuer), 1)]),
								createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Serial Number"), createVNode("code", { class: "text-sm" }, toDisplayString(__props.certificate.serialNumber), 1)]),
								createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Signature Algorithm"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.signatureAlgorithm), 1)]),
								createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Key Type / Size"), createVNode("p", { class: "text-sm" }, toDisplayString(__props.certificate.keyType) + " / " + toDisplayString(__props.certificate.keySize) + " bits", 1)]),
								createVNode("div", { class: "grid gap-1 rounded-md border p-2" }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Fingerprint"), createVNode("code", { class: "text-xs break-all" }, toDisplayString(__props.certificate.fingerprint), 1)])
							])]),
							createVNode(Separator_default),
							createVNode("div", null, [createVNode("p", { class: "mb-2 text-sm font-medium" }, "Certificate Preview (PEM)"), createVNode("div", { class: "rounded-md border bg-muted p-4 font-mono text-xs" }, [
								createTextVNode(" -----BEGIN CERTIFICATE-----"),
								createVNode("br"),
								createTextVNode(" MIIF...[TRUNCATED]"),
								createVNode("br"),
								createTextVNode(" -----END CERTIFICATE----- ")
							])]),
							createVNode(_component_Alert, { variant: "destructive" }, {
								default: withCtx(() => [createTextVNode(" Private key is not shown for security reasons. Do not share your private key. ")]),
								_: 1
							})
						])) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ssl/CertificateDetails.vue
var _sfc_setup$3 = CertificateDetails_vue_vue_type_script_setup_true_lang_default.setup;
CertificateDetails_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ssl/CertificateDetails.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var CertificateDetails_default = Object.assign(CertificateDetails_vue_vue_type_script_setup_true_lang_default, { __name: "SslCertificateDetails" });
//#endregion
//#region app/components/ssl/RenewCertificateDialog.vue?vue&type=script&setup=true&lang.ts
var RenewCertificateDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RenewCertificateDialog",
	__ssrInlineRender: true,
	props: {
		open: {
			type: Boolean,
			default: false
		},
		certificate: {}
	},
	emits: ["update:open", "renewed"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open && !!__props.certificate,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (__props.certificate) _push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Rewnew Certificate`);
													else return [createTextVNode("Rewnew Certificate")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` Renew your SSL certificate for ${ssrInterpolate(__props.certificate.commonName)}`);
													else return [createTextVNode(" Renew your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Rewnew Certificate")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode(" Renew your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								if (__props.certificate) {
									_push(`<div${_scopeId}>`);
									_push(ssrRenderComponent(Alert_default, { variant: "warning" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(AlertTitle_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`Warning`);
														else return [createTextVNode("Warning")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(`<p class="text-sm"${_scopeId}> Renewing will invalidate the current certificate and request a new one from the CA. </p>`);
											} else return [createVNode(AlertTitle_default, null, {
												default: withCtx(() => [createTextVNode("Warning")]),
												_: 1
											}), createVNode("p", { class: "text-sm" }, " Renewing will invalidate the current certificate and request a new one from the CA. ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Separator_default, { class: "my-4" }, null, _parent, _scopeId));
									_push(`<div${_scopeId}><p class="mb-1 text-sm text-muted-foreground"${_scopeId}>Current expiration</p>`);
									_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(new Date(__props.certificate.validUntil).toLocaleDateString())}`);
											else return [createTextVNode(toDisplayString(new Date(__props.certificate.validUntil).toLocaleDateString()), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="flex items-center justify-center my-3"${_scopeId}><span class="rounded-full bg-primary p-1 text-white"${_scopeId}>→</span></div><div${_scopeId}><p class="mb-1 text-sm text-muted-foreground"${_scopeId}>New expiration (estimated)</p>`);
									_push(ssrRenderComponent(Badge_default, { variant: "success" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(new Date(Date.now() + 7776e6).toLocaleDateString())}`);
											else return [createTextVNode(toDisplayString(new Date(Date.now() + 7776e6).toLocaleDateString()), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<p class="mt-1 text-xs text-muted-foreground"${_scopeId}> ~90 days from Let&#39;s Encrypt </p></div><div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										type: "button",
										variant: "outline",
										onClick: ($event) => emit("update:open", false)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Cancel `);
											else return [createTextVNode(" Cancel ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										type: "button",
										onClick: ($event) => _ctx.$emit("renewed")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Renew Now `);
											else return [createTextVNode(" Renew Now ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else _push(`<!---->`);
							} else return [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("Rewnew Certificate")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode(" Renew your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", { key: 1 }, [
								createVNode(Alert_default, { variant: "warning" }, {
									default: withCtx(() => [createVNode(AlertTitle_default, null, {
										default: withCtx(() => [createTextVNode("Warning")]),
										_: 1
									}), createVNode("p", { class: "text-sm" }, " Renewing will invalidate the current certificate and request a new one from the CA. ")]),
									_: 1
								}),
								createVNode(Separator_default, { class: "my-4" }),
								createVNode("div", null, [createVNode("p", { class: "mb-1 text-sm text-muted-foreground" }, "Current expiration"), createVNode(Badge_default, { variant: "secondary" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(new Date(__props.certificate.validUntil).toLocaleDateString()), 1)]),
									_: 1
								})]),
								createVNode("div", { class: "flex items-center justify-center my-3" }, [createVNode("span", { class: "rounded-full bg-primary p-1 text-white" }, "→")]),
								createVNode("div", null, [
									createVNode("p", { class: "mb-1 text-sm text-muted-foreground" }, "New expiration (estimated)"),
									createVNode(Badge_default, { variant: "success" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(new Date(Date.now() + 7776e6).toLocaleDateString()), 1)]),
										_: 1
									}),
									createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, " ~90 days from Let's Encrypt ")
								]),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx(() => [createTextVNode(" Cancel ")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "button",
									onClick: ($event) => _ctx.$emit("renewed")
								}, {
									default: withCtx(() => [createTextVNode(" Renew Now ")]),
									_: 1
								}, 8, ["onClick"])])
							])) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode("Rewnew Certificate")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode(" Renew your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", { key: 1 }, [
							createVNode(Alert_default, { variant: "warning" }, {
								default: withCtx(() => [createVNode(AlertTitle_default, null, {
									default: withCtx(() => [createTextVNode("Warning")]),
									_: 1
								}), createVNode("p", { class: "text-sm" }, " Renewing will invalidate the current certificate and request a new one from the CA. ")]),
								_: 1
							}),
							createVNode(Separator_default, { class: "my-4" }),
							createVNode("div", null, [createVNode("p", { class: "mb-1 text-sm text-muted-foreground" }, "Current expiration"), createVNode(Badge_default, { variant: "secondary" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(new Date(__props.certificate.validUntil).toLocaleDateString()), 1)]),
								_: 1
							})]),
							createVNode("div", { class: "flex items-center justify-center my-3" }, [createVNode("span", { class: "rounded-full bg-primary p-1 text-white" }, "→")]),
							createVNode("div", null, [
								createVNode("p", { class: "mb-1 text-sm text-muted-foreground" }, "New expiration (estimated)"),
								createVNode(Badge_default, { variant: "success" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(new Date(Date.now() + 7776e6).toLocaleDateString()), 1)]),
									_: 1
								}),
								createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, " ~90 days from Let's Encrypt ")
							]),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => emit("update:open", false)
							}, {
								default: withCtx(() => [createTextVNode(" Cancel ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "button",
								onClick: ($event) => _ctx.$emit("renewed")
							}, {
								default: withCtx(() => [createTextVNode(" Renew Now ")]),
								_: 1
							}, 8, ["onClick"])])
						])) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ssl/RenewCertificateDialog.vue
var _sfc_setup$2 = RenewCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup;
RenewCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ssl/RenewCertificateDialog.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var RenewCertificateDialog_default = Object.assign(RenewCertificateDialog_vue_vue_type_script_setup_true_lang_default, { __name: "SslRenewCertificateDialog" });
//#endregion
//#region app/components/ssl/RevokeCertificateDialog.vue?vue&type=script&setup=true&lang.ts
var RevokeCertificateDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RevokeCertificateDialog",
	__ssrInlineRender: true,
	props: {
		open: {
			type: Boolean,
			default: false
		},
		certificate: {}
	},
	emits: ["update:open", "revoked"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const reason = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Separator = resolveComponent("Separator");
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open && !!__props.certificate,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (__props.certificate) _push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Revoke Certificate`);
													else return [createTextVNode("Revoke Certificate")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` This will revoke your SSL certificate for ${ssrInterpolate(__props.certificate.commonName)}`);
													else return [createTextVNode(" This will revoke your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Revoke Certificate")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode(" This will revoke your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else _push(`<!---->`);
								if (__props.certificate) {
									_push(`<div${_scopeId}>`);
									_push(ssrRenderComponent(Alert_default, { variant: "destructive" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(AlertTitle_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`Danger Zone`);
														else return [createTextVNode("Danger Zone")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(AlertDescription_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS. `);
														else return [createTextVNode(" Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS. ")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(AlertTitle_default, null, {
												default: withCtx(() => [createTextVNode("Danger Zone")]),
												_: 1
											}), createVNode(AlertDescription_default, null, {
												default: withCtx(() => [createTextVNode(" Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS. ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<div class="my-4 space-y-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Revocation Reason *`);
											else return [createTextVNode("Revocation Reason *")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Textarea_default, {
										modelValue: unref(reason),
										"onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
										placeholder: "Enter a reason for revocation...",
										rows: "3"
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(_component_Separator, { class: "my-4" }, null, _parent, _scopeId));
									_push(`<p class="mb-3 text-sm font-medium"${_scopeId}>Confirmation:</p><div class="rounded-md border bg-destructive/10 p-3"${_scopeId}><p class="text-sm font-medium"${_scopeId}>${ssrInterpolate(__props.certificate.commonName)}</p><p class="text-xs text-muted-foreground"${_scopeId}> Serial: ${ssrInterpolate(__props.certificate.serialNumber)}</p></div><div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										type: "button",
										variant: "outline",
										onClick: ($event) => emit("update:open", false)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Cancel `);
											else return [createTextVNode(" Cancel ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										type: "button",
										variant: "destructive",
										onClick: ($event) => _ctx.$emit("revoked")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Revoke Certificate `);
											else return [createTextVNode(" Revoke Certificate ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else _push(`<!---->`);
							} else return [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("Revoke Certificate")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode(" This will revoke your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
									_: 1
								})]),
								_: 1
							})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", { key: 1 }, [
								createVNode(Alert_default, { variant: "destructive" }, {
									default: withCtx(() => [createVNode(AlertTitle_default, null, {
										default: withCtx(() => [createTextVNode("Danger Zone")]),
										_: 1
									}), createVNode(AlertDescription_default, null, {
										default: withCtx(() => [createTextVNode(" Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS. ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "my-4 space-y-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Revocation Reason *")]),
									_: 1
								}), createVNode(Textarea_default, {
									modelValue: unref(reason),
									"onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
									placeholder: "Enter a reason for revocation...",
									rows: "3"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode(_component_Separator, { class: "my-4" }),
								createVNode("p", { class: "mb-3 text-sm font-medium" }, "Confirmation:"),
								createVNode("div", { class: "rounded-md border bg-destructive/10 p-3" }, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(__props.certificate.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, " Serial: " + toDisplayString(__props.certificate.serialNumber), 1)]),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => emit("update:open", false)
								}, {
									default: withCtx(() => [createTextVNode(" Cancel ")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "button",
									variant: "destructive",
									onClick: ($event) => _ctx.$emit("revoked")
								}, {
									default: withCtx(() => [createTextVNode(" Revoke Certificate ")]),
									_: 1
								}, 8, ["onClick"])])
							])) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [__props.certificate ? (openBlock(), createBlock(DialogHeader_default, { key: 0 }, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode("Revoke Certificate")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode(" This will revoke your SSL certificate for " + toDisplayString(__props.certificate.commonName), 1)]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true), __props.certificate ? (openBlock(), createBlock("div", { key: 1 }, [
							createVNode(Alert_default, { variant: "destructive" }, {
								default: withCtx(() => [createVNode(AlertTitle_default, null, {
									default: withCtx(() => [createTextVNode("Danger Zone")]),
									_: 1
								}), createVNode(AlertDescription_default, null, {
									default: withCtx(() => [createTextVNode(" Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS. ")]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "my-4 space-y-2" }, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Revocation Reason *")]),
								_: 1
							}), createVNode(Textarea_default, {
								modelValue: unref(reason),
								"onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
								placeholder: "Enter a reason for revocation...",
								rows: "3"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(_component_Separator, { class: "my-4" }),
							createVNode("p", { class: "mb-3 text-sm font-medium" }, "Confirmation:"),
							createVNode("div", { class: "rounded-md border bg-destructive/10 p-3" }, [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(__props.certificate.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, " Serial: " + toDisplayString(__props.certificate.serialNumber), 1)]),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => emit("update:open", false)
							}, {
								default: withCtx(() => [createTextVNode(" Cancel ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "button",
								variant: "destructive",
								onClick: ($event) => _ctx.$emit("revoked")
							}, {
								default: withCtx(() => [createTextVNode(" Revoke Certificate ")]),
								_: 1
							}, 8, ["onClick"])])
						])) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ssl/RevokeCertificateDialog.vue
var _sfc_setup$1 = RevokeCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup;
RevokeCertificateDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ssl/RevokeCertificateDialog.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var RevokeCertificateDialog_default = Object.assign(RevokeCertificateDialog_vue_vue_type_script_setup_true_lang_default, { __name: "SslRevokeCertificateDialog" });
//#endregion
//#region app/composables/useSSL.ts
function useSSL() {
	const certificates = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const stats = computed(() => ({
		total: certificates.value.length,
		active: certificates.value.filter((c) => c.status === "active").length,
		expiring: certificates.value.filter((c) => c.status === "expiring").length,
		expired: certificates.value.filter((c) => c.status === "expired").length,
		autoRenewalEnabled: certificates.value.filter((c) => c.autoRenew).length
	}));
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			certificates.value = await certificateService.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load certificates";
		} finally {
			loading.value = false;
		}
	}
	async function issue(input) {
		try {
			await certificateService.issue(input);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to issue certificate";
			return false;
		}
	}
	async function renew(id) {
		try {
			await certificateService.renew(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to renew certificate";
			return false;
		}
	}
	async function revoke(id) {
		try {
			await certificateService.revoke(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to revoke certificate";
			return false;
		}
	}
	return {
		certificates,
		stats,
		loading,
		error,
		reload: load,
		issue,
		renew,
		revoke
	};
}
//#endregion
//#region app/pages/ssl.vue?vue&type=script&setup=true&lang.ts
var ssl_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ssl",
	__ssrInlineRender: true,
	setup(__props) {
		const { certificates, stats, loading, error, reload, renew, revoke } = useSSL();
		const showIssueDialog = ref(false);
		const showDetails = ref(null);
		const showRenewDialog = ref(null);
		const showRevokeDialog = ref(null);
		function getDaysRemaining(cert) {
			const expires = new Date(cert.validUntil).getTime();
			return Math.ceil((expires - Date.now()) / 864e5);
		}
		function getStatusVariant(cert) {
			const days = getDaysRemaining(cert);
			if (cert.status === "expired") return "destructive";
			if (days <= 7) return "destructive";
			if (days <= 30) return "warning";
			return "success";
		}
		async function handleRenew(cert) {
			await renew(cert.id);
			showRenewDialog.value = null;
		}
		async function handleRevoke(cert) {
			await revoke(cert.id);
			showRevokeDialog.value = null;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "SSL Certificates",
				description: "Manage SSL/TLS certificates for your websites"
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
									_push(ssrRenderComponent(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": unref(loading) }] }, null, _parent, _scopeId));
									_push(` Refresh `);
								} else return [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": unref(loading) }] }, null, 8, ["class"]), createTextVNode(" Refresh ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, { onClick: ($event) => showIssueDialog.value = true }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Issue Certificate `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Issue Certificate ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": unref(loading) }] }, null, 8, ["class"]), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"]), createVNode(Button_default, { onClick: ($event) => showIssueDialog.value = true }, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Issue Certificate ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Total Certificates</p>`);
								_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats).total)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total Certificates"), createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(stats).total), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total Certificates"), createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(stats).total), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Active</p>`);
								_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-2 text-2xl font-semibold text-success"${_scopeId}>${ssrInterpolate(unref(stats).active)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active"), createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold text-success" }, toDisplayString(unref(stats).active), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active"), createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold text-success" }, toDisplayString(unref(stats).active), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Expiring Soon</p>`);
								_push(ssrRenderComponent(unref(AlertTriangle), { class: "h-4 w-4 text-warning" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-2 text-2xl font-semibold text-warning"${_scopeId}>${ssrInterpolate(unref(stats).expiring)}</p>`);
								if (unref(stats).expiring > 0) _push(`<p class="mt-1 text-xs text-warning"${_scopeId}>${ssrInterpolate(unref(stats).expiring)} certificate(s) will expire within 30 days </p>`);
								else _push(`<!---->`);
							} else return [
								createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expiring Soon"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-warning" })]),
								createVNode("p", { class: "mt-2 text-2xl font-semibold text-warning" }, toDisplayString(unref(stats).expiring), 1),
								unref(stats).expiring > 0 ? (openBlock(), createBlock("p", {
									key: 0,
									class: "mt-1 text-xs text-warning"
								}, toDisplayString(unref(stats).expiring) + " certificate(s) will expire within 30 days ", 1)) : createCommentVNode("", true)
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expiring Soon"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-warning" })]),
							createVNode("p", { class: "mt-2 text-2xl font-semibold text-warning" }, toDisplayString(unref(stats).expiring), 1),
							unref(stats).expiring > 0 ? (openBlock(), createBlock("p", {
								key: 0,
								class: "mt-1 text-xs text-warning"
							}, toDisplayString(unref(stats).expiring) + " certificate(s) will expire within 30 days ", 1)) : createCommentVNode("", true)
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Expired</p>`);
								_push(ssrRenderComponent(unref(AlertTriangle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-2 text-2xl font-semibold text-destructive"${_scopeId}>${ssrInterpolate(unref(stats).expired)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expired"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold text-destructive" }, toDisplayString(unref(stats).expired), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expired"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold text-destructive" }, toDisplayString(unref(stats).expired), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Auto Renewal</p>`);
								_push(ssrRenderComponent(unref(RotateCw), { class: "h-4 w-4 text-info" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-2 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(stats).autoRenewalEnabled)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Auto Renewal"), createVNode(unref(RotateCw), { class: "h-4 w-4 text-info" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(stats).autoRenewalEnabled), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Auto Renewal"), createVNode(unref(RotateCw), { class: "h-4 w-4 text-info" })]), createVNode("p", { class: "mt-2 text-2xl font-semibold" }, toDisplayString(unref(stats).autoRenewalEnabled), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(reload)()
			}, null, _parent));
			else if (unref(loading)) {
				_push(`<div class="space-y-2"><!--[-->`);
				ssrRenderList(4, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-14 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else if (unref(certificates).length === 0) _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(EmptyState_default, {
						title: "No SSL certificates",
						description: "Issue your first SSL certificate to secure your websites."
					}, {
						action: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => showIssueDialog.value = true }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
										_push(` Issue Certificate `);
									} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Issue Certificate ")];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(Button_default, { onClick: ($event) => showIssueDialog.value = true }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Issue Certificate ")]),
								_: 1
							}, 8, ["onClick"])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(EmptyState_default, {
						title: "No SSL certificates",
						description: "Issue your first SSL certificate to secure your websites."
					}, {
						action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showIssueDialog.value = true }, {
							default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Issue Certificate ")]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(ssrRenderComponent(Card_default, null, {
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
																	if (_push) _push(`Domain`);
																	else return [createTextVNode("Domain")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Provider`);
																	else return [createTextVNode("Provider")];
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
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Issued`);
																	else return [createTextVNode("Issued")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Expiration`);
																	else return [createTextVNode("Expiration")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Days Left`);
																	else return [createTextVNode("Days Left")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Auto Renewal`);
																	else return [createTextVNode("Auto Renewal")];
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
																default: withCtx(() => [createTextVNode("Provider")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Issued")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Expiration")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Days Left")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Auto Renewal")]),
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
															default: withCtx(() => [createTextVNode("Provider")]),
															_: 1
														}),
														createVNode(TableHead_default, null, {
															default: withCtx(() => [createTextVNode("Status")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Issued")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Expiration")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Days Left")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Auto Renewal")]),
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
													ssrRenderList(unref(certificates), (cert) => {
														_push(`<tr class="hover:bg-muted/50 transition-colors"${_scopeId}>`);
														_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`<div${_scopeId}><p${_scopeId}>${ssrInterpolate(cert.commonName)}</p><p class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(cert.domains.join(", "))}</p></div>`);
																else return [createVNode("div", null, [createVNode("p", null, toDisplayString(cert.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(cert.domains.join(", ")), 1)])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, {
																	variant: "secondary",
																	class: "text-xs"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase())}`);
																		else return [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, {
																	variant: "secondary",
																	class: "text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)]),
																	_: 2
																}, 1024)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, { variant: getStatusVariant(cert) }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(cert.status === "active" ? "Active" : cert.status.toUpperCase())}`);
																		else return [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, { variant: getStatusVariant(cert) }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)]),
																	_: 2
																}, 1032, ["variant"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(new Date(cert.validFrom).toLocaleDateString())}`);
																else return [createTextVNode(toDisplayString(new Date(cert.validFrom).toLocaleDateString()), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(new Date(cert.validUntil).toLocaleDateString())}`);
																else return [createTextVNode(toDisplayString(new Date(cert.validUntil).toLocaleDateString()), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`<span class="${ssrRenderClass({
																	"text-success": getDaysRemaining(cert) > 30,
																	"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
																	"text-destructive": getDaysRemaining(cert) <= 7
																})}"${_scopeId}>${ssrInterpolate(getDaysRemaining(cert))} days </span>`);
																else return [createVNode("span", { class: {
																	"text-success": getDaysRemaining(cert) > 30,
																	"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
																	"text-destructive": getDaysRemaining(cert) <= 7
																} }, toDisplayString(getDaysRemaining(cert)) + " days ", 3)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, {
																	variant: cert.autoRenew ? "success" : "secondary",
																	class: "text-xs"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(cert.autoRenew ? "Enabled" : "Disabled")}`);
																		else return [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, {
																	variant: cert.autoRenew ? "success" : "secondary",
																	class: "text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)]),
																	_: 2
																}, 1032, ["variant"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(DropdownMenu_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(ssrRenderComponent(DropdownMenuTrigger_default, { "as-child": "" }, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) _push(ssrRenderComponent(Button_default, {
																						variant: "ghost",
																						size: "icon-sm"
																					}, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(ssrRenderComponent(unref(MoreHorizontal), { class: "h-4 w-4" }, null, _parent, _scopeId));
																							else return [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })];
																						}),
																						_: 2
																					}, _parent, _scopeId));
																					else return [createVNode(Button_default, {
																						variant: "ghost",
																						size: "icon-sm"
																					}, {
																						default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
																						_: 1
																					})];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																			_push(ssrRenderComponent(DropdownMenuContent_default, {
																				align: "end",
																				class: "w-48"
																			}, {
																				default: withCtx((_, _push, _parent, _scopeId) => {
																					if (_push) {
																						_push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Eye), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` View Details `);
																								} else return [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(RotateCw), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Renew Certificate `);
																								} else return [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuItem_default, {
																							class: "text-destructive focus:text-destructive",
																							onClick: ($event) => showRevokeDialog.value = cert
																						}, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Ban), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Revoke Certificate `);
																								} else return [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																					} else return [
																						createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																							default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																							_: 1
																						}, 8, ["onClick"]),
																						createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																							default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																							_: 1
																						}, 8, ["onClick"]),
																						createVNode(DropdownMenuSeparator_default),
																						createVNode(DropdownMenuItem_default, {
																							class: "text-destructive focus:text-destructive",
																							onClick: ($event) => showRevokeDialog.value = cert
																						}, {
																							default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																							_: 1
																						}, 8, ["onClick"])
																					];
																				}),
																				_: 2
																			}, _parent, _scopeId));
																		} else return [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
																			default: withCtx(() => [createVNode(Button_default, {
																				variant: "ghost",
																				size: "icon-sm"
																			}, {
																				default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
																				_: 1
																			})]),
																			_: 1
																		}), createVNode(DropdownMenuContent_default, {
																			align: "end",
																			class: "w-48"
																		}, {
																			default: withCtx(() => [
																				createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																					default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																					_: 1
																				}, 8, ["onClick"]),
																				createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																					default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																					_: 1
																				}, 8, ["onClick"]),
																				createVNode(DropdownMenuSeparator_default),
																				createVNode(DropdownMenuItem_default, {
																					class: "text-destructive focus:text-destructive",
																					onClick: ($event) => showRevokeDialog.value = cert
																				}, {
																					default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																					_: 1
																				}, 8, ["onClick"])
																			]),
																			_: 2
																		}, 1024)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(DropdownMenu_default, null, {
																	default: withCtx(() => [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
																		default: withCtx(() => [createVNode(Button_default, {
																			variant: "ghost",
																			size: "icon-sm"
																		}, {
																			default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
																			_: 1
																		})]),
																		_: 1
																	}), createVNode(DropdownMenuContent_default, {
																		align: "end",
																		class: "w-48"
																	}, {
																		default: withCtx(() => [
																			createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																				default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																				_: 1
																			}, 8, ["onClick"]),
																			createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																				default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																				_: 1
																			}, 8, ["onClick"]),
																			createVNode(DropdownMenuSeparator_default),
																			createVNode(DropdownMenuItem_default, {
																				class: "text-destructive focus:text-destructive",
																				onClick: ($event) => showRevokeDialog.value = cert
																			}, {
																				default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																				_: 1
																			}, 8, ["onClick"])
																		]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1024)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(`</tr>`);
													});
													_push(`<!--]-->`);
												} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(certificates), (cert) => {
													return openBlock(), createBlock("tr", {
														key: cert.id,
														class: "hover:bg-muted/50 transition-colors"
													}, [
														createVNode(TableCell_default, { class: "font-medium" }, {
															default: withCtx(() => [createVNode("div", null, [createVNode("p", null, toDisplayString(cert.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(cert.domains.join(", ")), 1)])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, {
																variant: "secondary",
																class: "text-xs"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(Badge_default, { variant: getStatusVariant(cert) }, {
																default: withCtx(() => [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validFrom).toLocaleDateString()), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validUntil).toLocaleDateString()), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode("span", { class: {
																"text-success": getDaysRemaining(cert) > 30,
																"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
																"text-destructive": getDaysRemaining(cert) <= 7
															} }, toDisplayString(getDaysRemaining(cert)) + " days ", 3)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, {
																variant: cert.autoRenew ? "success" : "secondary",
																class: "text-xs"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "text-right" }, {
															default: withCtx(() => [createVNode(DropdownMenu_default, null, {
																default: withCtx(() => [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
																	default: withCtx(() => [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm"
																	}, {
																		default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
																		_: 1
																	})]),
																	_: 1
																}), createVNode(DropdownMenuContent_default, {
																	align: "end",
																	class: "w-48"
																}, {
																	default: withCtx(() => [
																		createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																			default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																			_: 1
																		}, 8, ["onClick"]),
																		createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																			default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																			_: 1
																		}, 8, ["onClick"]),
																		createVNode(DropdownMenuSeparator_default),
																		createVNode(DropdownMenuItem_default, {
																			class: "text-destructive focus:text-destructive",
																			onClick: ($event) => showRevokeDialog.value = cert
																		}, {
																			default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																			_: 1
																		}, 8, ["onClick"])
																	]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024)]),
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
													default: withCtx(() => [createTextVNode("Provider")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Issued")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Expiration")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Days Left")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Auto Renewal")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(certificates), (cert) => {
											return openBlock(), createBlock("tr", {
												key: cert.id,
												class: "hover:bg-muted/50 transition-colors"
											}, [
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createVNode("div", null, [createVNode("p", null, toDisplayString(cert.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(cert.domains.join(", ")), 1)])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "secondary",
														class: "text-xs"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: getStatusVariant(cert) }, {
														default: withCtx(() => [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validFrom).toLocaleDateString()), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validUntil).toLocaleDateString()), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createVNode("span", { class: {
														"text-success": getDaysRemaining(cert) > 30,
														"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
														"text-destructive": getDaysRemaining(cert) <= 7
													} }, toDisplayString(getDaysRemaining(cert)) + " days ", 3)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: cert.autoRenew ? "success" : "secondary",
														class: "text-xs"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode(DropdownMenu_default, null, {
														default: withCtx(() => [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
															default: withCtx(() => [createVNode(Button_default, {
																variant: "ghost",
																size: "icon-sm"
															}, {
																default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
																_: 1
															})]),
															_: 1
														}), createVNode(DropdownMenuContent_default, {
															align: "end",
															class: "w-48"
														}, {
															default: withCtx(() => [
																createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																	default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																	_: 1
																}, 8, ["onClick"]),
																createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																	default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																	_: 1
																}, 8, ["onClick"]),
																createVNode(DropdownMenuSeparator_default),
																createVNode(DropdownMenuItem_default, {
																	class: "text-destructive focus:text-destructive",
																	onClick: ($event) => showRevokeDialog.value = cert
																}, {
																	default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																	_: 1
																}, 8, ["onClick"])
															]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024)]),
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
												default: withCtx(() => [createTextVNode("Domain")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Provider")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Issued")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Expiration")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Days Left")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Auto Renewal")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(certificates), (cert) => {
										return openBlock(), createBlock("tr", {
											key: cert.id,
											class: "hover:bg-muted/50 transition-colors"
										}, [
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createVNode("div", null, [createVNode("p", null, toDisplayString(cert.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(cert.domains.join(", ")), 1)])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "secondary",
													class: "text-xs"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: getStatusVariant(cert) }, {
													default: withCtx(() => [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validFrom).toLocaleDateString()), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validUntil).toLocaleDateString()), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createVNode("span", { class: {
													"text-success": getDaysRemaining(cert) > 30,
													"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
													"text-destructive": getDaysRemaining(cert) <= 7
												} }, toDisplayString(getDaysRemaining(cert)) + " days ", 3)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: cert.autoRenew ? "success" : "secondary",
													class: "text-xs"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode(DropdownMenu_default, null, {
													default: withCtx(() => [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm"
														}, {
															default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
															_: 1
														})]),
														_: 1
													}), createVNode(DropdownMenuContent_default, {
														align: "end",
														class: "w-48"
													}, {
														default: withCtx(() => [
															createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
																default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
																_: 1
															}, 8, ["onClick"]),
															createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
																default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
																_: 1
															}, 8, ["onClick"]),
															createVNode(DropdownMenuSeparator_default),
															createVNode(DropdownMenuItem_default, {
																class: "text-destructive focus:text-destructive",
																onClick: ($event) => showRevokeDialog.value = cert
															}, {
																default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
																_: 1
															}, 8, ["onClick"])
														]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024)]),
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
											default: withCtx(() => [createTextVNode("Domain")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Provider")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Status")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("Issued")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("Expiration")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Days Left")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Auto Renewal")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(certificates), (cert) => {
									return openBlock(), createBlock("tr", {
										key: cert.id,
										class: "hover:bg-muted/50 transition-colors"
									}, [
										createVNode(TableCell_default, { class: "font-medium" }, {
											default: withCtx(() => [createVNode("div", null, [createVNode("p", null, toDisplayString(cert.commonName), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(cert.domains.join(", ")), 1)])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: "secondary",
												class: "text-xs"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(cert.provider === "letsencrypt" ? "Let's Encrypt" : cert.provider.toUpperCase()), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(Badge_default, { variant: getStatusVariant(cert) }, {
												default: withCtx(() => [createTextVNode(toDisplayString(cert.status === "active" ? "Active" : cert.status.toUpperCase()), 1)]),
												_: 2
											}, 1032, ["variant"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validFrom).toLocaleDateString()), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell text-sm" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(new Date(cert.validUntil).toLocaleDateString()), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createVNode("span", { class: {
												"text-success": getDaysRemaining(cert) > 30,
												"text-warning": getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
												"text-destructive": getDaysRemaining(cert) <= 7
											} }, toDisplayString(getDaysRemaining(cert)) + " days ", 3)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: cert.autoRenew ? "success" : "secondary",
												class: "text-xs"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(cert.autoRenew ? "Enabled" : "Disabled"), 1)]),
												_: 2
											}, 1032, ["variant"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "text-right" }, {
											default: withCtx(() => [createVNode(DropdownMenu_default, null, {
												default: withCtx(() => [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
													default: withCtx(() => [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm"
													}, {
														default: withCtx(() => [createVNode(unref(MoreHorizontal), { class: "h-4 w-4" })]),
														_: 1
													})]),
													_: 1
												}), createVNode(DropdownMenuContent_default, {
													align: "end",
													class: "w-48"
												}, {
													default: withCtx(() => [
														createVNode(DropdownMenuItem_default, { onClick: ($event) => showDetails.value = cert }, {
															default: withCtx(() => [createVNode(unref(Eye), { class: "mr-2 h-4 w-4" }), createTextVNode(" View Details ")]),
															_: 1
														}, 8, ["onClick"]),
														createVNode(DropdownMenuItem_default, { onClick: ($event) => showRenewDialog.value = cert }, {
															default: withCtx(() => [createVNode(unref(RotateCw), { class: "mr-2 h-4 w-4" }), createTextVNode(" Renew Certificate ")]),
															_: 1
														}, 8, ["onClick"]),
														createVNode(DropdownMenuSeparator_default),
														createVNode(DropdownMenuItem_default, {
															class: "text-destructive focus:text-destructive",
															onClick: ($event) => showRevokeDialog.value = cert
														}, {
															default: withCtx(() => [createVNode(unref(Ban), { class: "mr-2 h-4 w-4" }), createTextVNode(" Revoke Certificate ")]),
															_: 1
														}, 8, ["onClick"])
													]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)]),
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
			_push(ssrRenderComponent(IssueCertificateDialog_default, {
				open: showIssueDialog.value,
				"onUpdate:open": ($event) => showIssueDialog.value = $event,
				onIssued: ($event) => unref(reload)()
			}, null, _parent));
			_push(ssrRenderComponent(CertificateDetails_default, {
				open: !!showDetails.value,
				certificate: showDetails.value,
				"onUpdate:open": ($event) => showDetails.value = null
			}, null, _parent));
			if (showRenewDialog.value) _push(ssrRenderComponent(RenewCertificateDialog_default, {
				open: !!showRenewDialog.value,
				certificate: showRenewDialog.value,
				"onUpdate:open": ($event) => showRenewDialog.value = null,
				onRenewed: ($event) => handleRenew(showRenewDialog.value)
			}, null, _parent));
			else _push(`<!---->`);
			if (showRevokeDialog.value) _push(ssrRenderComponent(RevokeCertificateDialog_default, {
				open: !!showRevokeDialog.value,
				certificate: showRevokeDialog.value,
				"onUpdate:open": ($event) => showRevokeDialog.value = null,
				onRevoked: ($event) => handleRevoke(showRevokeDialog.value)
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/ssl.vue
var _sfc_setup = ssl_vue_vue_type_script_setup_true_lang_default.setup;
ssl_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ssl.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ssl_default = ssl_vue_vue_type_script_setup_true_lang_default;

export { ssl_default as default };
//# sourceMappingURL=ssl-nPtbPjP7.mjs.map
