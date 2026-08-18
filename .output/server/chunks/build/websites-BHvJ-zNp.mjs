import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { D as DropdownMenu_default, a as DropdownMenuTrigger_default, b as DropdownMenuContent_default, c as DropdownMenuItem_default, d as DropdownMenuSeparator_default } from './DropdownMenuSeparator-Cc-xiNPx.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes } from './format-CIbp2GHy.mjs';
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
import { u as useWebsites } from './useWebsites-D1HvI7Up.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { A as AlertDescription_default } from './AlertDescription-BV8A13V_.mjs';
import { T as Textarea_default } from './Textarea-Buvd_o8D.mjs';
import { C as Checkbox_default, A as AlertTitle_default } from './AlertTitle-D0x2iUS3.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, isRef, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, mergeProps, computed, withModifiers, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Plus, Search, Globe, ExternalLink, Database, MoreHorizontal, Settings, FolderOpen, ShieldCheck, Square, Play, Trash2, FileCog, Lock, Gauge, ChevronDown, Loader2, Package, CheckCircle2, GitBranch, XCircle, GitCommit, Layers } from '@lucide/vue';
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
import './helpers-DOEFHo2z.mjs';

//#region app/components/websites/CreateSiteForm.vue?vue&type=script&setup=true&lang.ts
var CreateSiteForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CreateSiteForm",
	__ssrInlineRender: true,
	emits: ["created"],
	setup(__props, { emit: __emit }) {
		const domains = ref("");
		const description = ref("");
		const rootPath = ref("");
		const webServer = ref("nginx");
		const phpVersion = ref("8.3");
		const category = ref("default");
		const createFTP = ref(false);
		const ftpUsername = ref("");
		const ftpPassword = ref("");
		const createDatabase = ref(true);
		const dbEngine = ref("mysql");
		const dbName = ref("");
		const dbUser = ref("");
		const dbPassword = ref("");
		ref("localhost");
		ref(3306);
		const createAutoUser = ref(true);
		const enableSSL = ref(true);
		const sslEmail = ref("");
		const sslAutoRenew = ref(true);
		const sslRedirect = ref(true);
		const sslH2 = ref(true);
		const sslHSTS = ref(false);
		const sslOCSP = ref(true);
		const advancedOpen = ref(false);
		const indexFile = ref("index.php index.html index.htm");
		const directoryListing = ref(false);
		const accessLog = ref(true);
		const errorLog = ref(true);
		const logRetentionDays = ref(30);
		const gzipEnabled = ref(true);
		const brotliEnabled = ref(false);
		const websocketEnabled = ref(false);
		const http2Enabled = ref(true);
		const http3Enabled = ref(false);
		const resourceLimitsEnabled = ref(false);
		const cpuLimit = ref(50);
		const memoryLimit = ref(256);
		const bandwidthLimit = ref(10);
		const storageLimit = ref(5);
		const submitting = ref(false);
		const domainLines = computed(() => domains.value.split("\n").map((d) => d.trim()).filter((d) => d.length > 0));
		const validationErrors = computed(() => {
			const errors = [];
			if (domainLines.value.length === 0) errors.push("At least one domain is required");
			for (const domain of domainLines.value) if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)+(:\d+)?$/.test(domain)) errors.push(`Invalid domain format: ${domain}`);
			if (!rootPath.value.trim()) errors.push("Website path is required");
			if (createDatabase.value && !dbName.value.trim()) errors.push("Database name is required");
			if (enableSSL.value && !sslEmail.value.includes("@")) errors.push("Valid email is required for SSL certificate");
			return errors;
		});
		function generateRootPath() {
			const primaryDomain = domainLines.value[0] || "example.com";
			rootPath.value = `/www/wwwroot/${primaryDomain.replace(/[^a-z0-9]/gi, "-")}`;
		}
		function generateDbName() {
			const primaryDomain = domainLines.value[0] || "example";
			dbName.value = primaryDomain.replace(/\./g, "_").replace(/[^a-zA-Z0-9_]/g, "");
		}
		function generateDbUser() {
			const primaryDomain = domainLines.value[0] || "example";
			dbUser.value = `${primaryDomain.split(".")[0]}_usr`;
		}
		function generatePassword(length = 16) {
			const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
			let password = "";
			for (let i = 0; i < length; i++) password += chars.charAt(Math.floor(Math.random() * 70));
			return password;
		}
		function generateFtpPassword() {
			ftpPassword.value = generatePassword();
		}
		function generateDbPassword() {
			dbPassword.value = generatePassword();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div>`);
			_push(ssrRenderComponent(Label_default, { class: "mb-2 flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Globe), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Domain Names <span class="text-red-500"${_scopeId}>*</span>`);
					} else return [
						createVNode(unref(Globe), { class: "h-4 w-4" }),
						createTextVNode(" Domain Names "),
						createVNode("span", { class: "text-red-500" }, "*")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Textarea_default, {
				modelValue: domains.value,
				"onUpdate:modelValue": ($event) => domains.value = $event,
				placeholder: "example.com\nwww.example.com\napi.example.com",
				rows: "4",
				class: "font-mono"
			}, null, _parent));
			_push(`<p class="mt-1 text-xs text-muted-foreground"> Enter one domain per line. Supports subdomains and wildcards (*.example.com) </p></div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Description`);
					else return [createTextVNode("Description")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Textarea_default, {
				modelValue: description.value,
				"onUpdate:modelValue": ($event) => description.value = $event,
				placeholder: "Optional description for this website...",
				rows: "2"
			}, null, _parent));
			_push(`</div><div>`);
			_push(ssrRenderComponent(Label_default, { class: "mb-2 flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(FileCog), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Website Path <span class="text-red-500"${_scopeId}>*</span>`);
					} else return [
						createVNode(unref(FileCog), { class: "h-4 w-4" }),
						createTextVNode(" Website Path "),
						createVNode("span", { class: "text-red-500" }, "*")
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="flex gap-2">`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: rootPath.value,
				"onUpdate:modelValue": ($event) => rootPath.value = $event,
				placeholder: "/www/wwwroot/example.com",
				class: "font-mono"
			}, null, _parent));
			_push(ssrRenderComponent(Button_default, {
				type: "button",
				variant: "outline",
				size: "sm",
				onClick: generateRootPath
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Auto Generate `);
					else return [createTextVNode(" Auto Generate ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-2"><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Web Server`);
					else return [createTextVNode("Web Server")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: webServer.value,
				"onUpdate:modelValue": ($event) => webServer.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "nginx" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Nginx`);
											else return [createTextVNode("Nginx")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "apache" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Apache`);
											else return [createTextVNode("Apache")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "openlitespeed" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`OpenLiteSpeed`);
											else return [createTextVNode("OpenLiteSpeed")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(SelectItem_default, { value: "nginx" }, {
										default: withCtx(() => [createTextVNode("Nginx")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "apache" }, {
										default: withCtx(() => [createTextVNode("Apache")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "openlitespeed" }, {
										default: withCtx(() => [createTextVNode("OpenLiteSpeed")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [
							createVNode(SelectItem_default, { value: "nginx" }, {
								default: withCtx(() => [createTextVNode("Nginx")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "apache" }, {
								default: withCtx(() => [createTextVNode("Apache")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "openlitespeed" }, {
								default: withCtx(() => [createTextVNode("OpenLiteSpeed")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`PHP Version`);
					else return [createTextVNode("PHP Version")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: phpVersion.value,
				"onUpdate:modelValue": ($event) => phpVersion.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "8.5" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.5`);
											else return [createTextVNode("PHP 8.5")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.4`);
											else return [createTextVNode("PHP 8.4")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.3" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.3`);
											else return [createTextVNode("PHP 8.3")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.2`);
											else return [createTextVNode("PHP 8.2")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.1" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.1`);
											else return [createTextVNode("PHP 8.1")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.0" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.0`);
											else return [createTextVNode("PHP 8.0")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "7.4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 7.4`);
											else return [createTextVNode("PHP 7.4")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "none" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`No PHP`);
											else return [createTextVNode("No PHP")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(SelectItem_default, { value: "8.5" }, {
										default: withCtx(() => [createTextVNode("PHP 8.5")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.4" }, {
										default: withCtx(() => [createTextVNode("PHP 8.4")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.3" }, {
										default: withCtx(() => [createTextVNode("PHP 8.3")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.2" }, {
										default: withCtx(() => [createTextVNode("PHP 8.2")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.1" }, {
										default: withCtx(() => [createTextVNode("PHP 8.1")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.0" }, {
										default: withCtx(() => [createTextVNode("PHP 8.0")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "7.4" }, {
										default: withCtx(() => [createTextVNode("PHP 7.4")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "none" }, {
										default: withCtx(() => [createTextVNode("No PHP")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [
							createVNode(SelectItem_default, { value: "8.5" }, {
								default: withCtx(() => [createTextVNode("PHP 8.5")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.4" }, {
								default: withCtx(() => [createTextVNode("PHP 8.4")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.3" }, {
								default: withCtx(() => [createTextVNode("PHP 8.3")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.2" }, {
								default: withCtx(() => [createTextVNode("PHP 8.2")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.1" }, {
								default: withCtx(() => [createTextVNode("PHP 8.1")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.0" }, {
								default: withCtx(() => [createTextVNode("PHP 8.0")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "7.4" }, {
								default: withCtx(() => [createTextVNode("PHP 7.4")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "none" }, {
								default: withCtx(() => [createTextVNode("No PHP")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Site Category`);
					else return [createTextVNode("Site Category")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: category.value,
				"onUpdate:modelValue": ($event) => category.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "default" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Default`);
											else return [createTextVNode("Default")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "wordpress" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`WordPress`);
											else return [createTextVNode("WordPress")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "laravel" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Laravel`);
											else return [createTextVNode("Laravel")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "nodejs" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Node.js`);
											else return [createTextVNode("Node.js")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "nuxt" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Nuxt`);
											else return [createTextVNode("Nuxt")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "nextjs" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Next.js`);
											else return [createTextVNode("Next.js")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "static" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Static`);
											else return [createTextVNode("Static")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "api" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`API`);
											else return [createTextVNode("API")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "other" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Other`);
											else return [createTextVNode("Other")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(SelectItem_default, { value: "default" }, {
										default: withCtx(() => [createTextVNode("Default")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "wordpress" }, {
										default: withCtx(() => [createTextVNode("WordPress")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "laravel" }, {
										default: withCtx(() => [createTextVNode("Laravel")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "nodejs" }, {
										default: withCtx(() => [createTextVNode("Node.js")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "nuxt" }, {
										default: withCtx(() => [createTextVNode("Nuxt")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "nextjs" }, {
										default: withCtx(() => [createTextVNode("Next.js")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "static" }, {
										default: withCtx(() => [createTextVNode("Static")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "api" }, {
										default: withCtx(() => [createTextVNode("API")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "other" }, {
										default: withCtx(() => [createTextVNode("Other")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [
							createVNode(SelectItem_default, { value: "default" }, {
								default: withCtx(() => [createTextVNode("Default")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "wordpress" }, {
								default: withCtx(() => [createTextVNode("WordPress")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "laravel" }, {
								default: withCtx(() => [createTextVNode("Laravel")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "nodejs" }, {
								default: withCtx(() => [createTextVNode("Node.js")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "nuxt" }, {
								default: withCtx(() => [createTextVNode("Nuxt")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "nextjs" }, {
								default: withCtx(() => [createTextVNode("Next.js")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "static" }, {
								default: withCtx(() => [createTextVNode("Static")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "api" }, {
								default: withCtx(() => [createTextVNode("API")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "other" }, {
								default: withCtx(() => [createTextVNode("Other")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div><div class="mb-3 flex items-center justify-between">`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Lock), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` FTP Account `);
					} else return [createVNode(unref(Lock), { class: "h-4 w-4" }), createTextVNode(" FTP Account ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Switch_default, {
				modelValue: createFTP.value,
				"onUpdate:modelValue": ($event) => createFTP.value = $event
			}, null, _parent));
			_push(`</div>`);
			if (createFTP.value) {
				_push(`<div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Username`);
						else return [createTextVNode("Username")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: ftpUsername.value,
					"onUpdate:modelValue": ($event) => ftpUsername.value = $event,
					placeholder: "ftp_username"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Password`);
						else return [createTextVNode("Password")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="flex gap-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: ftpPassword.value,
					"onUpdate:modelValue": ($event) => ftpPassword.value = $event,
					type: "password",
					placeholder: "••••••••"
				}, null, _parent));
				_push(ssrRenderComponent(Button_default, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: generateFtpPassword
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Generate `);
						else return [createTextVNode(" Generate ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div><div><div class="mb-3 flex items-center justify-between">`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Database), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Database `);
					} else return [createVNode(unref(Database), { class: "h-4 w-4" }), createTextVNode(" Database ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Switch_default, {
				modelValue: createDatabase.value,
				"onUpdate:modelValue": ($event) => createDatabase.value = $event
			}, null, _parent));
			_push(`</div>`);
			if (createDatabase.value) {
				_push(`<div class="space-y-4"><div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Database Engine`);
						else return [createTextVNode("Database Engine")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Select_default, {
					modelValue: dbEngine.value,
					"onUpdate:modelValue": ($event) => dbEngine.value = $event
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
										_push(ssrRenderComponent(SelectItem_default, { value: "mysql" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`MySQL`);
												else return [createTextVNode("MySQL")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "mariadb" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`MariaDB`);
												else return [createTextVNode("MariaDB")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "postgresql" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`PostgreSQL`);
												else return [createTextVNode("PostgreSQL")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(SelectItem_default, { value: "mysql" }, {
											default: withCtx(() => [createTextVNode("MySQL")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "mariadb" }, {
											default: withCtx(() => [createTextVNode("MariaDB")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "postgresql" }, {
											default: withCtx(() => [createTextVNode("PostgreSQL")]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(SelectTrigger_default, null, {
							default: withCtx(() => [createVNode(SelectValue_default)]),
							_: 1
						}), createVNode(SelectContent_default, null, {
							default: withCtx(() => [
								createVNode(SelectItem_default, { value: "mysql" }, {
									default: withCtx(() => [createTextVNode("MySQL")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "mariadb" }, {
									default: withCtx(() => [createTextVNode("MariaDB")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "postgresql" }, {
									default: withCtx(() => [createTextVNode("PostgreSQL")]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Database Name`);
						else return [createTextVNode("Database Name")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="flex gap-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: dbName.value,
					"onUpdate:modelValue": ($event) => dbName.value = $event,
					placeholder: "example_db",
					class: "font-mono"
				}, null, _parent));
				_push(ssrRenderComponent(Button_default, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: generateDbName
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Auto `);
						else return [createTextVNode(" Auto ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div><div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Database Username`);
						else return [createTextVNode("Database Username")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="flex gap-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: dbUser.value,
					"onUpdate:modelValue": ($event) => dbUser.value = $event,
					placeholder: "db_user",
					class: "font-mono"
				}, null, _parent));
				_push(ssrRenderComponent(Button_default, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: generateDbUser
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Auto `);
						else return [createTextVNode(" Auto ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Password`);
						else return [createTextVNode("Password")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="flex gap-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: dbPassword.value,
					"onUpdate:modelValue": ($event) => dbPassword.value = $event,
					type: "password",
					placeholder: "••••••••"
				}, null, _parent));
				_push(ssrRenderComponent(Button_default, {
					type: "button",
					variant: "outline",
					size: "sm",
					onClick: generateDbPassword
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Generate `);
						else return [createTextVNode(" Generate ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: createAutoUser.value,
					"onUpdate:modelValue": ($event) => createAutoUser.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Create database user automatically`);
						else return [createTextVNode("Create database user automatically")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div><div class="mb-3 flex items-center justify-between">`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Lock), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` SSL Certificate `);
					} else return [createVNode(unref(Lock), { class: "h-4 w-4" }), createTextVNode(" SSL Certificate ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Switch_default, {
				modelValue: enableSSL.value,
				"onUpdate:modelValue": ($event) => enableSSL.value = $event
			}, null, _parent));
			_push(`</div>`);
			if (enableSSL.value) {
				_push(`<div class="space-y-4">`);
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
									if (_push) _push(` Free SSL certificate that automatically renews every 90 days `);
									else return [createTextVNode(" Free SSL certificate that automatically renews every 90 days ")];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(AlertTitle_default, null, {
							default: withCtx(() => [createTextVNode("Let's Encrypt")]),
							_: 1
						}), createVNode(AlertDescription_default, null, {
							default: withCtx(() => [createTextVNode(" Free SSL certificate that automatically renews every 90 days ")]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Email for Certificate`);
						else return [createTextVNode("Email for Certificate")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: sslEmail.value,
					"onUpdate:modelValue": ($event) => sslEmail.value = $event,
					placeholder: "admin@example.com"
				}, null, _parent));
				_push(`</div><div class="space-y-2"><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: sslAutoRenew.value,
					"onUpdate:modelValue": ($event) => sslAutoRenew.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable automatic renewal`);
						else return [createTextVNode("Enable automatic renewal")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: sslRedirect.value,
					"onUpdate:modelValue": ($event) => sslRedirect.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Redirect HTTP → HTTPS`);
						else return [createTextVNode("Redirect HTTP → HTTPS")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: sslH2.value,
					"onUpdate:modelValue": ($event) => sslH2.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable HTTP/2`);
						else return [createTextVNode("Enable HTTP/2")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: sslHSTS.value,
					"onUpdate:modelValue": ($event) => sslHSTS.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable HSTS`);
						else return [createTextVNode("Enable HSTS")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: sslOCSP.value,
					"onUpdate:modelValue": ($event) => sslOCSP.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable OCSP Stapling`);
						else return [createTextVNode("Enable OCSP Stapling")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div><div class="rounded-md border"><button type="button" class="flex w-full items-center justify-between p-3 hover:bg-accent"><span class="flex items-center gap-2 font-medium">`);
			_push(ssrRenderComponent(unref(Gauge), { class: "h-4 w-4" }, null, _parent));
			_push(` Advanced Settings </span>`);
			_push(ssrRenderComponent(unref(ChevronDown), { class: ["h-4 w-4 transition-transform", { "rotate-180": advancedOpen.value }] }, null, _parent));
			_push(`</button>`);
			if (advancedOpen.value) {
				_push(`<div class="space-y-4 border-t p-4"><div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Default Index Files`);
						else return [createTextVNode("Default Index Files")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: indexFile.value,
					"onUpdate:modelValue": ($event) => indexFile.value = $event,
					placeholder: "index.php index.html",
					class: "font-mono text-sm"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Log Retention (days)`);
						else return [createTextVNode("Log Retention (days)")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: logRetentionDays.value,
					"onUpdate:modelValue": ($event) => logRetentionDays.value = $event,
					modelModifiers: { number: true },
					type: "number",
					min: "1"
				}, null, _parent));
				_push(`</div></div><div class="grid gap-4 md:grid-cols-2"><div class="space-y-2"><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: directoryListing.value,
					"onUpdate:modelValue": ($event) => directoryListing.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable Directory Listing`);
						else return [createTextVNode("Enable Directory Listing")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: accessLog.value,
					"onUpdate:modelValue": ($event) => accessLog.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable Access Log`);
						else return [createTextVNode("Enable Access Log")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: errorLog.value,
					"onUpdate:modelValue": ($event) => errorLog.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable Error Log`);
						else return [createTextVNode("Enable Error Log")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div><div class="space-y-2"><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: gzipEnabled.value,
					"onUpdate:modelValue": ($event) => gzipEnabled.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable Gzip Compression`);
						else return [createTextVNode("Enable Gzip Compression")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: brotliEnabled.value,
					"onUpdate:modelValue": ($event) => brotliEnabled.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable Brotli Compression`);
						else return [createTextVNode("Enable Brotli Compression")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: websocketEnabled.value,
					"onUpdate:modelValue": ($event) => websocketEnabled.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable WebSocket Support`);
						else return [createTextVNode("Enable WebSocket Support")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: http2Enabled.value,
					"onUpdate:modelValue": ($event) => http2Enabled.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable HTTP/2`);
						else return [createTextVNode("Enable HTTP/2")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Checkbox_default, {
					modelValue: http3Enabled.value,
					"onUpdate:modelValue": ($event) => http3Enabled.value = $event
				}, null, _parent));
				_push(ssrRenderComponent(Label_default, { class: "text-sm" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Enable HTTP/3 (QUIC)`);
						else return [createTextVNode("Enable HTTP/3 (QUIC)")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div><div><div class="mb-3 flex items-center justify-between">`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Gauge), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Resource Limits (Optional) `);
					} else return [createVNode(unref(Gauge), { class: "h-4 w-4" }), createTextVNode(" Resource Limits (Optional) ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Switch_default, {
				modelValue: resourceLimitsEnabled.value,
				"onUpdate:modelValue": ($event) => resourceLimitsEnabled.value = $event
			}, null, _parent));
			_push(`</div>`);
			if (resourceLimitsEnabled.value) {
				_push(`<div class="grid gap-4 md:grid-cols-2"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`CPU Limit (%)`);
						else return [createTextVNode("CPU Limit (%)")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: cpuLimit.value,
					"onUpdate:modelValue": ($event) => cpuLimit.value = $event,
					modelModifiers: { number: true },
					type: "number",
					min: "1",
					max: "100"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Memory Limit (MB)`);
						else return [createTextVNode("Memory Limit (MB)")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: memoryLimit.value,
					"onUpdate:modelValue": ($event) => memoryLimit.value = $event,
					modelModifiers: { number: true },
					type: "number",
					min: "64",
					max: "8192"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Bandwidth Limit (GB/month)`);
						else return [createTextVNode("Bandwidth Limit (GB/month)")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: bandwidthLimit.value,
					"onUpdate:modelValue": ($event) => bandwidthLimit.value = $event,
					modelModifiers: { number: true },
					type: "number",
					min: "1"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Storage Limit (GB)`);
						else return [createTextVNode("Storage Limit (GB)")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: storageLimit.value,
					"onUpdate:modelValue": ($event) => storageLimit.value = $event,
					modelModifiers: { number: true },
					type: "number",
					min: "1"
				}, null, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (validationErrors.value.length > 0) _push(ssrRenderComponent(Alert_default, { variant: "destructive" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(AlertTitle_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Validation Errors`);
								else return [createTextVNode("Validation Errors")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(AlertDescription_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<ul class="list-disc pl-4"${_scopeId}><!--[-->`);
									ssrRenderList(validationErrors.value, (error) => {
										_push(`<li${_scopeId}>${ssrInterpolate(error)}</li>`);
									});
									_push(`<!--]--></ul>`);
								} else return [createVNode("ul", { class: "list-disc pl-4" }, [(openBlock(true), createBlock(Fragment, null, renderList(validationErrors.value, (error) => {
									return openBlock(), createBlock("li", { key: error }, toDisplayString(error), 1);
								}), 128))])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(AlertTitle_default, null, {
						default: withCtx(() => [createTextVNode("Validation Errors")]),
						_: 1
					}), createVNode(AlertDescription_default, null, {
						default: withCtx(() => [createVNode("ul", { class: "list-disc pl-4" }, [(openBlock(true), createBlock(Fragment, null, renderList(validationErrors.value, (error) => {
							return openBlock(), createBlock("li", { key: error }, toDisplayString(error), 1);
						}), 128))])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div class="flex justify-end gap-2 border-t pt-4">`);
			_push(ssrRenderComponent(Button_default, {
				type: "button",
				variant: "outline",
				onClick: ($event) => _ctx.$emit("close")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Cancel `);
					else return [createTextVNode(" Cancel ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Button_default, {
				type: "submit",
				disabled: submitting.value || validationErrors.value.length > 0
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (submitting.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(` Create Website `);
					} else return [submitting.value ? (openBlock(), createBlock(unref(Loader2), {
						key: 0,
						class: "mr-2 h-4 w-4 animate-spin"
					})) : createCommentVNode("", true), createTextVNode(" Create Website ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></form>`);
		};
	}
});
//#endregion
//#region app/components/websites/CreateSiteForm.vue
var _sfc_setup$5 = CreateSiteForm_vue_vue_type_script_setup_true_lang_default.setup;
CreateSiteForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/CreateSiteForm.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var CreateSiteForm_default = Object.assign(CreateSiteForm_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesCreateSiteForm" });
//#endregion
//#region app/types/website.ts
var ONE_CLICK_TEMPLATES = [
	{
		id: "wordpress",
		name: "WordPress",
		description: "CMS deployment with optimized PHP stack",
		icon: "M4",
		requirements: [
			"PHP 7.4+",
			"MySQL/MariaDB",
			"Web Server"
		],
		defaultConfig: {
			phpVersion: "8.1",
			ssl: true
		}
	},
	{
		id: "laravel",
		name: "Laravel",
		description: "Modern PHP framework with artisan support",
		icon: "Λ",
		requirements: [
			"PHP 8.0+",
			"Composer",
			"MySQL/PostgreSQL"
		],
		defaultConfig: {
			phpVersion: "8.2",
			ssl: true,
			composerInstall: true,
			generateAppKey: true
		}
	},
	{
		id: "nodejs",
		name: "Node.js App",
		description: "General purpose Node.js application",
		icon: "N",
		requirements: ["Node.js 16+", "npm/yarn/pnpm"],
		defaultConfig: {
			nodeVersion: "20",
			installCommand: "npm install",
			buildCommand: "",
			startCommand: "npm start"
		}
	},
	{
		id: "nuxt",
		name: "Nuxt.js",
		description: "Vue.js meta-framework for SSR applications",
		icon: "N",
		requirements: ["Node.js 18+", "npm/yarn/pnpm"],
		defaultConfig: {
			nodeVersion: "20",
			installCommand: "npm install",
			buildCommand: "npm run build",
			startCommand: "npm run start",
			ssr: true
		}
	},
	{
		id: "nextjs",
		name: "Next.js",
		description: "React framework with server-side rendering",
		icon: "N",
		requirements: ["Node.js 18+", "npm/yarn/pnpm"],
		defaultConfig: {
			nodeVersion: "20",
			installCommand: "npm install",
			buildCommand: "npm run build",
			startCommand: "npm start",
			output: "standalone"
		}
	},
	{
		id: "static",
		name: "Static HTML",
		description: "Simple static website hosting",
		icon: "H",
		requirements: ["Web Server"],
		defaultConfig: {}
	}
];
//#endregion
//#region app/services/deployments.ts
var state = { deployments: [] };
/**
* Deployment service.
* Flask mapping later: POST /api/deployments, GET /api/deployments/:id
*/
var deploymentService = {
	list() {
		return mockResult(() => clone(state.deployments));
	},
	get(id) {
		return mockResult(() => {
			const dep = state.deployments.find((d) => d.id === id);
			if (!dep) throw new Error("Deployment not found");
			return clone(dep);
		});
	},
	/** Deploy a one-click template (WordPress, Laravel, etc.) */
	deployOneClick(input) {
		return mockMutation(() => {
			const deployment = {
				id: `dep-${Date.now()}`,
				websiteId: input.websiteId || `site-${Date.now()}`,
				type: "create",
				status: "running",
				progress: 0,
				steps: [
					{
						id: `step-${Date.now()}-1`,
						title: `Provisioning ${input.type} environment...`,
						command: `deploy ${input.type}`,
						status: "running",
						output: ["Initializing deployment..."]
					},
					{
						id: `step-${Date.now()}-2`,
						title: "Downloading application files...",
						command: "git clone",
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-3`,
						title: "Configuring database...",
						command: "setup database",
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-4`,
						title: "Installing dependencies...",
						command: "install packages",
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-5`,
						title: "Finalizing configuration...",
						command: "finalize",
						status: "pending",
						output: []
					}
				],
				startedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.deployments.push(deployment);
			return clone(deployment);
		}, 1e3);
	},
	/** Deploy from Git repository */
	deployGit(config) {
		return mockMutation(() => {
			const deployment = {
				id: `dep-${Date.now()}`,
				websiteId: `site-${Date.now()}`,
				type: "deploy",
				status: "running",
				progress: 0,
				steps: [
					{
						id: `step-${Date.now()}-1`,
						title: "Cloning repository...",
						command: `git clone ${config.repository}`,
						status: "running",
						output: [`Cloning into '${config.deployPath}'...`]
					},
					{
						id: `step-${Date.now()}-2`,
						title: `Checking out branch: ${config.branch}...`,
						command: `git checkout ${config.branch}`,
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-3`,
						title: "Running install command...",
						command: config.installCommand,
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-4`,
						title: "Running build command...",
						command: config.buildCommand,
						status: "pending",
						output: []
					},
					{
						id: `step-${Date.now()}-5`,
						title: "Starting application...",
						command: config.startCommand,
						status: "pending",
						output: []
					}
				],
				startedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			state.deployments.push(deployment);
			return clone(deployment);
		}, 1200);
	},
	/** Simulate deployment progress (mock only) */
	simulateProgress(id) {
		return mockMutation(() => {
			const dep = state.deployments.find((d) => d.id === id);
			if (!dep) return;
			const currentStep = dep.steps.find((s) => s.status === "running");
			const nextStep = dep.steps.find((s) => s.status === "pending");
			if (currentStep) {
				currentStep.status = "done";
				currentStep.output.push("✓ Completed successfully");
			}
			if (nextStep) {
				nextStep.status = "running";
				nextStep.output.push("Running...");
			}
			dep.progress = Math.min(100, Math.round(dep.steps.filter((s) => s.status === "done").length / dep.steps.length * 100));
			if (dep.progress === 100) {
				dep.status = "completed";
				dep.completedAt = (/* @__PURE__ */ new Date()).toISOString();
			}
		}, 800);
	}
};
//#endregion
//#region app/components/websites/OneClickDeploy.vue?vue&type=script&setup=true&lang.ts
var OneClickDeploy_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "OneClickDeploy",
	__ssrInlineRender: true,
	emits: ["created"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const selectedTemplate = ref(null);
		const showDeployDialog = ref(false);
		const domain = ref("");
		const phpVersion = ref("8.3");
		const dbEngine = ref("mysql");
		const dbName = ref("");
		const dbUser = ref("");
		const dbPassword = ref("");
		const adminUsername = ref("admin");
		const adminPassword = ref("");
		const siteTitle = ref("");
		const sslEnabled = ref(true);
		const deploying = ref(false);
		function openDeploy(template) {
			selectedTemplate.value = template;
			showDeployDialog.value = true;
			resetForm();
		}
		function resetForm() {
			domain.value = "";
			phpVersion.value = "8.3";
			dbEngine.value = "mysql";
			dbName.value = "";
			dbUser.value = "";
			dbPassword.value = "";
			adminUsername.value = "admin";
			adminPassword.value = "";
			siteTitle.value = "";
			sslEnabled.value = true;
		}
		async function deploy() {
			if (!domain.value || !selectedTemplate.value) return;
			deploying.value = true;
			try {
				await deploymentService.deployOneClick({
					type: selectedTemplate.value.id,
					config: {
						domain: domain.value,
						phpVersion: phpVersion.value,
						database: {
							engine: dbEngine.value,
							name: dbName.value || domain.value.replace(/\./g, "_"),
							user: dbUser.value || domain.value.split(".")[0] + "_usr",
							password: dbPassword.value
						},
						adminUsername: adminUsername.value,
						adminPassword: adminPassword.value,
						siteTitle: siteTitle.value,
						ssl: sslEnabled.value
					}
				});
				toast.success("Deployment started", { description: `Deploying ${selectedTemplate.value.name} for ${domain.value}` });
				emit("created");
				showDeployDialog.value = false;
			} catch (e) {
				toast.error("Deployment failed", { description: e instanceof Error ? e.message : "Unknown error" });
			} finally {
				deploying.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			ssrRenderList(unref(ONE_CLICK_TEMPLATES), (template) => {
				_push(`<div class="flex flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary/50"><div class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">${ssrInterpolate(template.icon)}</div><h3 class="mb-1 text-base font-semibold">${ssrInterpolate(template.name)}</h3><p class="mb-3 flex-1 text-sm text-muted-foreground">${ssrInterpolate(template.description)}</p><div class="mb-4"><p class="mb-2 text-xs font-semibold uppercase text-muted-foreground">Requirements</p><div class="flex flex-wrap gap-1"><!--[-->`);
				ssrRenderList(template.requirements, (req) => {
					_push(ssrRenderComponent(Badge_default, {
						key: req,
						variant: "secondary",
						class: "text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(req)}`);
							else return [createTextVNode(toDisplayString(req), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div></div>`);
				_push(ssrRenderComponent(Button_default, {
					class: "w-full",
					onClick: ($event) => openDeploy(template)
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(Package), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
							_push(` Deploy `);
						} else return [createVNode(unref(Package), { class: "mr-2 h-4 w-4" }), createTextVNode(" Deploy ")];
					}),
					_: 2
				}, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--></div>`);
			_push(ssrRenderComponent(Dialog_default, {
				open: showDeployDialog.value,
				"onUpdate:open": ($event) => showDeployDialog.value = $event
			}, {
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
														_push(ssrRenderComponent(unref(Package), { class: "h-5 w-5 text-primary" }, null, _parent, _scopeId));
														_push(` Deploy ${ssrInterpolate(selectedTemplate.value?.name)}`);
													} else return [createVNode(unref(Package), { class: "h-5 w-5 text-primary" }), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` Configure your ${ssrInterpolate(selectedTemplate.value?.name)} deployment `);
													else return [createTextVNode(" Configure your " + toDisplayString(selectedTemplate.value?.name) + " deployment ", 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
											default: withCtx(() => [createVNode(unref(Package), { class: "h-5 w-5 text-primary" }), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode(" Configure your " + toDisplayString(selectedTemplate.value?.name) + " deployment ", 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<form class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Domain Name *`);
										else return [createTextVNode("Domain Name *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: domain.value,
									"onUpdate:modelValue": ($event) => domain.value = $event,
									placeholder: "example.com",
									required: ""
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel") {
									_push(`<div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP Version`);
											else return [createTextVNode("PHP Version")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										modelValue: phpVersion.value,
										"onUpdate:modelValue": ($event) => phpVersion.value = $event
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
															_push(ssrRenderComponent(SelectItem_default, { value: "8.3" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PHP 8.3`);
																	else return [createTextVNode("PHP 8.3")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "8.2" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PHP 8.2`);
																	else return [createTextVNode("PHP 8.2")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "8.1" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PHP 8.1`);
																	else return [createTextVNode("PHP 8.1")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(SelectItem_default, { value: "8.3" }, {
																default: withCtx(() => [createTextVNode("PHP 8.3")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "8.2" }, {
																default: withCtx(() => [createTextVNode("PHP 8.2")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "8.1" }, {
																default: withCtx(() => [createTextVNode("PHP 8.1")]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, null, {
												default: withCtx(() => [createVNode(SelectValue_default)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
													createVNode(SelectItem_default, { value: "8.3" }, {
														default: withCtx(() => [createTextVNode("PHP 8.3")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "8.2" }, {
														default: withCtx(() => [createTextVNode("PHP 8.2")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "8.1" }, {
														default: withCtx(() => [createTextVNode("PHP 8.1")]),
														_: 1
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
								if (selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel") {
									_push(`<!--[--><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Database Engine`);
											else return [createTextVNode("Database Engine")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										modelValue: dbEngine.value,
										"onUpdate:modelValue": ($event) => dbEngine.value = $event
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
															_push(ssrRenderComponent(SelectItem_default, { value: "mysql" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`MySQL`);
																	else return [createTextVNode("MySQL")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "mariadb" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`MariaDB`);
																	else return [createTextVNode("MariaDB")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(SelectItem_default, { value: "mysql" }, {
															default: withCtx(() => [createTextVNode("MySQL")]),
															_: 1
														}), createVNode(SelectItem_default, { value: "mariadb" }, {
															default: withCtx(() => [createTextVNode("MariaDB")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, null, {
												default: withCtx(() => [createVNode(SelectValue_default)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [createVNode(SelectItem_default, { value: "mysql" }, {
													default: withCtx(() => [createTextVNode("MySQL")]),
													_: 1
												}), createVNode(SelectItem_default, { value: "mariadb" }, {
													default: withCtx(() => [createTextVNode("MariaDB")]),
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
											if (_push) _push(`Database Name`);
											else return [createTextVNode("Database Name")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: dbName.value,
										"onUpdate:modelValue": ($event) => dbName.value = $event,
										placeholder: "Auto-generated if empty"
									}, null, _parent, _scopeId));
									_push(`</div></div><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Database User`);
											else return [createTextVNode("Database User")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: dbUser.value,
										"onUpdate:modelValue": ($event) => dbUser.value = $event,
										placeholder: "Auto-generated if empty"
									}, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Database Password`);
											else return [createTextVNode("Database Password")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: dbPassword.value,
										"onUpdate:modelValue": ($event) => dbPassword.value = $event,
										type: "password",
										placeholder: "••••••••"
									}, null, _parent, _scopeId));
									_push(`</div></div><!--]-->`);
								} else _push(`<!---->`);
								if (selectedTemplate.value?.id === "wordpress") {
									_push(`<!--[--><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Admin Username`);
											else return [createTextVNode("Admin Username")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: adminUsername.value,
										"onUpdate:modelValue": ($event) => adminUsername.value = $event
									}, null, _parent, _scopeId));
									_push(`</div><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Admin Password`);
											else return [createTextVNode("Admin Password")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: adminPassword.value,
										"onUpdate:modelValue": ($event) => adminPassword.value = $event,
										type: "password"
									}, null, _parent, _scopeId));
									_push(`</div></div><div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Site Title`);
											else return [createTextVNode("Site Title")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: siteTitle.value,
										"onUpdate:modelValue": ($event) => siteTitle.value = $event,
										placeholder: "My WordPress Site"
									}, null, _parent, _scopeId));
									_push(`</div><!--]-->`);
								} else _push(`<!---->`);
								_push(`<div class="flex items-center gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Switch_default, {
									modelValue: sslEnabled.value,
									"onUpdate:modelValue": ($event) => sslEnabled.value = $event
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CheckCircle2), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(` Enable SSL Certificate (Let&#39;s Encrypt) `);
										} else return [createVNode(unref(CheckCircle2), { class: "h-4 w-4" }), createTextVNode(" Enable SSL Certificate (Let's Encrypt) ")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div class="flex justify-end gap-2 border-t pt-4"${_scopeId}>`);
								_push(ssrRenderComponent(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => showDeployDialog.value = false
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(` Cancel `);
										else return [createTextVNode(" Cancel ")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									type: "submit",
									disabled: deploying.value || !domain.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (deploying.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
											else _push(ssrRenderComponent(unref(Package), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
											_push(` Deploy ${ssrInterpolate(selectedTemplate.value?.name)}`);
										} else return [deploying.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "mr-2 h-4 w-4 animate-spin"
										})) : (openBlock(), createBlock(unref(Package), {
											key: 1,
											class: "mr-2 h-4 w-4"
										})), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></form>`);
							} else return [createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(Package), { class: "h-5 w-5 text-primary" }), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode(" Configure your " + toDisplayString(selectedTemplate.value?.name) + " deployment ", 1)]),
									_: 1
								})]),
								_: 1
							}), createVNode("form", {
								class: "space-y-4",
								onSubmit: withModifiers(deploy, ["prevent"])
							}, [
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Domain Name *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: domain.value,
									"onUpdate:modelValue": ($event) => domain.value = $event,
									placeholder: "example.com",
									required: ""
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel" ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("PHP Version")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: phpVersion.value,
									"onUpdate:modelValue": ($event) => phpVersion.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "8.3" }, {
												default: withCtx(() => [createTextVNode("PHP 8.3")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "8.2" }, {
												default: withCtx(() => [createTextVNode("PHP 8.2")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "8.1" }, {
												default: withCtx(() => [createTextVNode("PHP 8.1")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true),
								selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel" ? (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Database Engine")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: dbEngine.value,
									"onUpdate:modelValue": ($event) => dbEngine.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [createVNode(SelectItem_default, { value: "mysql" }, {
											default: withCtx(() => [createTextVNode("MySQL")]),
											_: 1
										}), createVNode(SelectItem_default, { value: "mariadb" }, {
											default: withCtx(() => [createTextVNode("MariaDB")]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Database Name")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: dbName.value,
									"onUpdate:modelValue": ($event) => dbName.value = $event,
									placeholder: "Auto-generated if empty"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])]), createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Database User")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: dbUser.value,
									"onUpdate:modelValue": ($event) => dbUser.value = $event,
									placeholder: "Auto-generated if empty"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Database Password")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: dbPassword.value,
									"onUpdate:modelValue": ($event) => dbPassword.value = $event,
									type: "password",
									placeholder: "••••••••"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])])], 64)) : createCommentVNode("", true),
								selectedTemplate.value?.id === "wordpress" ? (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Admin Username")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: adminUsername.value,
									"onUpdate:modelValue": ($event) => adminUsername.value = $event
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Admin Password")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: adminPassword.value,
									"onUpdate:modelValue": ($event) => adminPassword.value = $event,
									type: "password"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Site Title")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: siteTitle.value,
									"onUpdate:modelValue": ($event) => siteTitle.value = $event,
									placeholder: "My WordPress Site"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])], 64)) : createCommentVNode("", true),
								createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
									modelValue: sslEnabled.value,
									"onUpdate:modelValue": ($event) => sslEnabled.value = $event
								}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(CheckCircle2), { class: "h-4 w-4" }), createTextVNode(" Enable SSL Certificate (Let's Encrypt) ")]),
									_: 1
								})]),
								createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
									type: "button",
									variant: "outline",
									onClick: ($event) => showDeployDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode(" Cancel ")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									type: "submit",
									disabled: deploying.value || !domain.value
								}, {
									default: withCtx(() => [deploying.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "mr-2 h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(Package), {
										key: 1,
										class: "mr-2 h-4 w-4"
									})), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)]),
									_: 1
								}, 8, ["disabled"])])
							], 32)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-h-[85vh] max-w-2xl overflow-y-auto" }, {
						default: withCtx(() => [createVNode(DialogHeader_default, null, {
							default: withCtx(() => [createVNode(DialogTitle_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(Package), { class: "h-5 w-5 text-primary" }), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode(" Configure your " + toDisplayString(selectedTemplate.value?.name) + " deployment ", 1)]),
								_: 1
							})]),
							_: 1
						}), createVNode("form", {
							class: "space-y-4",
							onSubmit: withModifiers(deploy, ["prevent"])
						}, [
							createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Domain Name *")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: domain.value,
								"onUpdate:modelValue": ($event) => domain.value = $event,
								placeholder: "example.com",
								required: ""
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel" ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("PHP Version")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: phpVersion.value,
								"onUpdate:modelValue": ($event) => phpVersion.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [
										createVNode(SelectItem_default, { value: "8.3" }, {
											default: withCtx(() => [createTextVNode("PHP 8.3")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "8.2" }, {
											default: withCtx(() => [createTextVNode("PHP 8.2")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "8.1" }, {
											default: withCtx(() => [createTextVNode("PHP 8.1")]),
											_: 1
										})
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true),
							selectedTemplate.value?.id === "wordpress" || selectedTemplate.value?.id === "laravel" ? (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Database Engine")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: dbEngine.value,
								"onUpdate:modelValue": ($event) => dbEngine.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "mysql" }, {
										default: withCtx(() => [createTextVNode("MySQL")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "mariadb" }, {
										default: withCtx(() => [createTextVNode("MariaDB")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Database Name")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: dbName.value,
								"onUpdate:modelValue": ($event) => dbName.value = $event,
								placeholder: "Auto-generated if empty"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])]), createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Database User")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: dbUser.value,
								"onUpdate:modelValue": ($event) => dbUser.value = $event,
								placeholder: "Auto-generated if empty"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Database Password")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: dbPassword.value,
								"onUpdate:modelValue": ($event) => dbPassword.value = $event,
								type: "password",
								placeholder: "••••••••"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])])], 64)) : createCommentVNode("", true),
							selectedTemplate.value?.id === "wordpress" ? (openBlock(), createBlock(Fragment, { key: 2 }, [createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Admin Username")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: adminUsername.value,
								"onUpdate:modelValue": ($event) => adminUsername.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Admin Password")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: adminPassword.value,
								"onUpdate:modelValue": ($event) => adminPassword.value = $event,
								type: "password"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])]), createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Site Title")]),
								_: 1
							}), createVNode(Input_default, {
								modelValue: siteTitle.value,
								"onUpdate:modelValue": ($event) => siteTitle.value = $event,
								placeholder: "My WordPress Site"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])], 64)) : createCommentVNode("", true),
							createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Switch_default, {
								modelValue: sslEnabled.value,
								"onUpdate:modelValue": ($event) => sslEnabled.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Label_default, { class: "flex items-center gap-2" }, {
								default: withCtx(() => [createVNode(unref(CheckCircle2), { class: "h-4 w-4" }), createTextVNode(" Enable SSL Certificate (Let's Encrypt) ")]),
								_: 1
							})]),
							createVNode("div", { class: "flex justify-end gap-2 border-t pt-4" }, [createVNode(Button_default, {
								type: "button",
								variant: "outline",
								onClick: ($event) => showDeployDialog.value = false
							}, {
								default: withCtx(() => [createTextVNode(" Cancel ")]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								type: "submit",
								disabled: deploying.value || !domain.value
							}, {
								default: withCtx(() => [deploying.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "mr-2 h-4 w-4 animate-spin"
								})) : (openBlock(), createBlock(unref(Package), {
									key: 1,
									class: "mr-2 h-4 w-4"
								})), createTextVNode(" Deploy " + toDisplayString(selectedTemplate.value?.name), 1)]),
								_: 1
							}, 8, ["disabled"])])
						], 32)]),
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
//#region app/components/websites/OneClickDeploy.vue
var _sfc_setup$4 = OneClickDeploy_vue_vue_type_script_setup_true_lang_default.setup;
OneClickDeploy_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/OneClickDeploy.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var OneClickDeploy_default = Object.assign(OneClickDeploy_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesOneClickDeploy" });
//#endregion
//#region app/components/websites/GitDeployForm.vue?vue&type=script&setup=true&lang.ts
var GitDeployForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "GitDeployForm",
	__ssrInlineRender: true,
	emits: ["created"],
	setup(__props, { emit: __emit }) {
		const repository = ref("");
		const branch = ref("main");
		const deployPath = ref("");
		const runtime = ref("node");
		const nodeVersion = ref("20");
		const phpVersion = ref("8.3");
		const installCommand = ref("npm install");
		const buildCommand = ref("npm run build");
		const startCommand = ref("npm start");
		const autoDeploy = ref(true);
		const deployOnPush = ref(false);
		const envVars = ref({});
		const envKey = ref("");
		const envValue = ref("");
		const deploying = ref(false);
		const webhookStatus = ref("disconnected");
		function addEnvVar() {
			if (!envKey.value.trim()) return;
			envVars.value[envKey.value] = envValue.value;
			envKey.value = "";
			envValue.value = "";
		}
		function removeEnvVar(key) {
			delete envVars.value[key];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div>`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(GitBranch), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Repository URL * `);
					} else return [createVNode(unref(GitBranch), { class: "h-4 w-4" }), createTextVNode(" Repository URL * ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Input_default, {
				modelValue: repository.value,
				"onUpdate:modelValue": ($event) => repository.value = $event,
				placeholder: "https://github.com/user/repo.git",
				required: ""
			}, null, _parent));
			_push(`</div><div class="grid gap-4 md:grid-cols-2"><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Branch`);
					else return [createTextVNode("Branch")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Input_default, {
				modelValue: branch.value,
				"onUpdate:modelValue": ($event) => branch.value = $event,
				placeholder: "main"
			}, null, _parent));
			_push(`</div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Deploy Path *`);
					else return [createTextVNode("Deploy Path *")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Input_default, {
				modelValue: deployPath.value,
				"onUpdate:modelValue": ($event) => deployPath.value = $event,
				placeholder: "/www/wwwroot/example.com",
				required: ""
			}, null, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-2"><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Runtime`);
					else return [createTextVNode("Runtime")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: runtime.value,
				"onUpdate:modelValue": ($event) => runtime.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "node" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Node.js`);
											else return [createTextVNode("Node.js")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "php" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP`);
											else return [createTextVNode("PHP")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(SelectItem_default, { value: "node" }, {
									default: withCtx(() => [createTextVNode("Node.js")]),
									_: 1
								}), createVNode(SelectItem_default, { value: "php" }, {
									default: withCtx(() => [createTextVNode("PHP")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [createVNode(SelectItem_default, { value: "node" }, {
							default: withCtx(() => [createTextVNode("Node.js")]),
							_: 1
						}), createVNode(SelectItem_default, { value: "php" }, {
							default: withCtx(() => [createTextVNode("PHP")]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (runtime.value === "node") {
				_push(`<div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Node.js Version`);
						else return [createTextVNode("Node.js Version")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Select_default, {
					modelValue: nodeVersion.value,
					"onUpdate:modelValue": ($event) => nodeVersion.value = $event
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
										_push(ssrRenderComponent(SelectItem_default, { value: "20" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Node.js 20`);
												else return [createTextVNode("Node.js 20")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "18" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Node.js 18`);
												else return [createTextVNode("Node.js 18")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "16" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Node.js 16`);
												else return [createTextVNode("Node.js 16")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(SelectItem_default, { value: "20" }, {
											default: withCtx(() => [createTextVNode("Node.js 20")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "18" }, {
											default: withCtx(() => [createTextVNode("Node.js 18")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "16" }, {
											default: withCtx(() => [createTextVNode("Node.js 16")]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(SelectTrigger_default, null, {
							default: withCtx(() => [createVNode(SelectValue_default)]),
							_: 1
						}), createVNode(SelectContent_default, null, {
							default: withCtx(() => [
								createVNode(SelectItem_default, { value: "20" }, {
									default: withCtx(() => [createTextVNode("Node.js 20")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "18" }, {
									default: withCtx(() => [createTextVNode("Node.js 18")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "16" }, {
									default: withCtx(() => [createTextVNode("Node.js 16")]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`PHP Version`);
						else return [createTextVNode("PHP Version")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Select_default, {
					modelValue: phpVersion.value,
					"onUpdate:modelValue": ($event) => phpVersion.value = $event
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
										_push(ssrRenderComponent(SelectItem_default, { value: "8.3" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`PHP 8.3`);
												else return [createTextVNode("PHP 8.3")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "8.2" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`PHP 8.2`);
												else return [createTextVNode("PHP 8.2")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "8.1" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`PHP 8.1`);
												else return [createTextVNode("PHP 8.1")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(SelectItem_default, { value: "8.3" }, {
											default: withCtx(() => [createTextVNode("PHP 8.3")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "8.2" }, {
											default: withCtx(() => [createTextVNode("PHP 8.2")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "8.1" }, {
											default: withCtx(() => [createTextVNode("PHP 8.1")]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(SelectTrigger_default, null, {
							default: withCtx(() => [createVNode(SelectValue_default)]),
							_: 1
						}), createVNode(SelectContent_default, null, {
							default: withCtx(() => [
								createVNode(SelectItem_default, { value: "8.3" }, {
									default: withCtx(() => [createTextVNode("PHP 8.3")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "8.2" }, {
									default: withCtx(() => [createTextVNode("PHP 8.2")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "8.1" }, {
									default: withCtx(() => [createTextVNode("PHP 8.1")]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
			if (runtime.value === "node") {
				_push(`<div class="space-y-4"><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Install Command`);
						else return [createTextVNode("Install Command")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: installCommand.value,
					"onUpdate:modelValue": ($event) => installCommand.value = $event,
					placeholder: "npm install",
					class: "font-mono"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Build Command`);
						else return [createTextVNode("Build Command")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: buildCommand.value,
					"onUpdate:modelValue": ($event) => buildCommand.value = $event,
					placeholder: "npm run build",
					class: "font-mono"
				}, null, _parent));
				_push(`</div><div>`);
				_push(ssrRenderComponent(Label_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Start Command`);
						else return [createTextVNode("Start Command")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Input_default, {
					modelValue: startCommand.value,
					"onUpdate:modelValue": ($event) => startCommand.value = $event,
					placeholder: "npm start",
					class: "font-mono"
				}, null, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Environment Variables`);
					else return [createTextVNode("Environment Variables")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="flex gap-2">`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: envKey.value,
				"onUpdate:modelValue": ($event) => envKey.value = $event,
				placeholder: "KEY",
				class: "font-mono"
			}, null, _parent));
			_push(ssrRenderComponent(Input_default, {
				modelValue: envValue.value,
				"onUpdate:modelValue": ($event) => envValue.value = $event,
				placeholder: "value",
				class: "font-mono"
			}, null, _parent));
			_push(ssrRenderComponent(Button_default, {
				type: "button",
				variant: "outline",
				size: "sm",
				onClick: addEnvVar
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Add`);
					else return [createTextVNode("Add")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (Object.keys(envVars.value).length > 0) {
				_push(`<div class="mt-3 space-y-2"><!--[-->`);
				ssrRenderList(envVars.value, (value, key) => {
					_push(`<div class="flex items-center justify-between rounded-md border p-2"><code class="text-sm">${ssrInterpolate(key)}=${ssrInterpolate(value)}</code>`);
					_push(ssrRenderComponent(Button_default, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: ($event) => removeEnvVar(key)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(unref(XCircle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
							else return [createVNode(unref(XCircle), { class: "h-4 w-4 text-destructive" })];
						}),
						_: 2
					}, _parent));
					_push(`</div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderComponent(Separator_default, null, null, _parent));
			_push(`<div class="space-y-3"><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(Switch_default, {
				modelValue: autoDeploy.value,
				"onUpdate:modelValue": ($event) => autoDeploy.value = $event
			}, null, _parent));
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Auto Deploy`);
					else return [createTextVNode("Auto Deploy")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(Switch_default, {
				modelValue: deployOnPush.value,
				"onUpdate:modelValue": ($event) => deployOnPush.value = $event
			}, null, _parent));
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Deploy on Push`);
					else return [createTextVNode("Deploy on Push")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex items-center gap-2 rounded-md border p-3">`);
			_push(ssrRenderComponent(unref(GitCommit), { class: "h-4 w-4 text-muted-foreground" }, null, _parent));
			_push(`<span class="flex-1 text-sm">Webhook Status</span>`);
			_push(ssrRenderComponent(Badge_default, { variant: webhookStatus.value === "connected" ? "success" : "secondary" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (webhookStatus.value === "connected") _push(ssrRenderComponent(unref(CheckCircle2), { class: "mr-1 h-3 w-3" }, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(` ${ssrInterpolate(webhookStatus.value === "connected" ? "Connected" : "Disconnected")}`);
					} else return [webhookStatus.value === "connected" ? (openBlock(), createBlock(unref(CheckCircle2), {
						key: 0,
						class: "mr-1 h-3 w-3"
					})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(webhookStatus.value === "connected" ? "Connected" : "Disconnected"), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="flex justify-end gap-2 border-t pt-4">`);
			_push(ssrRenderComponent(Button_default, {
				type: "button",
				variant: "outline",
				onClick: ($event) => _ctx.$emit("close")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Cancel `);
					else return [createTextVNode(" Cancel ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Button_default, {
				type: "submit",
				disabled: deploying.value || !repository.value || !deployPath.value
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (deploying.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
						else _push(ssrRenderComponent(unref(GitBranch), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
						_push(` Deploy from Git `);
					} else return [deploying.value ? (openBlock(), createBlock(unref(Loader2), {
						key: 0,
						class: "mr-2 h-4 w-4 animate-spin"
					})) : (openBlock(), createBlock(unref(GitBranch), {
						key: 1,
						class: "mr-2 h-4 w-4"
					})), createTextVNode(" Deploy from Git ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></form>`);
		};
	}
});
//#endregion
//#region app/components/websites/GitDeployForm.vue
var _sfc_setup$3 = GitDeployForm_vue_vue_type_script_setup_true_lang_default.setup;
GitDeployForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/GitDeployForm.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var GitDeployForm_default = Object.assign(GitDeployForm_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesGitDeployForm" });
//#endregion
//#region app/components/websites/BatchSiteForm.vue?vue&type=script&setup=true&lang.ts
var BatchSiteForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BatchSiteForm",
	__ssrInlineRender: true,
	emits: ["created"],
	setup(__props, { emit: __emit }) {
		const domainsText = ref("");
		const webServer = ref("nginx");
		const phpVersion = ref("8.3");
		const enableSSL = ref(true);
		const createDatabase = ref(true);
		const pathTemplate = ref("/www/wwwroot/{domain}");
		const creating = ref(false);
		const domainList = computed(() => domainsText.value.split("\n").map((d) => d.trim()).filter((d) => d.length > 0));
		const preview = computed(() => {
			if (domainList.value.length === 0) return null;
			return domainList.value.map((domain) => ({
				domain,
				path: pathTemplate.value.replace("{domain}", domain.replace(/[^a-z0-9]/gi, "-"))
			}));
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div>`);
			_push(ssrRenderComponent(Label_default, { class: "flex items-center gap-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Layers), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(` Domain List `);
					} else return [createVNode(unref(Layers), { class: "h-4 w-4" }), createTextVNode(" Domain List ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Textarea_default, {
				modelValue: domainsText.value,
				"onUpdate:modelValue": ($event) => domainsText.value = $event,
				placeholder: "example1.com\nexample2.com\nexample3.com",
				rows: "6",
				class: "font-mono"
			}, null, _parent));
			_push(`<p class="mt-1 text-xs text-muted-foreground"> Enter one domain per line. Each domain will create a separate website. </p></div><div class="grid gap-4 md:grid-cols-2"><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Web Server`);
					else return [createTextVNode("Web Server")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: webServer.value,
				"onUpdate:modelValue": ($event) => webServer.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "nginx" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Nginx`);
											else return [createTextVNode("Nginx")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "apache" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Apache`);
											else return [createTextVNode("Apache")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "openlitespeed" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`OpenLiteSpeed`);
											else return [createTextVNode("OpenLiteSpeed")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(SelectItem_default, { value: "nginx" }, {
										default: withCtx(() => [createTextVNode("Nginx")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "apache" }, {
										default: withCtx(() => [createTextVNode("Apache")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "openlitespeed" }, {
										default: withCtx(() => [createTextVNode("OpenLiteSpeed")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [
							createVNode(SelectItem_default, { value: "nginx" }, {
								default: withCtx(() => [createTextVNode("Nginx")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "apache" }, {
								default: withCtx(() => [createTextVNode("Apache")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "openlitespeed" }, {
								default: withCtx(() => [createTextVNode("OpenLiteSpeed")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`PHP Version`);
					else return [createTextVNode("PHP Version")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Select_default, {
				modelValue: phpVersion.value,
				"onUpdate:modelValue": ($event) => phpVersion.value = $event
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
									_push(ssrRenderComponent(SelectItem_default, { value: "8.3" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.3`);
											else return [createTextVNode("PHP 8.3")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.2`);
											else return [createTextVNode("PHP 8.2")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(SelectItem_default, { value: "8.1" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`PHP 8.1`);
											else return [createTextVNode("PHP 8.1")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(SelectItem_default, { value: "8.3" }, {
										default: withCtx(() => [createTextVNode("PHP 8.3")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.2" }, {
										default: withCtx(() => [createTextVNode("PHP 8.2")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "8.1" }, {
										default: withCtx(() => [createTextVNode("PHP 8.1")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(SelectTrigger_default, null, {
						default: withCtx(() => [createVNode(SelectValue_default)]),
						_: 1
					}), createVNode(SelectContent_default, null, {
						default: withCtx(() => [
							createVNode(SelectItem_default, { value: "8.3" }, {
								default: withCtx(() => [createTextVNode("PHP 8.3")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.2" }, {
								default: withCtx(() => [createTextVNode("PHP 8.2")]),
								_: 1
							}),
							createVNode(SelectItem_default, { value: "8.1" }, {
								default: withCtx(() => [createTextVNode("PHP 8.1")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div>`);
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Website Path Template`);
					else return [createTextVNode("Website Path Template")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Input_default, {
				modelValue: pathTemplate.value,
				"onUpdate:modelValue": ($event) => pathTemplate.value = $event,
				placeholder: "/www/wwwroot/{domain}",
				class: "font-mono"
			}, null, _parent));
			_push(`<p class="mt-1 text-xs text-muted-foreground"> Use {domain} as placeholder for the domain name </p></div><div class="space-y-3"><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(Switch_default, {
				modelValue: enableSSL.value,
				"onUpdate:modelValue": ($event) => enableSSL.value = $event
			}, null, _parent));
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Enable SSL (Let&#39;s Encrypt)`);
					else return [createTextVNode("Enable SSL (Let's Encrypt)")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(Switch_default, {
				modelValue: createDatabase.value,
				"onUpdate:modelValue": ($event) => createDatabase.value = $event
			}, null, _parent));
			_push(ssrRenderComponent(Label_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Create Database for each site`);
					else return [createTextVNode("Create Database for each site")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			if (preview.value) {
				_push(`<div class="rounded-md border bg-muted/50 p-4"><p class="mb-2 text-sm font-semibold">${ssrInterpolate(preview.value.length)} website(s) will be created: </p><ul class="space-y-1 text-sm"><!--[-->`);
				ssrRenderList(preview.value, (item) => {
					_push(`<li class="flex items-center gap-2"><span class="font-mono">${ssrInterpolate(item.domain)}</span><span class="text-muted-foreground">→</span><span class="font-mono text-xs text-muted-foreground">${ssrInterpolate(item.path)}</span></li>`);
				});
				_push(`<!--]--></ul></div>`);
			} else _push(`<!---->`);
			_push(`<div class="flex justify-end gap-2 border-t pt-4">`);
			_push(ssrRenderComponent(Button_default, {
				type: "button",
				variant: "outline",
				onClick: ($event) => _ctx.$emit("close")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Cancel `);
					else return [createTextVNode(" Cancel ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Button_default, {
				type: "submit",
				disabled: creating.value || domainList.value.length === 0
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (creating.value) _push(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent, _scopeId));
						else _push(ssrRenderComponent(unref(Layers), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
						_push(` Create ${ssrInterpolate(domainList.value.length)} Site(s) `);
					} else return [creating.value ? (openBlock(), createBlock(unref(Loader2), {
						key: 0,
						class: "mr-2 h-4 w-4 animate-spin"
					})) : (openBlock(), createBlock(unref(Layers), {
						key: 1,
						class: "mr-2 h-4 w-4"
					})), createTextVNode(" Create " + toDisplayString(domainList.value.length) + " Site(s) ", 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></form>`);
		};
	}
});
//#endregion
//#region app/components/websites/BatchSiteForm.vue
var _sfc_setup$2 = BatchSiteForm_vue_vue_type_script_setup_true_lang_default.setup;
BatchSiteForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/BatchSiteForm.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var BatchSiteForm_default = Object.assign(BatchSiteForm_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesBatchSiteForm" });
//#endregion
//#region app/components/websites/CreateSiteModal.vue?vue&type=script&setup=true&lang.ts
var CreateSiteModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CreateSiteModal",
	__ssrInlineRender: true,
	props: { open: {
		type: Boolean,
		default: false
	} },
	emits: ["update:open", "created"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const activeTab = ref("create");
		function close() {
			emit("update:open", false);
		}
		function handleCreated() {
			emit("created");
			close();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Dialog_default, mergeProps({
				open: props.open,
				"onUpdate:open": ($event) => emit("update:open", $event)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-4xl max-h-[85vh] overflow-hidden flex flex-col" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, { class: "shrink-0" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(DialogTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Add Site`);
													else return [createTextVNode("Add Site")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(DialogDescription_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Configure a new website on this server`);
													else return [createTextVNode("Configure a new website on this server")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Add Site")]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode("Configure a new website on this server")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Tabs_default, {
									modelValue: activeTab.value,
									"onUpdate:modelValue": ($event) => activeTab.value = $event,
									class: "flex-1 min-h-0 flex flex-col"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(TabsList_default, { class: "shrink-0 grid w-full grid-cols-4" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(TabsTrigger_default, { value: "create" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Create Site`);
																else return [createTextVNode("Create Site")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TabsTrigger_default, { value: "oneclick" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`One-click Deploy`);
																else return [createTextVNode("One-click Deploy")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TabsTrigger_default, { value: "git" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Create for Git`);
																else return [createTextVNode("Create for Git")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TabsTrigger_default, { value: "batch" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Batch Create`);
																else return [createTextVNode("Batch Create")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [
														createVNode(TabsTrigger_default, { value: "create" }, {
															default: withCtx(() => [createTextVNode("Create Site")]),
															_: 1
														}),
														createVNode(TabsTrigger_default, { value: "oneclick" }, {
															default: withCtx(() => [createTextVNode("One-click Deploy")]),
															_: 1
														}),
														createVNode(TabsTrigger_default, { value: "git" }, {
															default: withCtx(() => [createTextVNode("Create for Git")]),
															_: 1
														}),
														createVNode(TabsTrigger_default, { value: "batch" }, {
															default: withCtx(() => [createTextVNode("Batch Create")]),
															_: 1
														})
													];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(TabsContent_default, {
												value: "create",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(CreateSiteForm_default, { onCreated: handleCreated }, null, _parent, _scopeId));
													else return [createVNode(CreateSiteForm_default, { onCreated: handleCreated })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(TabsContent_default, {
												value: "oneclick",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(OneClickDeploy_default, { onCreated: handleCreated }, null, _parent, _scopeId));
													else return [createVNode(OneClickDeploy_default, { onCreated: handleCreated })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(TabsContent_default, {
												value: "git",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(GitDeployForm_default, { onCreated: handleCreated }, null, _parent, _scopeId));
													else return [createVNode(GitDeployForm_default, { onCreated: handleCreated })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(TabsContent_default, {
												value: "batch",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(BatchSiteForm_default, { onCreated: handleCreated }, null, _parent, _scopeId));
													else return [createVNode(BatchSiteForm_default, { onCreated: handleCreated })];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(TabsList_default, { class: "shrink-0 grid w-full grid-cols-4" }, {
												default: withCtx(() => [
													createVNode(TabsTrigger_default, { value: "create" }, {
														default: withCtx(() => [createTextVNode("Create Site")]),
														_: 1
													}),
													createVNode(TabsTrigger_default, { value: "oneclick" }, {
														default: withCtx(() => [createTextVNode("One-click Deploy")]),
														_: 1
													}),
													createVNode(TabsTrigger_default, { value: "git" }, {
														default: withCtx(() => [createTextVNode("Create for Git")]),
														_: 1
													}),
													createVNode(TabsTrigger_default, { value: "batch" }, {
														default: withCtx(() => [createTextVNode("Batch Create")]),
														_: 1
													})
												]),
												_: 1
											}),
											createVNode(TabsContent_default, {
												value: "create",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx(() => [createVNode(CreateSiteForm_default, { onCreated: handleCreated })]),
												_: 1
											}),
											createVNode(TabsContent_default, {
												value: "oneclick",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx(() => [createVNode(OneClickDeploy_default, { onCreated: handleCreated })]),
												_: 1
											}),
											createVNode(TabsContent_default, {
												value: "git",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx(() => [createVNode(GitDeployForm_default, { onCreated: handleCreated })]),
												_: 1
											}),
											createVNode(TabsContent_default, {
												value: "batch",
												class: "flex-1 min-h-0 overflow-y-auto mt-4"
											}, {
												default: withCtx(() => [createVNode(BatchSiteForm_default, { onCreated: handleCreated })]),
												_: 1
											})
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode(DialogHeader_default, { class: "shrink-0" }, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode("Add Site")]),
									_: 1
								}), createVNode(DialogDescription_default, null, {
									default: withCtx(() => [createTextVNode("Configure a new website on this server")]),
									_: 1
								})]),
								_: 1
							}), createVNode(Tabs_default, {
								modelValue: activeTab.value,
								"onUpdate:modelValue": ($event) => activeTab.value = $event,
								class: "flex-1 min-h-0 flex flex-col"
							}, {
								default: withCtx(() => [
									createVNode(TabsList_default, { class: "shrink-0 grid w-full grid-cols-4" }, {
										default: withCtx(() => [
											createVNode(TabsTrigger_default, { value: "create" }, {
												default: withCtx(() => [createTextVNode("Create Site")]),
												_: 1
											}),
											createVNode(TabsTrigger_default, { value: "oneclick" }, {
												default: withCtx(() => [createTextVNode("One-click Deploy")]),
												_: 1
											}),
											createVNode(TabsTrigger_default, { value: "git" }, {
												default: withCtx(() => [createTextVNode("Create for Git")]),
												_: 1
											}),
											createVNode(TabsTrigger_default, { value: "batch" }, {
												default: withCtx(() => [createTextVNode("Batch Create")]),
												_: 1
											})
										]),
										_: 1
									}),
									createVNode(TabsContent_default, {
										value: "create",
										class: "flex-1 min-h-0 overflow-y-auto mt-4"
									}, {
										default: withCtx(() => [createVNode(CreateSiteForm_default, { onCreated: handleCreated })]),
										_: 1
									}),
									createVNode(TabsContent_default, {
										value: "oneclick",
										class: "flex-1 min-h-0 overflow-y-auto mt-4"
									}, {
										default: withCtx(() => [createVNode(OneClickDeploy_default, { onCreated: handleCreated })]),
										_: 1
									}),
									createVNode(TabsContent_default, {
										value: "git",
										class: "flex-1 min-h-0 overflow-y-auto mt-4"
									}, {
										default: withCtx(() => [createVNode(GitDeployForm_default, { onCreated: handleCreated })]),
										_: 1
									}),
									createVNode(TabsContent_default, {
										value: "batch",
										class: "flex-1 min-h-0 overflow-y-auto mt-4"
									}, {
										default: withCtx(() => [createVNode(BatchSiteForm_default, { onCreated: handleCreated })]),
										_: 1
									})
								]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-4xl max-h-[85vh] overflow-hidden flex flex-col" }, {
						default: withCtx(() => [createVNode(DialogHeader_default, { class: "shrink-0" }, {
							default: withCtx(() => [createVNode(DialogTitle_default, null, {
								default: withCtx(() => [createTextVNode("Add Site")]),
								_: 1
							}), createVNode(DialogDescription_default, null, {
								default: withCtx(() => [createTextVNode("Configure a new website on this server")]),
								_: 1
							})]),
							_: 1
						}), createVNode(Tabs_default, {
							modelValue: activeTab.value,
							"onUpdate:modelValue": ($event) => activeTab.value = $event,
							class: "flex-1 min-h-0 flex flex-col"
						}, {
							default: withCtx(() => [
								createVNode(TabsList_default, { class: "shrink-0 grid w-full grid-cols-4" }, {
									default: withCtx(() => [
										createVNode(TabsTrigger_default, { value: "create" }, {
											default: withCtx(() => [createTextVNode("Create Site")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "oneclick" }, {
											default: withCtx(() => [createTextVNode("One-click Deploy")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "git" }, {
											default: withCtx(() => [createTextVNode("Create for Git")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "batch" }, {
											default: withCtx(() => [createTextVNode("Batch Create")]),
											_: 1
										})
									]),
									_: 1
								}),
								createVNode(TabsContent_default, {
									value: "create",
									class: "flex-1 min-h-0 overflow-y-auto mt-4"
								}, {
									default: withCtx(() => [createVNode(CreateSiteForm_default, { onCreated: handleCreated })]),
									_: 1
								}),
								createVNode(TabsContent_default, {
									value: "oneclick",
									class: "flex-1 min-h-0 overflow-y-auto mt-4"
								}, {
									default: withCtx(() => [createVNode(OneClickDeploy_default, { onCreated: handleCreated })]),
									_: 1
								}),
								createVNode(TabsContent_default, {
									value: "git",
									class: "flex-1 min-h-0 overflow-y-auto mt-4"
								}, {
									default: withCtx(() => [createVNode(GitDeployForm_default, { onCreated: handleCreated })]),
									_: 1
								}),
								createVNode(TabsContent_default, {
									value: "batch",
									class: "flex-1 min-h-0 overflow-y-auto mt-4"
								}, {
									default: withCtx(() => [createVNode(BatchSiteForm_default, { onCreated: handleCreated })]),
									_: 1
								})
							]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/websites/CreateSiteModal.vue
var _sfc_setup$1 = CreateSiteModal_vue_vue_type_script_setup_true_lang_default.setup;
CreateSiteModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/CreateSiteModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CreateSiteModal_default = Object.assign(CreateSiteModal_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesCreateSiteModal" });
//#endregion
//#region app/pages/websites.vue?vue&type=script&setup=true&lang.ts
var websites_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "websites",
	__ssrInlineRender: true,
	setup(__props) {
		const { filteredWebsites, loading, error, searchQuery, reload, remove, restart } = useWebsites();
		const showCreate = ref(false);
		const confirmDelete = ref({
			open: false,
			id: "",
			domain: ""
		});
		function openDelete(id, domain) {
			confirmDelete.value = {
				open: true,
				id,
				domain
			};
		}
		async function handleDelete() {
			if (!confirmDelete.value.id) return;
			await remove(confirmDelete.value.id);
			confirmDelete.value.open = false;
		}
		async function handleRestart(id) {
			await restart(id);
		}
		function sslBadgeVariant(ssl) {
			switch (ssl) {
				case "active": return "success";
				case "expiring": return "warning";
				case "expired": return "destructive";
				case "none": return "muted";
				default: return "secondary";
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Websites",
				description: "Manage your websites, SSL certificates and deployments"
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
						_push(ssrRenderComponent(Button_default, { onClick: ($event) => showCreate.value = true }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Add Site `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Site ")];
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
					}, 8, ["onClick"]), createVNode(Button_default, { onClick: ($event) => showCreate.value = true }, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Site ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, { class: "mb-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex flex-col gap-4 md:flex-row md:items-center"${_scopeId}><div class="relative flex-1"${_scopeId}>`);
								_push(ssrRenderComponent(unref(Search), { class: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: unref(searchQuery),
									"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
									placeholder: "Search by domain or path...",
									class: "pl-9"
								}, null, _parent, _scopeId));
								_push(`</div><div class="flex gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Select_default, {
									modelValue: unref(searchQuery),
									"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
									class: "w-32"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "All Status" }, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default, { placeholder: "All Status" })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "all" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`All Status`);
																else return [createTextVNode("All Status")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "running" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Running`);
																else return [createTextVNode("Running")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "stopped" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Stopped`);
																else return [createTextVNode("Stopped")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "error" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Error`);
																else return [createTextVNode("Error")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [
														createVNode(SelectItem_default, { value: "all" }, {
															default: withCtx(() => [createTextVNode("All Status")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "running" }, {
															default: withCtx(() => [createTextVNode("Running")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "stopped" }, {
															default: withCtx(() => [createTextVNode("Stopped")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "error" }, {
															default: withCtx(() => [createTextVNode("Error")]),
															_: 1
														})
													];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Status" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "all" }, {
													default: withCtx(() => [createTextVNode("All Status")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "running" }, {
													default: withCtx(() => [createTextVNode("Running")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "stopped" }, {
													default: withCtx(() => [createTextVNode("Stopped")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "error" }, {
													default: withCtx(() => [createTextVNode("Error")]),
													_: 1
												})
											]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: unref(searchQuery),
									"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
									class: "w-32"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "All SSL" }, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default, { placeholder: "All SSL" })];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(SelectItem_default, { value: "all" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`All SSL`);
																else return [createTextVNode("All SSL")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "active" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Active`);
																else return [createTextVNode("Active")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "expiring" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Expiring Soon`);
																else return [createTextVNode("Expiring Soon")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "expired" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`Expired`);
																else return [createTextVNode("Expired")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(SelectItem_default, { value: "none" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`No SSL`);
																else return [createTextVNode("No SSL")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [
														createVNode(SelectItem_default, { value: "all" }, {
															default: withCtx(() => [createTextVNode("All SSL")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "active" }, {
															default: withCtx(() => [createTextVNode("Active")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "expiring" }, {
															default: withCtx(() => [createTextVNode("Expiring Soon")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "expired" }, {
															default: withCtx(() => [createTextVNode("Expired")]),
															_: 1
														}),
														createVNode(SelectItem_default, { value: "none" }, {
															default: withCtx(() => [createTextVNode("No SSL")]),
															_: 1
														})
													];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All SSL" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "all" }, {
													default: withCtx(() => [createTextVNode("All SSL")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "active" }, {
													default: withCtx(() => [createTextVNode("Active")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "expiring" }, {
													default: withCtx(() => [createTextVNode("Expiring Soon")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "expired" }, {
													default: withCtx(() => [createTextVNode("Expired")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "none" }, {
													default: withCtx(() => [createTextVNode("No SSL")]),
													_: 1
												})
											]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div>`);
							} else return [createVNode("div", { class: "flex flex-col gap-4 md:flex-row md:items-center" }, [createVNode("div", { class: "relative flex-1" }, [createVNode(unref(Search), { class: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), createVNode(Input_default, {
								modelValue: unref(searchQuery),
								"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
								placeholder: "Search by domain or path...",
								class: "pl-9"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", { class: "flex gap-2" }, [createVNode(Select_default, {
								modelValue: unref(searchQuery),
								"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
								class: "w-32"
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Status" })]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [
										createVNode(SelectItem_default, { value: "all" }, {
											default: withCtx(() => [createTextVNode("All Status")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "running" }, {
											default: withCtx(() => [createTextVNode("Running")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "stopped" }, {
											default: withCtx(() => [createTextVNode("Stopped")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "error" }, {
											default: withCtx(() => [createTextVNode("Error")]),
											_: 1
										})
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Select_default, {
								modelValue: unref(searchQuery),
								"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
								class: "w-32"
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All SSL" })]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [
										createVNode(SelectItem_default, { value: "all" }, {
											default: withCtx(() => [createTextVNode("All SSL")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "active" }, {
											default: withCtx(() => [createTextVNode("Active")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "expiring" }, {
											default: withCtx(() => [createTextVNode("Expiring Soon")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "expired" }, {
											default: withCtx(() => [createTextVNode("Expired")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "none" }, {
											default: withCtx(() => [createTextVNode("No SSL")]),
											_: 1
										})
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])])])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex flex-col gap-4 md:flex-row md:items-center" }, [createVNode("div", { class: "relative flex-1" }, [createVNode(unref(Search), { class: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), createVNode(Input_default, {
							modelValue: unref(searchQuery),
							"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
							placeholder: "Search by domain or path...",
							class: "pl-9"
						}, null, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", { class: "flex gap-2" }, [createVNode(Select_default, {
							modelValue: unref(searchQuery),
							"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
							class: "w-32"
						}, {
							default: withCtx(() => [createVNode(SelectTrigger_default, null, {
								default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Status" })]),
								_: 1
							}), createVNode(SelectContent_default, null, {
								default: withCtx(() => [
									createVNode(SelectItem_default, { value: "all" }, {
										default: withCtx(() => [createTextVNode("All Status")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "running" }, {
										default: withCtx(() => [createTextVNode("Running")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "stopped" }, {
										default: withCtx(() => [createTextVNode("Stopped")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "error" }, {
										default: withCtx(() => [createTextVNode("Error")]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Select_default, {
							modelValue: unref(searchQuery),
							"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
							class: "w-32"
						}, {
							default: withCtx(() => [createVNode(SelectTrigger_default, null, {
								default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All SSL" })]),
								_: 1
							}), createVNode(SelectContent_default, null, {
								default: withCtx(() => [
									createVNode(SelectItem_default, { value: "all" }, {
										default: withCtx(() => [createTextVNode("All SSL")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "active" }, {
										default: withCtx(() => [createTextVNode("Active")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "expiring" }, {
										default: withCtx(() => [createTextVNode("Expiring Soon")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "expired" }, {
										default: withCtx(() => [createTextVNode("Expired")]),
										_: 1
									}),
									createVNode(SelectItem_default, { value: "none" }, {
										default: withCtx(() => [createTextVNode("No SSL")]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])])])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(reload)()
			}, null, _parent));
			else if (unref(loading)) {
				_push(`<div class="space-y-2"><!--[-->`);
				ssrRenderList(6, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-14 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else if (unref(filteredWebsites).length === 0) _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(EmptyState_default, {
						title: "No websites found",
						description: unref(searchQuery) ? `No websites match '${unref(searchQuery)}'` : "Create your first website to get started."
					}, {
						action: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(Button_default, { onClick: ($event) => showCreate.value = true }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
										_push(` Add Site `);
									} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Site ")];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(Button_default, { onClick: ($event) => showCreate.value = true }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Site ")]),
								_: 1
							}, 8, ["onClick"])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(EmptyState_default, {
						title: "No websites found",
						description: unref(searchQuery) ? `No websites match '${unref(searchQuery)}'` : "Create your first website to get started."
					}, {
						action: withCtx(() => [createVNode(Button_default, { onClick: ($event) => showCreate.value = true }, {
							default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Site ")]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, ["description"])];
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
																	if (_push) _push(`Status`);
																	else return [createTextVNode("Status")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Web Server`);
																	else return [createTextVNode("Web Server")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PHP`);
																	else return [createTextVNode("PHP")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`SSL`);
																	else return [createTextVNode("SSL")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Database`);
																	else return [createTextVNode("Database")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableHead_default, { class: "hidden xl:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Backup`);
																	else return [createTextVNode("Backup")];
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
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Web Server")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("PHP")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("SSL")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Database")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden xl:table-cell" }, {
																default: withCtx(() => [createTextVNode("Backup")]),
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
															default: withCtx(() => [createTextVNode("Status")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("Web Server")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createTextVNode("PHP")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("SSL")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createTextVNode("Database")]),
															_: 1
														}),
														createVNode(TableHead_default, { class: "hidden xl:table-cell" }, {
															default: withCtx(() => [createTextVNode("Backup")]),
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
													ssrRenderList(unref(filteredWebsites), (site) => {
														_push(`<tr class="hover:bg-muted/50 transition-colors"${_scopeId}>`);
														_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<div class="flex items-center gap-2"${_scopeId}>`);
																	_push(ssrRenderComponent(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }, null, _parent, _scopeId));
																	_push(`<div${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
																	_push(ssrRenderComponent(_component_NuxtLink, {
																		to: `/websites/${site.id}`,
																		class: "hover:underline"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(site.domain)}`);
																			else return [createTextVNode(toDisplayString(site.domain), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(_component_NuxtLink, {
																		to: `https://${site.domain}`,
																		target: "_blank",
																		class: "text-muted-foreground hover:text-foreground",
																		title: "Open website"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(unref(ExternalLink), { class: "h-3 w-3" }, null, _parent, _scopeId));
																			else return [createVNode(unref(ExternalLink), { class: "h-3 w-3" })];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	_push(`</div><p class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(unref(formatBytes)(site.diskUsage))} · ${ssrInterpolate(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B")} traffic </p></div></div>`);
																} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }), createVNode("div", null, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(_component_NuxtLink, {
																	to: `/websites/${site.id}`,
																	class: "hover:underline"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(site.domain), 1)]),
																	_: 2
																}, 1032, ["to"]), createVNode(_component_NuxtLink, {
																	to: `https://${site.domain}`,
																	target: "_blank",
																	class: "text-muted-foreground hover:text-foreground",
																	title: "Open website"
																}, {
																	default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3 w-3" })]),
																	_: 1
																}, 8, ["to"])]), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(formatBytes)(site.diskUsage)) + " · " + toDisplayString(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B") + " traffic ", 1)])])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(StatusBadge_default, { status: site.status }, null, _parent, _scopeId));
																else return [createVNode(StatusBadge_default, { status: site.status }, null, 8, ["status"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, {
																	variant: "secondary",
																	class: "font-mono text-xs"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(site.webServer.toUpperCase())}`);
																		else return [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, {
																	variant: "secondary",
																	class: "font-mono text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)]),
																	_: 2
																}, 1024)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell font-mono text-sm" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(site.phpVersion ?? "—")}`);
																else return [createTextVNode(toDisplayString(site.phpVersion ?? "—"), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase())}`);
																		else return [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)]),
																	_: 2
																}, 1032, ["variant"])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<div class="flex items-center gap-1"${_scopeId}>`);
																	_push(ssrRenderComponent(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }, null, _parent, _scopeId));
																	_push(`<span class="text-xs"${_scopeId}>${ssrInterpolate(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB")}</span></div>`);
																} else return [createVNode("div", { class: "flex items-center gap-1" }, [createVNode(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }), createVNode("span", { class: "text-xs" }, toDisplayString(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB"), 1)])];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(TableCell_default, { class: "hidden xl:table-cell" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	if (site.lastBackupAt) _push(ssrRenderComponent(Badge_default, {
																		variant: "success",
																		class: "text-xs"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(` ✓ Enabled `);
																			else return [createTextVNode(" ✓ Enabled ")];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else _push(ssrRenderComponent(Badge_default, {
																		variant: "muted",
																		class: "text-xs"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(` Disabled `);
																			else return [createTextVNode(" Disabled ")];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																} else return [site.lastBackupAt ? (openBlock(), createBlock(Badge_default, {
																	key: 0,
																	variant: "success",
																	class: "text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(" ✓ Enabled ")]),
																	_: 1
																})) : (openBlock(), createBlock(Badge_default, {
																	key: 1,
																	variant: "muted",
																	class: "text-xs"
																}, {
																	default: withCtx(() => [createTextVNode(" Disabled ")]),
																	_: 1
																}))];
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
																						_push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Settings), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Settings `);
																								} else return [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(FolderOpen), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Files `);
																								} else return [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						if (site.databaseId) _push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`) }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Database), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Database `);
																								} else return [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						else _push(`<!---->`);
																						_push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` SSL Certificate `);
																								} else return [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
																						if (site.status === "running") _push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => handleRestart(site.id) }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Square), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Restart `);
																								} else return [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						else _push(ssrRenderComponent(DropdownMenuItem_default, { onClick: ($event) => handleRestart(site.id) }, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Play), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Start `);
																								} else return [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
																						_push(ssrRenderComponent(DropdownMenuItem_default, {
																							class: "text-destructive focus:text-destructive",
																							onClick: ($event) => openDelete(site.id, site.domain)
																						}, {
																							default: withCtx((_, _push, _parent, _scopeId) => {
																								if (_push) {
																									_push(ssrRenderComponent(unref(Trash2), { class: "mr-2 h-4 w-4" }, null, _parent, _scopeId));
																									_push(` Delete `);
																								} else return [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")];
																							}),
																							_: 2
																						}, _parent, _scopeId));
																					} else return [
																						createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																							default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																							_: 1
																						}, 8, ["onClick"]),
																						createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																							default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																							_: 1
																						}, 8, ["onClick"]),
																						site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																							key: 0,
																							onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
																						}, {
																							default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																							_: 1
																						}, 8, ["onClick"])) : createCommentVNode("", true),
																						createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																							default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																							_: 1
																						}, 8, ["onClick"]),
																						createVNode(DropdownMenuSeparator_default),
																						site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																							key: 1,
																							onClick: ($event) => handleRestart(site.id)
																						}, {
																							default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																							_: 1
																						}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																							key: 2,
																							onClick: ($event) => handleRestart(site.id)
																						}, {
																							default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																							_: 1
																						}, 8, ["onClick"])),
																						createVNode(DropdownMenuSeparator_default),
																						createVNode(DropdownMenuItem_default, {
																							class: "text-destructive focus:text-destructive",
																							onClick: ($event) => openDelete(site.id, site.domain)
																						}, {
																							default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
																				createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																					default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																					_: 1
																				}, 8, ["onClick"]),
																				createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																					default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																					_: 1
																				}, 8, ["onClick"]),
																				site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																					key: 0,
																					onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
																				}, {
																					default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																					_: 1
																				}, 8, ["onClick"])) : createCommentVNode("", true),
																				createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																					default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																					_: 1
																				}, 8, ["onClick"]),
																				createVNode(DropdownMenuSeparator_default),
																				site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																					key: 1,
																					onClick: ($event) => handleRestart(site.id)
																				}, {
																					default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																					_: 1
																				}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																					key: 2,
																					onClick: ($event) => handleRestart(site.id)
																				}, {
																					default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																					_: 1
																				}, 8, ["onClick"])),
																				createVNode(DropdownMenuSeparator_default),
																				createVNode(DropdownMenuItem_default, {
																					class: "text-destructive focus:text-destructive",
																					onClick: ($event) => openDelete(site.id, site.domain)
																				}, {
																					default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
																			createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																				default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																				_: 1
																			}, 8, ["onClick"]),
																			createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																				default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																				_: 1
																			}, 8, ["onClick"]),
																			site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																				key: 0,
																				onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
																			}, {
																				default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																				_: 1
																			}, 8, ["onClick"])) : createCommentVNode("", true),
																			createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																				default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																				_: 1
																			}, 8, ["onClick"]),
																			createVNode(DropdownMenuSeparator_default),
																			site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																				key: 1,
																				onClick: ($event) => handleRestart(site.id)
																			}, {
																				default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																				_: 1
																			}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																				key: 2,
																				onClick: ($event) => handleRestart(site.id)
																			}, {
																				default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																				_: 1
																			}, 8, ["onClick"])),
																			createVNode(DropdownMenuSeparator_default),
																			createVNode(DropdownMenuItem_default, {
																				class: "text-destructive focus:text-destructive",
																				onClick: ($event) => openDelete(site.id, site.domain)
																			}, {
																				default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
												} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredWebsites), (site) => {
													return openBlock(), createBlock("tr", {
														key: site.id,
														class: "hover:bg-muted/50 transition-colors"
													}, [
														createVNode(TableCell_default, { class: "font-medium" }, {
															default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }), createVNode("div", null, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(_component_NuxtLink, {
																to: `/websites/${site.id}`,
																class: "hover:underline"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(site.domain), 1)]),
																_: 2
															}, 1032, ["to"]), createVNode(_component_NuxtLink, {
																to: `https://${site.domain}`,
																target: "_blank",
																class: "text-muted-foreground hover:text-foreground",
																title: "Open website"
															}, {
																default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3 w-3" })]),
																_: 1
															}, 8, ["to"])]), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(formatBytes)(site.diskUsage)) + " · " + toDisplayString(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B") + " traffic ", 1)])])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, null, {
															default: withCtx(() => [createVNode(StatusBadge_default, { status: site.status }, null, 8, ["status"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, {
																variant: "secondary",
																class: "font-mono text-xs"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-sm" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(site.phpVersion ?? "—"), 1)]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
																default: withCtx(() => [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)]),
																_: 2
															}, 1032, ["variant"])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
															default: withCtx(() => [createVNode("div", { class: "flex items-center gap-1" }, [createVNode(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }), createVNode("span", { class: "text-xs" }, toDisplayString(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB"), 1)])]),
															_: 2
														}, 1024),
														createVNode(TableCell_default, { class: "hidden xl:table-cell" }, {
															default: withCtx(() => [site.lastBackupAt ? (openBlock(), createBlock(Badge_default, {
																key: 0,
																variant: "success",
																class: "text-xs"
															}, {
																default: withCtx(() => [createTextVNode(" ✓ Enabled ")]),
																_: 1
															})) : (openBlock(), createBlock(Badge_default, {
																key: 1,
																variant: "muted",
																class: "text-xs"
															}, {
																default: withCtx(() => [createTextVNode(" Disabled ")]),
																_: 1
															}))]),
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
																		createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																			default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																			_: 1
																		}, 8, ["onClick"]),
																		createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																			default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																			_: 1
																		}, 8, ["onClick"]),
																		site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																			key: 0,
																			onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
																		}, {
																			default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																			_: 1
																		}, 8, ["onClick"])) : createCommentVNode("", true),
																		createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																			default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																			_: 1
																		}, 8, ["onClick"]),
																		createVNode(DropdownMenuSeparator_default),
																		site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																			key: 1,
																			onClick: ($event) => handleRestart(site.id)
																		}, {
																			default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																			_: 1
																		}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																			key: 2,
																			onClick: ($event) => handleRestart(site.id)
																		}, {
																			default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																			_: 1
																		}, 8, ["onClick"])),
																		createVNode(DropdownMenuSeparator_default),
																		createVNode(DropdownMenuItem_default, {
																			class: "text-destructive focus:text-destructive",
																			onClick: ($event) => openDelete(site.id, site.domain)
																		}, {
																			default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Web Server")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("PHP")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("SSL")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Database")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden xl:table-cell" }, {
													default: withCtx(() => [createTextVNode("Backup")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredWebsites), (site) => {
											return openBlock(), createBlock("tr", {
												key: site.id,
												class: "hover:bg-muted/50 transition-colors"
											}, [
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }), createVNode("div", null, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(_component_NuxtLink, {
														to: `/websites/${site.id}`,
														class: "hover:underline"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(site.domain), 1)]),
														_: 2
													}, 1032, ["to"]), createVNode(_component_NuxtLink, {
														to: `https://${site.domain}`,
														target: "_blank",
														class: "text-muted-foreground hover:text-foreground",
														title: "Open website"
													}, {
														default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3 w-3" })]),
														_: 1
													}, 8, ["to"])]), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(formatBytes)(site.diskUsage)) + " · " + toDisplayString(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B") + " traffic ", 1)])])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(StatusBadge_default, { status: site.status }, null, 8, ["status"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createVNode(Badge_default, {
														variant: "secondary",
														class: "font-mono text-xs"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(site.phpVersion ?? "—"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createVNode(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
														default: withCtx(() => [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createVNode("div", { class: "flex items-center gap-1" }, [createVNode(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }), createVNode("span", { class: "text-xs" }, toDisplayString(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB"), 1)])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden xl:table-cell" }, {
													default: withCtx(() => [site.lastBackupAt ? (openBlock(), createBlock(Badge_default, {
														key: 0,
														variant: "success",
														class: "text-xs"
													}, {
														default: withCtx(() => [createTextVNode(" ✓ Enabled ")]),
														_: 1
													})) : (openBlock(), createBlock(Badge_default, {
														key: 1,
														variant: "muted",
														class: "text-xs"
													}, {
														default: withCtx(() => [createTextVNode(" Disabled ")]),
														_: 1
													}))]),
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
																createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																	default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																	_: 1
																}, 8, ["onClick"]),
																createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																	default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																	_: 1
																}, 8, ["onClick"]),
																site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																	key: 0,
																	onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
																}, {
																	default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																	_: 1
																}, 8, ["onClick"])) : createCommentVNode("", true),
																createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																	default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																	_: 1
																}, 8, ["onClick"]),
																createVNode(DropdownMenuSeparator_default),
																site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																	key: 1,
																	onClick: ($event) => handleRestart(site.id)
																}, {
																	default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																	_: 1
																}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																	key: 2,
																	onClick: ($event) => handleRestart(site.id)
																}, {
																	default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																	_: 1
																}, 8, ["onClick"])),
																createVNode(DropdownMenuSeparator_default),
																createVNode(DropdownMenuItem_default, {
																	class: "text-destructive focus:text-destructive",
																	onClick: ($event) => openDelete(site.id, site.domain)
																}, {
																	default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Web Server")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("PHP")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("SSL")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Database")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden xl:table-cell" }, {
												default: withCtx(() => [createTextVNode("Backup")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredWebsites), (site) => {
										return openBlock(), createBlock("tr", {
											key: site.id,
											class: "hover:bg-muted/50 transition-colors"
										}, [
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }), createVNode("div", null, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(_component_NuxtLink, {
													to: `/websites/${site.id}`,
													class: "hover:underline"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(site.domain), 1)]),
													_: 2
												}, 1032, ["to"]), createVNode(_component_NuxtLink, {
													to: `https://${site.domain}`,
													target: "_blank",
													class: "text-muted-foreground hover:text-foreground",
													title: "Open website"
												}, {
													default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3 w-3" })]),
													_: 1
												}, 8, ["to"])]), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(formatBytes)(site.diskUsage)) + " · " + toDisplayString(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B") + " traffic ", 1)])])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(StatusBadge_default, { status: site.status }, null, 8, ["status"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createVNode(Badge_default, {
													variant: "secondary",
													class: "font-mono text-xs"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(site.phpVersion ?? "—"), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createVNode(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
													default: withCtx(() => [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createVNode("div", { class: "flex items-center gap-1" }, [createVNode(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }), createVNode("span", { class: "text-xs" }, toDisplayString(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB"), 1)])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden xl:table-cell" }, {
												default: withCtx(() => [site.lastBackupAt ? (openBlock(), createBlock(Badge_default, {
													key: 0,
													variant: "success",
													class: "text-xs"
												}, {
													default: withCtx(() => [createTextVNode(" ✓ Enabled ")]),
													_: 1
												})) : (openBlock(), createBlock(Badge_default, {
													key: 1,
													variant: "muted",
													class: "text-xs"
												}, {
													default: withCtx(() => [createTextVNode(" Disabled ")]),
													_: 1
												}))]),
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
															createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
																default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
																_: 1
															}, 8, ["onClick"]),
															createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
																default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
																_: 1
															}, 8, ["onClick"]),
															site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
																key: 0,
																onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
															}, {
																default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
																_: 1
															}, 8, ["onClick"])) : createCommentVNode("", true),
															createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
																default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
																_: 1
															}, 8, ["onClick"]),
															createVNode(DropdownMenuSeparator_default),
															site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
																key: 1,
																onClick: ($event) => handleRestart(site.id)
															}, {
																default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
																_: 1
															}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
																key: 2,
																onClick: ($event) => handleRestart(site.id)
															}, {
																default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
																_: 1
															}, 8, ["onClick"])),
															createVNode(DropdownMenuSeparator_default),
															createVNode(DropdownMenuItem_default, {
																class: "text-destructive focus:text-destructive",
																onClick: ($event) => openDelete(site.id, site.domain)
															}, {
																default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
											default: withCtx(() => [createTextVNode("Status")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("Web Server")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("PHP")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("SSL")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Database")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden xl:table-cell" }, {
											default: withCtx(() => [createTextVNode("Backup")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredWebsites), (site) => {
									return openBlock(), createBlock("tr", {
										key: site.id,
										class: "hover:bg-muted/50 transition-colors"
									}, [
										createVNode(TableCell_default, { class: "font-medium" }, {
											default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Globe), { class: "h-4 w-4 text-muted-foreground" }), createVNode("div", null, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(_component_NuxtLink, {
												to: `/websites/${site.id}`,
												class: "hover:underline"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(site.domain), 1)]),
												_: 2
											}, 1032, ["to"]), createVNode(_component_NuxtLink, {
												to: `https://${site.domain}`,
												target: "_blank",
												class: "text-muted-foreground hover:text-foreground",
												title: "Open website"
											}, {
												default: withCtx(() => [createVNode(unref(ExternalLink), { class: "h-3 w-3" })]),
												_: 1
											}, 8, ["to"])]), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(unref(formatBytes)(site.diskUsage)) + " · " + toDisplayString(site.monthlyTraffic ? unref(formatBytes)(site.monthlyTraffic) : "0 B") + " traffic ", 1)])])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(StatusBadge_default, { status: site.status }, null, 8, ["status"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createVNode(Badge_default, {
												variant: "secondary",
												class: "font-mono text-xs"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(site.webServer.toUpperCase()), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden md:table-cell font-mono text-sm" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(site.phpVersion ?? "—"), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createVNode(Badge_default, { variant: sslBadgeVariant(site.ssl) }, {
												default: withCtx(() => [createTextVNode(toDisplayString(site.ssl === "active" ? "SSL Active" : site.ssl.toUpperCase()), 1)]),
												_: 2
											}, 1032, ["variant"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createVNode("div", { class: "flex items-center gap-1" }, [createVNode(unref(Database), { class: "h-3.5 w-3.5 text-muted-foreground" }), createVNode("span", { class: "text-xs" }, toDisplayString(site.databaseId ? site.databaseId.replace("db-", "MySQL ") : "No DB"), 1)])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden xl:table-cell" }, {
											default: withCtx(() => [site.lastBackupAt ? (openBlock(), createBlock(Badge_default, {
												key: 0,
												variant: "success",
												class: "text-xs"
											}, {
												default: withCtx(() => [createTextVNode(" ✓ Enabled ")]),
												_: 1
											})) : (openBlock(), createBlock(Badge_default, {
												key: 1,
												variant: "muted",
												class: "text-xs"
											}, {
												default: withCtx(() => [createTextVNode(" Disabled ")]),
												_: 1
											}))]),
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
														createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/websites/${site.id}`) }, {
															default: withCtx(() => [createVNode(unref(Settings), { class: "mr-2 h-4 w-4" }), createTextVNode(" Settings ")]),
															_: 1
														}, 8, ["onClick"]),
														createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push(`/files?path=${site.rootPath}`) }, {
															default: withCtx(() => [createVNode(unref(FolderOpen), { class: "mr-2 h-4 w-4" }), createTextVNode(" Files ")]),
															_: 1
														}, 8, ["onClick"]),
														site.databaseId ? (openBlock(), createBlock(DropdownMenuItem_default, {
															key: 0,
															onClick: ($event) => _ctx.$router.push(`/databases/${site.databaseId}`)
														}, {
															default: withCtx(() => [createVNode(unref(Database), { class: "mr-2 h-4 w-4" }), createTextVNode(" Database ")]),
															_: 1
														}, 8, ["onClick"])) : createCommentVNode("", true),
														createVNode(DropdownMenuItem_default, { onClick: ($event) => _ctx.$router.push("/ssl") }, {
															default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "mr-2 h-4 w-4" }), createTextVNode(" SSL Certificate ")]),
															_: 1
														}, 8, ["onClick"]),
														createVNode(DropdownMenuSeparator_default),
														site.status === "running" ? (openBlock(), createBlock(DropdownMenuItem_default, {
															key: 1,
															onClick: ($event) => handleRestart(site.id)
														}, {
															default: withCtx(() => [createVNode(unref(Square), { class: "mr-2 h-4 w-4" }), createTextVNode(" Restart ")]),
															_: 1
														}, 8, ["onClick"])) : (openBlock(), createBlock(DropdownMenuItem_default, {
															key: 2,
															onClick: ($event) => handleRestart(site.id)
														}, {
															default: withCtx(() => [createVNode(unref(Play), { class: "mr-2 h-4 w-4" }), createTextVNode(" Start ")]),
															_: 1
														}, 8, ["onClick"])),
														createVNode(DropdownMenuSeparator_default),
														createVNode(DropdownMenuItem_default, {
															class: "text-destructive focus:text-destructive",
															onClick: ($event) => openDelete(site.id, site.domain)
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "mr-2 h-4 w-4" }), createTextVNode(" Delete ")]),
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
			_push(ssrRenderComponent(CreateSiteModal_default, {
				open: showCreate.value,
				"onUpdate:open": ($event) => showCreate.value = $event,
				onCreated: ($event) => unref(reload)()
			}, null, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: confirmDelete.value.open,
				"onUpdate:open": ($event) => confirmDelete.value.open = $event,
				title: `Delete website '${confirmDelete.value.domain}'?`,
				description: "This action cannot be undone. All website files and databases will be removed.",
				"confirm-label": "Delete",
				onConfirm: ($event) => handleDelete()
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/websites.vue
var _sfc_setup = websites_vue_vue_type_script_setup_true_lang_default.setup;
websites_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/websites.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var websites_default = websites_vue_vue_type_script_setup_true_lang_default;

export { websites_default as default };
//# sourceMappingURL=websites-BHvJ-zNp.mjs.map
