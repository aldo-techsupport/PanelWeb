import { N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes, t as timeAgo } from './format-CIbp2GHy.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { T as Tabs_default, a as TabsList_default, b as TabsTrigger_default } from './TabsTrigger-aCzTw8G6.mjs';
import { T as TabsContent_default } from './TabsContent-C8xuSSxc.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { w as websitesService, u as useWebsites } from './useWebsites-D1HvI7Up.mjs';
import { S as Switch_default } from './Switch-CR9_hUo9.mjs';
import { T as ToggleGroup_default, a as ToggleGroupItem_default } from './ToggleGroupItem-CAzqls5w.mjs';
import { defineComponent, ref, withCtx, unref, createVNode, createTextVNode, mergeProps, toDisplayString, openBlock, createBlock, resolveDynamicComponent, Fragment, renderList, createCommentVNode, withModifiers, withKeys, useSSRContext } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderVNode, ssrRenderClass } from 'vue/server-renderer';
import { ArrowLeft, Globe, RefreshCw, ExternalLink, Square, Play, Activity, FolderOpen, TerminalSquare, Database, ShieldCheck, FileClock, Upload, Plus, FileText, Download, Loader2, Trash2, Shield, Ban, CornerDownRight, ArrowRight, CalendarClock, Copy, Key, Save } from '@lucide/vue';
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
import './api-0DQVgFcn.mjs';

//#region app/components/websites/detail/OverviewTab.vue?vue&type=script&setup=true&lang.ts
var OverviewTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "OverviewTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const stats = ref({
			monthlyVisits: 18420,
			avgResponseMs: 182,
			bandwidthThisMonth: 6.1 * 1024 ** 3
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4" }, _attrs))}><div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "pb-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Monthly Visits`);
										else return [createTextVNode("Monthly Visits")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx(() => [createTextVNode("Monthly Visits")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Activity), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
									_push(`<span class="text-2xl font-semibold"${_scopeId}>${ssrInterpolate(stats.value.monthlyVisits.toLocaleString())}</span></div>`);
								} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Activity), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(stats.value.monthlyVisits.toLocaleString()), 1)])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "pb-2" }, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
							default: withCtx(() => [createTextVNode("Monthly Visits")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Activity), { class: "h-4 w-4 text-primary" }), createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(stats.value.monthlyVisits.toLocaleString()), 1)])]),
						_: 2
					}, 1024)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "pb-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Avg Response`);
										else return [createTextVNode("Avg Response")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx(() => [createTextVNode("Avg Response")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<span class="text-2xl font-semibold"${_scopeId}>${ssrInterpolate(stats.value.avgResponseMs)} ms</span>`);
								else return [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(stats.value.avgResponseMs) + " ms", 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "pb-2" }, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
							default: withCtx(() => [createTextVNode("Avg Response")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(stats.value.avgResponseMs) + " ms", 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "pb-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Bandwidth (month)`);
										else return [createTextVNode("Bandwidth (month)")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx(() => [createTextVNode("Bandwidth (month)")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<span class="text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(formatBytes)(stats.value.bandwidthThisMonth))}</span>`);
								else return [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.bandwidthThisMonth)), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "pb-2" }, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
							default: withCtx(() => [createTextVNode("Bandwidth (month)")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(stats.value.bandwidthThisMonth)), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "pb-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Disk Usage`);
										else return [createTextVNode("Disk Usage")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
									default: withCtx(() => [createTextVNode("Disk Usage")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<span class="text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(formatBytes)(__props.site.diskUsage))}</span>`);
								else return [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(__props.site.diskUsage)), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "pb-2" }, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "text-sm font-medium text-muted-foreground" }, {
							default: withCtx(() => [createTextVNode("Disk Usage")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("span", { class: "text-2xl font-semibold" }, toDisplayString(unref(formatBytes)(__props.site.diskUsage)), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid gap-4 lg:grid-cols-2">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Configuration`);
										else return [createTextVNode("Configuration")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Configuration")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Document root</span><code class="rounded bg-muted px-2 py-0.5 text-xs"${_scopeId}>${ssrInterpolate(__props.site.rootPath)}</code></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Web server</span><span class="font-medium capitalize"${_scopeId}>${ssrInterpolate(__props.site.webServer)}</span></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>PHP version</span><span class="font-medium"${_scopeId}>${ssrInterpolate(__props.site.phpVersion ?? "None")}</span></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Database</span><span class="font-medium"${_scopeId}>${ssrInterpolate(__props.site.databaseName ?? "Not linked")}</span></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>SSL certificate</span>`);
									_push(ssrRenderComponent(StatusBadge_default, { status: __props.site.ssl }, null, _parent, _scopeId));
									_push(`</div><div class="flex items-center justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Created</span><span${_scopeId}>${ssrInterpolate(new Date(__props.site.createdAt).toLocaleDateString())}</span></div>`);
								} else return [
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Document root"), createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(__props.site.rootPath), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Web server"), createVNode("span", { class: "font-medium capitalize" }, toDisplayString(__props.site.webServer), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "PHP version"), createVNode("span", { class: "font-medium" }, toDisplayString(__props.site.phpVersion ?? "None"), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Database"), createVNode("span", { class: "font-medium" }, toDisplayString(__props.site.databaseName ?? "Not linked"), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "SSL certificate"), createVNode(StatusBadge_default, { status: __props.site.ssl }, null, 8, ["status"])]),
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(__props.site.createdAt).toLocaleDateString()), 1)])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Configuration")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Document root"), createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(__props.site.rootPath), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Web server"), createVNode("span", { class: "font-medium capitalize" }, toDisplayString(__props.site.webServer), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "PHP version"), createVNode("span", { class: "font-medium" }, toDisplayString(__props.site.phpVersion ?? "None"), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Database"), createVNode("span", { class: "font-medium" }, toDisplayString(__props.site.databaseName ?? "Not linked"), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "SSL certificate"), createVNode(StatusBadge_default, { status: __props.site.ssl }, null, 8, ["status"])]),
							createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Created"), createVNode("span", null, toDisplayString(new Date(__props.site.createdAt).toLocaleDateString()), 1)])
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
										if (_push) _push(`Quick Actions`);
										else return [createTextVNode("Quick Actions")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Quick Actions")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "grid gap-2 sm:grid-cols-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(FolderOpen), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Open File Manager `);
											} else return [createVNode(unref(FolderOpen), { class: "h-4 w-4" }), createTextVNode(" Open File Manager ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(TerminalSquare), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` View Access Logs `);
											} else return [createVNode(unref(TerminalSquare), { class: "h-4 w-4" }), createTextVNode(" View Access Logs ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Database), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Manage Database `);
											} else return [createVNode(unref(Database), { class: "h-4 w-4" }), createTextVNode(" Manage Database ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` SSL Certificates `);
											} else return [createVNode(unref(ShieldCheck), { class: "h-4 w-4" }), createTextVNode(" SSL Certificates ")];
										}),
										_: 1
									}, _parent, _scopeId));
									if (__props.site.status === "running") _push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Square), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Stop Website `);
											} else return [createVNode(unref(Square), { class: "h-4 w-4" }), createTextVNode(" Stop Website ")];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(Button_default, {
										variant: "success",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Play), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Start Website `);
											} else return [createVNode(unref(Play), { class: "h-4 w-4" }), createTextVNode(" Start Website ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(FileClock), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Create Backup `);
											} else return [createVNode(unref(FileClock), { class: "h-4 w-4" }), createTextVNode(" Create Backup ")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(FolderOpen), { class: "h-4 w-4" }), createTextVNode(" Open File Manager ")]),
										_: 1
									}),
									createVNode(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(TerminalSquare), { class: "h-4 w-4" }), createTextVNode(" View Access Logs ")]),
										_: 1
									}),
									createVNode(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(Database), { class: "h-4 w-4" }), createTextVNode(" Manage Database ")]),
										_: 1
									}),
									createVNode(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-4 w-4" }), createTextVNode(" SSL Certificates ")]),
										_: 1
									}),
									__props.site.status === "running" ? (openBlock(), createBlock(Button_default, {
										key: 0,
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(Square), { class: "h-4 w-4" }), createTextVNode(" Stop Website ")]),
										_: 1
									})) : (openBlock(), createBlock(Button_default, {
										key: 1,
										variant: "success",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(Play), { class: "h-4 w-4" }), createTextVNode(" Start Website ")]),
										_: 1
									})),
									createVNode(Button_default, {
										variant: "outline",
										class: "justify-start"
									}, {
										default: withCtx(() => [createVNode(unref(FileClock), { class: "h-4 w-4" }), createTextVNode(" Create Backup ")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Quick Actions")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "grid gap-2 sm:grid-cols-2" }, {
						default: withCtx(() => [
							createVNode(Button_default, {
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(FolderOpen), { class: "h-4 w-4" }), createTextVNode(" Open File Manager ")]),
								_: 1
							}),
							createVNode(Button_default, {
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(TerminalSquare), { class: "h-4 w-4" }), createTextVNode(" View Access Logs ")]),
								_: 1
							}),
							createVNode(Button_default, {
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(Database), { class: "h-4 w-4" }), createTextVNode(" Manage Database ")]),
								_: 1
							}),
							createVNode(Button_default, {
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-4 w-4" }), createTextVNode(" SSL Certificates ")]),
								_: 1
							}),
							__props.site.status === "running" ? (openBlock(), createBlock(Button_default, {
								key: 0,
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(Square), { class: "h-4 w-4" }), createTextVNode(" Stop Website ")]),
								_: 1
							})) : (openBlock(), createBlock(Button_default, {
								key: 1,
								variant: "success",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(Play), { class: "h-4 w-4" }), createTextVNode(" Start Website ")]),
								_: 1
							})),
							createVNode(Button_default, {
								variant: "outline",
								class: "justify-start"
							}, {
								default: withCtx(() => [createVNode(unref(FileClock), { class: "h-4 w-4" }), createTextVNode(" Create Backup ")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/websites/detail/OverviewTab.vue
var _sfc_setup$10 = OverviewTab_vue_vue_type_script_setup_true_lang_default.setup;
OverviewTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/OverviewTab.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var OverviewTab_default = Object.assign(OverviewTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailOverviewTab" });
//#endregion
//#region app/components/websites/detail/FilesTab.vue?vue&type=script&setup=true&lang.ts
var FilesTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FilesTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const files = ref([
			{
				name: "index.php",
				type: "file",
				size: 412,
				modified: Date.now() - 108e5,
				permissions: "-rw-r--r--"
			},
			{
				name: "wp-config.php",
				type: "file",
				size: 3189,
				modified: Date.now() - 18144e5,
				permissions: "-rw-r--r--"
			},
			{
				name: ".htaccess",
				type: "file",
				size: 418,
				modified: Date.now() - 7776e6,
				permissions: "-rw-r--r--"
			},
			{
				name: "wp-content",
				type: "directory",
				size: 0,
				modified: Date.now() - 10368e5,
				permissions: "drwxr-xr-x"
			},
			{
				name: "wp-admin",
				type: "directory",
				size: 0,
				modified: Date.now() - 1728e7,
				permissions: "drwxr-xr-x"
			},
			{
				name: "wp-includes",
				type: "directory",
				size: 0,
				modified: Date.now() - 1728e7,
				permissions: "drwxr-xr-x"
			}
		]);
		function relativeTime(ts) {
			return timeAgo(new Date(ts).toISOString());
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Card_default, mergeProps({ class: "overflow-hidden p-0" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex items-center justify-between border-b p-4"${_scopeId}><div${_scopeId}><p class="text-sm font-medium"${_scopeId}>Document root</p><code class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(__props.site.rootPath)}</code></div><div class="flex gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Upload), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Upload `);
								} else return [createVNode(unref(Upload), { class: "h-4 w-4" }), createTextVNode(" Upload ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` New File `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" New File ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(FolderOpen), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` New Folder `);
								} else return [createVNode(unref(FolderOpen), { class: "h-4 w-4" }), createTextVNode(" New Folder ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></div><table class="w-full text-sm"${_scopeId}><thead${_scopeId}><tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground"${_scopeId}><th class="px-4 py-2.5 font-medium"${_scopeId}>Name</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Size</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Modified</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Permissions</th></tr></thead><tbody${_scopeId}><!--[-->`);
						ssrRenderList(files.value, (file) => {
							_push(`<tr class="border-b last:border-b-0 hover:bg-muted/50"${_scopeId}><td class="px-4 py-2.5"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
							ssrRenderVNode(_push, createVNode(resolveDynamicComponent(file.type === "directory" ? unref(FolderOpen) : unref(FileText)), { class: "h-4 w-4 text-muted-foreground" }, null), _parent, _scopeId);
							_push(`<span class="${ssrRenderClass(file.type === "directory" ? "font-medium" : "")}"${_scopeId}>${ssrInterpolate(file.name)}</span></div></td><td class="px-4 py-2.5 text-muted-foreground"${_scopeId}>${ssrInterpolate(file.type === "directory" ? "—" : unref(formatBytes)(file.size))}</td><td class="px-4 py-2.5 text-muted-foreground"${_scopeId}>${ssrInterpolate(relativeTime(file.modified))}</td><td class="px-4 py-2.5"${_scopeId}><code class="text-xs"${_scopeId}>${ssrInterpolate(file.permissions)}</code></td></tr>`);
						});
						_push(`<!--]--></tbody></table>`);
					} else return [createVNode("div", { class: "flex items-center justify-between border-b p-4" }, [createVNode("div", null, [createVNode("p", { class: "text-sm font-medium" }, "Document root"), createVNode("code", { class: "text-xs text-muted-foreground" }, toDisplayString(__props.site.rootPath), 1)]), createVNode("div", { class: "flex gap-2" }, [
						createVNode(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx(() => [createVNode(unref(Upload), { class: "h-4 w-4" }), createTextVNode(" Upload ")]),
							_: 1
						}),
						createVNode(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" New File ")]),
							_: 1
						}),
						createVNode(Button_default, {
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx(() => [createVNode(unref(FolderOpen), { class: "h-4 w-4" }), createTextVNode(" New Folder ")]),
							_: 1
						})
					])]), createVNode("table", { class: "w-full text-sm" }, [createVNode("thead", null, [createVNode("tr", { class: "border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground" }, [
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Name"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Size"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Modified"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Permissions")
					])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(files.value, (file) => {
						return openBlock(), createBlock("tr", {
							key: file.name,
							class: "border-b last:border-b-0 hover:bg-muted/50"
						}, [
							createVNode("td", { class: "px-4 py-2.5" }, [createVNode("div", { class: "flex items-center gap-2" }, [(openBlock(), createBlock(resolveDynamicComponent(file.type === "directory" ? unref(FolderOpen) : unref(FileText)), { class: "h-4 w-4 text-muted-foreground" })), createVNode("span", { class: file.type === "directory" ? "font-medium" : "" }, toDisplayString(file.name), 3)])]),
							createVNode("td", { class: "px-4 py-2.5 text-muted-foreground" }, toDisplayString(file.type === "directory" ? "—" : unref(formatBytes)(file.size)), 1),
							createVNode("td", { class: "px-4 py-2.5 text-muted-foreground" }, toDisplayString(relativeTime(file.modified)), 1),
							createVNode("td", { class: "px-4 py-2.5" }, [createVNode("code", { class: "text-xs" }, toDisplayString(file.permissions), 1)])
						]);
					}), 128))])])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/websites/detail/FilesTab.vue
var _sfc_setup$9 = FilesTab_vue_vue_type_script_setup_true_lang_default.setup;
FilesTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/FilesTab.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var FilesTab_default = Object.assign(FilesTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailFilesTab" });
//#endregion
//#region app/components/websites/detail/LogsTab.vue?vue&type=script&setup=true&lang.ts
var LogsTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LogsTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const logType = ref("access");
		ref("");
		const accessLogs = ref([
			{
				ip: "192.168.1.24",
				time: "12/Jan/2026:09:14:02",
				method: "GET",
				path: "/",
				status: 200,
				bytes: 6124,
				agent: "Mozilla/5.0"
			},
			{
				ip: "192.168.1.24",
				time: "12/Jan/2026:09:14:03",
				method: "GET",
				path: "/assets/app.js",
				status: 200,
				bytes: 219136,
				agent: "Mozilla/5.0"
			},
			{
				ip: "203.0.113.7",
				time: "12/Jan/2026:09:14:22",
				method: "GET",
				path: "/wp-login.php",
				status: 404,
				bytes: 162,
				agent: "curl/8.5.0"
			},
			{
				ip: "198.51.100.33",
				time: "12/Jan/2026:09:15:10",
				method: "GET",
				path: "/blog/hello-world",
				status: 200,
				bytes: 14388,
				agent: "Googlebot/2.1"
			},
			{
				ip: "192.168.1.24",
				time: "12/Jan/2026:09:15:41",
				method: "POST",
				path: "/api/contact",
				status: 201,
				bytes: 42,
				agent: "Mozilla/5.0"
			}
		]);
		const errorLogs = ref([
			{
				time: "2026/01/12 08:41:56",
				level: "error",
				message: "open() \"/favicon.ico\" failed (2: No such file or directory)"
			},
			{
				time: "2026/01/12 09:14:22",
				level: "error",
				message: "FastCGI sent in stderr: \"Primary script unknown\""
			},
			{
				time: "2026/01/12 08:02:11",
				level: "warn",
				message: "an upstream response is buffered"
			}
		]);
		const statusColor = (status) => {
			if (status >= 500) return "destructive";
			if (status >= 400) return "warning";
			if (status >= 300) return "info";
			return "success";
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Card_default, mergeProps({ class: "overflow-hidden p-0" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}>`);
						_push(ssrRenderComponent(ToggleGroup_default, {
							modelValue: logType.value,
							"onUpdate:modelValue": ($event) => logType.value = $event,
							type: "single"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(ToggleGroupItem_default, { value: "access" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Access Log`);
											else return [createTextVNode("Access Log")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(ToggleGroupItem_default, { value: "error" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Error Log`);
											else return [createTextVNode("Error Log")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(ToggleGroupItem_default, { value: "access" }, {
									default: withCtx(() => [createTextVNode("Access Log")]),
									_: 1
								}), createVNode(ToggleGroupItem_default, { value: "error" }, {
									default: withCtx(() => [createTextVNode("Error Log")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="flex gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm"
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
							variant: "outline",
							size: "sm"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Download), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Download `);
								} else return [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Download ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></div>`);
						if (logType.value === "access") {
							_push(`<div class="overflow-x-auto scrollbar-thin"${_scopeId}><table class="w-full text-sm"${_scopeId}><thead${_scopeId}><tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground"${_scopeId}><th class="px-4 py-2.5 font-medium"${_scopeId}>IP</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Time</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Method</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Path</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Status</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Size</th></tr></thead><tbody${_scopeId}><!--[-->`);
							ssrRenderList(accessLogs.value, (log, i) => {
								_push(`<tr class="border-b last:border-b-0 hover:bg-muted/50"${_scopeId}><td class="px-4 py-2 font-mono text-xs"${_scopeId}>${ssrInterpolate(log.ip)}</td><td class="px-4 py-2 text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(log.time)}</td><td class="px-4 py-2"${_scopeId}>`);
								_push(ssrRenderComponent(Badge_default, { variant: "outline" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(log.method)}`);
										else return [createTextVNode(toDisplayString(log.method), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</td><td class="px-4 py-2 font-mono text-xs"${_scopeId}>${ssrInterpolate(log.path)}</td><td class="px-4 py-2"${_scopeId}>`);
								_push(ssrRenderComponent(Badge_default, { variant: statusColor(log.status) }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(log.status)}`);
										else return [createTextVNode(toDisplayString(log.status), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</td><td class="px-4 py-2 text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.formatBytes(log.bytes))}</td></tr>`);
							});
							_push(`<!--]--></tbody></table></div>`);
						} else {
							_push(`<div class="overflow-x-auto scrollbar-thin"${_scopeId}><table class="w-full text-sm"${_scopeId}><thead${_scopeId}><tr class="border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground"${_scopeId}><th class="px-4 py-2.5 font-medium"${_scopeId}>Time</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Level</th><th class="px-4 py-2.5 font-medium"${_scopeId}>Message</th></tr></thead><tbody${_scopeId}><!--[-->`);
							ssrRenderList(errorLogs.value, (log, i) => {
								_push(`<tr class="border-b last:border-b-0 hover:bg-muted/50"${_scopeId}><td class="px-4 py-2 text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(log.time)}</td><td class="px-4 py-2"${_scopeId}>`);
								_push(ssrRenderComponent(Badge_default, { variant: log.level === "error" ? "destructive" : "warning" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(log.level)}`);
										else return [createTextVNode(toDisplayString(log.level), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</td><td class="px-4 py-2 font-mono text-xs"${_scopeId}>${ssrInterpolate(log.message)}</td></tr>`);
							});
							_push(`<!--]--></tbody></table></div>`);
						}
					} else return [createVNode("div", { class: "flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between" }, [createVNode(ToggleGroup_default, {
						modelValue: logType.value,
						"onUpdate:modelValue": ($event) => logType.value = $event,
						type: "single"
					}, {
						default: withCtx(() => [createVNode(ToggleGroupItem_default, { value: "access" }, {
							default: withCtx(() => [createTextVNode("Access Log")]),
							_: 1
						}), createVNode(ToggleGroupItem_default, { value: "error" }, {
							default: withCtx(() => [createTextVNode("Error Log")]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue", "onUpdate:modelValue"]), createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
						variant: "outline",
						size: "sm"
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}), createVNode(Button_default, {
						variant: "outline",
						size: "sm"
					}, {
						default: withCtx(() => [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Download ")]),
						_: 1
					})])]), logType.value === "access" ? (openBlock(), createBlock("div", {
						key: 0,
						class: "overflow-x-auto scrollbar-thin"
					}, [createVNode("table", { class: "w-full text-sm" }, [createVNode("thead", null, [createVNode("tr", { class: "border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground" }, [
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "IP"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Time"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Method"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Path"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Status"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Size")
					])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(accessLogs.value, (log, i) => {
						return openBlock(), createBlock("tr", {
							key: i,
							class: "border-b last:border-b-0 hover:bg-muted/50"
						}, [
							createVNode("td", { class: "px-4 py-2 font-mono text-xs" }, toDisplayString(log.ip), 1),
							createVNode("td", { class: "px-4 py-2 text-xs text-muted-foreground" }, toDisplayString(log.time), 1),
							createVNode("td", { class: "px-4 py-2" }, [createVNode(Badge_default, { variant: "outline" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(log.method), 1)]),
								_: 2
							}, 1024)]),
							createVNode("td", { class: "px-4 py-2 font-mono text-xs" }, toDisplayString(log.path), 1),
							createVNode("td", { class: "px-4 py-2" }, [createVNode(Badge_default, { variant: statusColor(log.status) }, {
								default: withCtx(() => [createTextVNode(toDisplayString(log.status), 1)]),
								_: 2
							}, 1032, ["variant"])]),
							createVNode("td", { class: "px-4 py-2 text-xs text-muted-foreground" }, toDisplayString(_ctx.formatBytes(log.bytes)), 1)
						]);
					}), 128))])])])) : (openBlock(), createBlock("div", {
						key: 1,
						class: "overflow-x-auto scrollbar-thin"
					}, [createVNode("table", { class: "w-full text-sm" }, [createVNode("thead", null, [createVNode("tr", { class: "border-b bg-muted/30 text-left text-xs uppercase tracking-wider text-muted-foreground" }, [
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Time"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Level"),
						createVNode("th", { class: "px-4 py-2.5 font-medium" }, "Message")
					])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(errorLogs.value, (log, i) => {
						return openBlock(), createBlock("tr", {
							key: i,
							class: "border-b last:border-b-0 hover:bg-muted/50"
						}, [
							createVNode("td", { class: "px-4 py-2 text-xs text-muted-foreground" }, toDisplayString(log.time), 1),
							createVNode("td", { class: "px-4 py-2" }, [createVNode(Badge_default, { variant: log.level === "error" ? "destructive" : "warning" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(log.level), 1)]),
								_: 2
							}, 1032, ["variant"])]),
							createVNode("td", { class: "px-4 py-2 font-mono text-xs" }, toDisplayString(log.message), 1)
						]);
					}), 128))])])]))];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/websites/detail/LogsTab.vue
var _sfc_setup$8 = LogsTab_vue_vue_type_script_setup_true_lang_default.setup;
LogsTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/LogsTab.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var LogsTab_default = Object.assign(LogsTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailLogsTab" });
//#endregion
//#region app/components/websites/detail/PhpTab.vue?vue&type=script&setup=true&lang.ts
var PhpTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PhpTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const phpVersion = ref(__props.site.phpVersion ?? "8.3");
		const settings = ref({
			upload_max_filesize: "64M",
			post_max_size: "64M",
			max_execution_time: "300",
			memory_limit: "256M"
		});
		const saving = ref(false);
		async function save() {
			saving.value = true;
			await new Promise((r) => setTimeout(r, 900));
			saving.value = false;
			toast.success("PHP settings saved and FPM reloaded");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4 lg:grid-cols-2" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`PHP Version`);
										else return [createTextVNode("PHP Version")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("PHP Version")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Select the PHP runtime for this website`);
											else return [createTextVNode("Select the PHP runtime for this website")];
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
														if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "Select PHP version" }, null, _parent, _scopeId));
														else return [createVNode(SelectValue_default, { placeholder: "Select PHP version" })];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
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
														} else return [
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
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, null, {
												default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select PHP version" })]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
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
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<p class="text-xs text-muted-foreground"${_scopeId}> Changing the PHP version restarts the site&#39;s FPM pool automatically. </p>`);
								} else return [
									createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Select the PHP runtime for this website")]),
										_: 1
									}),
									createVNode(Select_default, {
										modelValue: phpVersion.value,
										"onUpdate:modelValue": ($event) => phpVersion.value = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select PHP version" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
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
												})
											]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("p", { class: "text-xs text-muted-foreground" }, " Changing the PHP version restarts the site's FPM pool automatically. ")
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("PHP Version")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3" }, {
						default: withCtx(() => [
							createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Select the PHP runtime for this website")]),
								_: 1
							}),
							createVNode(Select_default, {
								modelValue: phpVersion.value,
								"onUpdate:modelValue": ($event) => phpVersion.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Select PHP version" })]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [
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
										})
									]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"]),
							createVNode("p", { class: "text-xs text-muted-foreground" }, " Changing the PHP version restarts the site's FPM pool automatically. ")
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
										if (_push) _push(`Runtime Settings`);
										else return [createTextVNode("Runtime Settings")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Runtime Settings")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="grid gap-4"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "upload" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`upload_max_filesize`);
											else return [createTextVNode("upload_max_filesize")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "upload",
										modelValue: settings.value.upload_max_filesize,
										"onUpdate:modelValue": ($event) => settings.value.upload_max_filesize = $event
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "post" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`post_max_size`);
											else return [createTextVNode("post_max_size")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "post",
										modelValue: settings.value.post_max_size,
										"onUpdate:modelValue": ($event) => settings.value.post_max_size = $event
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "exec" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`max_execution_time (seconds)`);
											else return [createTextVNode("max_execution_time (seconds)")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "exec",
										modelValue: settings.value.max_execution_time,
										"onUpdate:modelValue": ($event) => settings.value.max_execution_time = $event
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "mem" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`memory_limit`);
											else return [createTextVNode("memory_limit")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "mem",
										modelValue: settings.value.memory_limit,
										"onUpdate:modelValue": ($event) => settings.value.memory_limit = $event
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, {
										type: "submit",
										disabled: saving.value
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (saving.value) _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(` ${ssrInterpolate(saving.value ? "Saving…" : "Save Settings")}`);
											} else return [saving.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Settings"), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</form>`);
								} else return [createVNode("form", {
									class: "grid gap-4",
									onSubmit: withModifiers(save, ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "upload" }, {
										default: withCtx(() => [createTextVNode("upload_max_filesize")]),
										_: 1
									}), createVNode(Input_default, {
										id: "upload",
										modelValue: settings.value.upload_max_filesize,
										"onUpdate:modelValue": ($event) => settings.value.upload_max_filesize = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "post" }, {
										default: withCtx(() => [createTextVNode("post_max_size")]),
										_: 1
									}), createVNode(Input_default, {
										id: "post",
										modelValue: settings.value.post_max_size,
										"onUpdate:modelValue": ($event) => settings.value.post_max_size = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "exec" }, {
										default: withCtx(() => [createTextVNode("max_execution_time (seconds)")]),
										_: 1
									}), createVNode(Input_default, {
										id: "exec",
										modelValue: settings.value.max_execution_time,
										"onUpdate:modelValue": ($event) => settings.value.max_execution_time = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "mem" }, {
										default: withCtx(() => [createTextVNode("memory_limit")]),
										_: 1
									}), createVNode(Input_default, {
										id: "mem",
										modelValue: settings.value.memory_limit,
										"onUpdate:modelValue": ($event) => settings.value.memory_limit = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode(Button_default, {
										type: "submit",
										disabled: saving.value
									}, {
										default: withCtx(() => [saving.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "h-4 w-4 animate-spin"
										})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Settings"), 1)]),
										_: 1
									}, 8, ["disabled"])
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Runtime Settings")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("form", {
							class: "grid gap-4",
							onSubmit: withModifiers(save, ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "upload" }, {
								default: withCtx(() => [createTextVNode("upload_max_filesize")]),
								_: 1
							}), createVNode(Input_default, {
								id: "upload",
								modelValue: settings.value.upload_max_filesize,
								"onUpdate:modelValue": ($event) => settings.value.upload_max_filesize = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "post" }, {
								default: withCtx(() => [createTextVNode("post_max_size")]),
								_: 1
							}), createVNode(Input_default, {
								id: "post",
								modelValue: settings.value.post_max_size,
								"onUpdate:modelValue": ($event) => settings.value.post_max_size = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "exec" }, {
								default: withCtx(() => [createTextVNode("max_execution_time (seconds)")]),
								_: 1
							}), createVNode(Input_default, {
								id: "exec",
								modelValue: settings.value.max_execution_time,
								"onUpdate:modelValue": ($event) => settings.value.max_execution_time = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "mem" }, {
								default: withCtx(() => [createTextVNode("memory_limit")]),
								_: 1
							}), createVNode(Input_default, {
								id: "mem",
								modelValue: settings.value.memory_limit,
								"onUpdate:modelValue": ($event) => settings.value.memory_limit = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(Button_default, {
								type: "submit",
								disabled: saving.value
							}, {
								default: withCtx(() => [saving.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "h-4 w-4 animate-spin"
								})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Settings"), 1)]),
								_: 1
							}, 8, ["disabled"])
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
//#region app/components/websites/detail/PhpTab.vue
var _sfc_setup$7 = PhpTab_vue_vue_type_script_setup_true_lang_default.setup;
PhpTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/PhpTab.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var PhpTab_default = Object.assign(PhpTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailPhpTab" });
//#endregion
//#region app/composables/useConfirm.ts
function useConfirm() {
	const isOpen = ref(false);
	const options = ref(null);
	function open(opts) {
		options.value = opts;
		isOpen.value = true;
	}
	function close() {
		options.value = null;
		isOpen.value = false;
	}
	function handleConfirm() {
		if (!options.value) return;
		options.value.onConfirm();
		close();
	}
	return {
		isOpen,
		options,
		open,
		close,
		handleConfirm
	};
}
//#endregion
//#region app/components/websites/detail/SslTab.vue?vue&type=script&setup=true&lang.ts
var SslTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SslTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const props = __props;
		const cert = ref({
			issuer: "Let's Encrypt",
			domain: props.site.domain,
			expiresAt: Date.now() + 63936e5,
			autoRenew: true,
			status: props.site.ssl
		});
		const renewing = ref(false);
		const confirmDelete = useConfirm();
		async function renew() {
			renewing.value = true;
			await new Promise((r) => setTimeout(r, 1500));
			cert.value.expiresAt = Date.now() + 7776e6;
			renewing.value = false;
			toast.success("SSL certificate renewed for 90 days");
		}
		function daysUntilExpiry() {
			return Math.max(0, Math.floor((cert.value.expiresAt - Date.now()) / 864e5));
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="grid gap-4 lg:grid-cols-2">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(ShieldCheck), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Certificate `);
										} else return [createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-primary" }), createTextVNode(" Certificate ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-primary" }), createTextVNode(" Certificate ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Domain</span><span class="font-medium"${_scopeId}>${ssrInterpolate(cert.value.domain)}</span></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Issuer</span><span${_scopeId}>${ssrInterpolate(cert.value.issuer)}</span></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Status</span>`);
									_push(ssrRenderComponent(StatusBadge_default, { status: cert.value.status }, null, _parent, _scopeId));
									_push(`</div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Expires in</span><span class="${ssrRenderClass(daysUntilExpiry() < 30 ? "text-warning" : "")}"${_scopeId}>${ssrInterpolate(daysUntilExpiry())} days </span></div>`);
									_push(ssrRenderComponent(Button_default, {
										class: "w-full",
										disabled: renewing.value,
										onClick: renew
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (renewing.value) _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` ${ssrInterpolate(renewing.value ? "Renewing…" : "Renew Certificate")}`);
											} else return [renewing.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(RefreshCw), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" " + toDisplayString(renewing.value ? "Renewing…" : "Renew Certificate"), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Domain"), createVNode("span", { class: "font-medium" }, toDisplayString(cert.value.domain), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Issuer"), createVNode("span", null, toDisplayString(cert.value.issuer), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: cert.value.status }, null, 8, ["status"])]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Expires in"), createVNode("span", { class: daysUntilExpiry() < 30 ? "text-warning" : "" }, toDisplayString(daysUntilExpiry()) + " days ", 3)]),
									createVNode(Button_default, {
										class: "w-full",
										disabled: renewing.value,
										onClick: renew
									}, {
										default: withCtx(() => [renewing.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "h-4 w-4 animate-spin"
										})) : (openBlock(), createBlock(unref(RefreshCw), {
											key: 1,
											class: "h-4 w-4"
										})), createTextVNode(" " + toDisplayString(renewing.value ? "Renewing…" : "Renew Certificate"), 1)]),
										_: 1
									}, 8, ["disabled"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(ShieldCheck), { class: "h-4 w-4 text-primary" }), createTextVNode(" Certificate ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Domain"), createVNode("span", { class: "font-medium" }, toDisplayString(cert.value.domain), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Issuer"), createVNode("span", null, toDisplayString(cert.value.issuer), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Status"), createVNode(StatusBadge_default, { status: cert.value.status }, null, 8, ["status"])]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Expires in"), createVNode("span", { class: daysUntilExpiry() < 30 ? "text-warning" : "" }, toDisplayString(daysUntilExpiry()) + " days ", 3)]),
							createVNode(Button_default, {
								class: "w-full",
								disabled: renewing.value,
								onClick: renew
							}, {
								default: withCtx(() => [renewing.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "h-4 w-4 animate-spin"
								})) : (openBlock(), createBlock(unref(RefreshCw), {
									key: 1,
									class: "h-4 w-4"
								})), createTextVNode(" " + toDisplayString(renewing.value ? "Renewing…" : "Renew Certificate"), 1)]),
								_: 1
							}, 8, ["disabled"])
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
										if (_push) _push(`Auto Renewal`);
										else return [createTextVNode("Auto Renewal")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Auto Renewal")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between rounded-md border p-3"${_scopeId}><div${_scopeId}><p class="font-medium"${_scopeId}>Automatic renewal</p><p class="text-xs text-muted-foreground"${_scopeId}>Renew this certificate before it expires</p></div>`);
									_push(ssrRenderComponent(Switch_default, {
										checked: cert.value.autoRenew,
										"onUpdate:checked": [($event) => cert.value.autoRenew = $event, ($event) => unref(toast).success("Auto renewal " + ($event ? "enabled" : "disabled"))]
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "destructive",
										class: "w-full",
										onClick: ($event) => unref(confirmDelete).open({
											title: "Delete SSL certificate",
											description: "This will remove the certificate and disable HTTPS.",
											confirmText: "Delete",
											onConfirm: () => unref(toast).success("Certificate deleted")
										})
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Delete Certificate `);
											} else return [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Delete Certificate ")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Automatic renewal"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Renew this certificate before it expires")]), createVNode(Switch_default, {
									checked: cert.value.autoRenew,
									"onUpdate:checked": [($event) => cert.value.autoRenew = $event, ($event) => unref(toast).success("Auto renewal " + ($event ? "enabled" : "disabled"))]
								}, null, 8, ["checked", "onUpdate:checked"])]), createVNode(Button_default, {
									variant: "destructive",
									class: "w-full",
									onClick: ($event) => unref(confirmDelete).open({
										title: "Delete SSL certificate",
										description: "This will remove the certificate and disable HTTPS.",
										confirmText: "Delete",
										onConfirm: () => unref(toast).success("Certificate deleted")
									})
								}, {
									default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Delete Certificate ")]),
									_: 1
								}, 8, ["onClick"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Auto Renewal")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Automatic renewal"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Renew this certificate before it expires")]), createVNode(Switch_default, {
							checked: cert.value.autoRenew,
							"onUpdate:checked": [($event) => cert.value.autoRenew = $event, ($event) => unref(toast).success("Auto renewal " + ($event ? "enabled" : "disabled"))]
						}, null, 8, ["checked", "onUpdate:checked"])]), createVNode(Button_default, {
							variant: "destructive",
							class: "w-full",
							onClick: ($event) => unref(confirmDelete).open({
								title: "Delete SSL certificate",
								description: "This will remove the certificate and disable HTTPS.",
								confirmText: "Delete",
								onConfirm: () => unref(toast).success("Certificate deleted")
							})
						}, {
							default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Delete Certificate ")]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: unref(confirmDelete).isOpen,
				title: unref(confirmDelete).options?.title,
				description: unref(confirmDelete).options?.description,
				"confirm-text": unref(confirmDelete).options?.confirmText,
				"cancel-text": "Cancel",
				onCancel: unref(confirmDelete).close,
				onConfirm: unref(confirmDelete).handleConfirm
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
//#endregion
//#region app/components/websites/detail/SslTab.vue
var _sfc_setup$6 = SslTab_vue_vue_type_script_setup_true_lang_default.setup;
SslTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/SslTab.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var SslTab_default = Object.assign(SslTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailSslTab" });
//#endregion
//#region app/components/websites/detail/SecurityTab.vue?vue&type=script&setup=true&lang.ts
var SecurityTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SecurityTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const passwordProtection = ref(false);
		const basicAuthUser = ref("");
		const basicAuthPass = ref("");
		const blockedIps = ref([{
			ip: "203.0.113.42",
			reason: "Repeated failed login attempts",
			blockedAt: "2h ago"
		}, {
			ip: "198.51.100.99",
			reason: "SQL injection attempts",
			blockedAt: "1d ago"
		}]);
		const newIp = ref("");
		function blockIp() {
			if (!newIp.value.trim()) return;
			blockedIps.value.unshift({
				ip: newIp.value.trim(),
				reason: "Manual block",
				blockedAt: "just now"
			});
			toast.success(`Blocked ${newIp.value}`);
			newIp.value = "";
		}
		function unblockIp(ip) {
			blockedIps.value = blockedIps.value.filter((b) => b.ip !== ip);
			toast.success(`Unblocked ${ip}`);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4 lg:grid-cols-2" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Shield), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Password Protection `);
										} else return [createVNode(unref(Shield), { class: "h-4 w-4 text-primary" }), createTextVNode(" Password Protection ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(Shield), { class: "h-4 w-4 text-primary" }), createTextVNode(" Password Protection ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between rounded-md border p-3"${_scopeId}><div${_scopeId}><p class="font-medium"${_scopeId}>Enable protection</p><p class="text-xs text-muted-foreground"${_scopeId}>Require HTTP basic auth for this site</p></div>`);
									_push(ssrRenderComponent(Switch_default, {
										checked: passwordProtection.value,
										"onUpdate:checked": ($event) => passwordProtection.value = $event
									}, null, _parent, _scopeId));
									_push(`</div>`);
									if (passwordProtection.value) {
										_push(`<!--[--><div class="grid gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, { for: "auth-user" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Username`);
												else return [createTextVNode("Username")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											id: "auth-user",
											modelValue: basicAuthUser.value,
											"onUpdate:modelValue": ($event) => basicAuthUser.value = $event,
											placeholder: "admin"
										}, null, _parent, _scopeId));
										_push(`</div><div class="grid gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Label_default, { for: "auth-pass" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Password`);
												else return [createTextVNode("Password")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Input_default, {
											id: "auth-pass",
											modelValue: basicAuthPass.value,
											"onUpdate:modelValue": ($event) => basicAuthPass.value = $event,
											type: "password",
											placeholder: "••••••••"
										}, null, _parent, _scopeId));
										_push(`</div>`);
										_push(ssrRenderComponent(Button_default, {
											size: "sm",
											onClick: ($event) => unref(toast).success("Password protection enabled")
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(` Save Protection `);
												else return [createTextVNode(" Save Protection ")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`<!--]-->`);
									} else _push(`<!---->`);
								} else return [createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Enable protection"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Require HTTP basic auth for this site")]), createVNode(Switch_default, {
									checked: passwordProtection.value,
									"onUpdate:checked": ($event) => passwordProtection.value = $event
								}, null, 8, ["checked", "onUpdate:checked"])]), passwordProtection.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "auth-user" }, {
										default: withCtx(() => [createTextVNode("Username")]),
										_: 1
									}), createVNode(Input_default, {
										id: "auth-user",
										modelValue: basicAuthUser.value,
										"onUpdate:modelValue": ($event) => basicAuthUser.value = $event,
										placeholder: "admin"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "auth-pass" }, {
										default: withCtx(() => [createTextVNode("Password")]),
										_: 1
									}), createVNode(Input_default, {
										id: "auth-pass",
										modelValue: basicAuthPass.value,
										"onUpdate:modelValue": ($event) => basicAuthPass.value = $event,
										type: "password",
										placeholder: "••••••••"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode(Button_default, {
										size: "sm",
										onClick: ($event) => unref(toast).success("Password protection enabled")
									}, {
										default: withCtx(() => [createTextVNode(" Save Protection ")]),
										_: 1
									}, 8, ["onClick"])
								], 64)) : createCommentVNode("", true)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(Shield), { class: "h-4 w-4 text-primary" }), createTextVNode(" Password Protection ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between rounded-md border p-3" }, [createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Enable protection"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Require HTTP basic auth for this site")]), createVNode(Switch_default, {
							checked: passwordProtection.value,
							"onUpdate:checked": ($event) => passwordProtection.value = $event
						}, null, 8, ["checked", "onUpdate:checked"])]), passwordProtection.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "auth-user" }, {
								default: withCtx(() => [createTextVNode("Username")]),
								_: 1
							}), createVNode(Input_default, {
								id: "auth-user",
								modelValue: basicAuthUser.value,
								"onUpdate:modelValue": ($event) => basicAuthUser.value = $event,
								placeholder: "admin"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "auth-pass" }, {
								default: withCtx(() => [createTextVNode("Password")]),
								_: 1
							}), createVNode(Input_default, {
								id: "auth-pass",
								modelValue: basicAuthPass.value,
								"onUpdate:modelValue": ($event) => basicAuthPass.value = $event,
								type: "password",
								placeholder: "••••••••"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(Button_default, {
								size: "sm",
								onClick: ($event) => unref(toast).success("Password protection enabled")
							}, {
								default: withCtx(() => [createTextVNode(" Save Protection ")]),
								_: 1
							}, 8, ["onClick"])
						], 64)) : createCommentVNode("", true)]),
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
											_push(ssrRenderComponent(unref(Ban), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Blocked IP Addresses `);
										} else return [createVNode(unref(Ban), { class: "h-4 w-4 text-primary" }), createTextVNode(" Blocked IP Addresses ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(Ban), { class: "h-4 w-4 text-primary" }), createTextVNode(" Blocked IP Addresses ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Input_default, {
										modelValue: newIp.value,
										"onUpdate:modelValue": ($event) => newIp.value = $event,
										placeholder: "e.g. 203.0.113.5",
										class: "flex-1",
										onKeyup: blockIp
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										onClick: blockIp
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Block `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Block ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									if (blockedIps.value.length === 0) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"${_scopeId}> No blocked IP addresses. </div>`);
									else _push(`<!---->`);
									_push(`<!--[-->`);
									ssrRenderList(blockedIps.value, (blocked) => {
										_push(`<div class="flex items-center justify-between rounded-md border p-3"${_scopeId}><div${_scopeId}><p class="font-mono text-sm"${_scopeId}>${ssrInterpolate(blocked.ip)}</p><p class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(blocked.reason)} · ${ssrInterpolate(blocked.blockedAt)}</p></div>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => unblockIp(blocked.ip)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Trash2), { class: "h-4 w-4" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div>`);
									});
									_push(`<!--]-->`);
								} else return [
									createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
										modelValue: newIp.value,
										"onUpdate:modelValue": ($event) => newIp.value = $event,
										placeholder: "e.g. 203.0.113.5",
										class: "flex-1",
										onKeyup: withKeys(blockIp, ["enter"])
									}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
										variant: "outline",
										onClick: blockIp
									}, {
										default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Block ")]),
										_: 1
									})]),
									blockedIps.value.length === 0 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
									}, " No blocked IP addresses. ")) : createCommentVNode("", true),
									(openBlock(true), createBlock(Fragment, null, renderList(blockedIps.value, (blocked) => {
										return openBlock(), createBlock("div", {
											key: blocked.ip,
											class: "flex items-center justify-between rounded-md border p-3"
										}, [createVNode("div", null, [createVNode("p", { class: "font-mono text-sm" }, toDisplayString(blocked.ip), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(blocked.reason) + " · " + toDisplayString(blocked.blockedAt), 1)]), createVNode(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => unblockIp(blocked.ip)
										}, {
											default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
											_: 1
										}, 8, ["onClick"])]);
									}), 128))
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(Ban), { class: "h-4 w-4 text-primary" }), createTextVNode(" Blocked IP Addresses ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-4" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex gap-2" }, [createVNode(Input_default, {
								modelValue: newIp.value,
								"onUpdate:modelValue": ($event) => newIp.value = $event,
								placeholder: "e.g. 203.0.113.5",
								class: "flex-1",
								onKeyup: withKeys(blockIp, ["enter"])
							}, null, 8, ["modelValue", "onUpdate:modelValue"]), createVNode(Button_default, {
								variant: "outline",
								onClick: blockIp
							}, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Block ")]),
								_: 1
							})]),
							blockedIps.value.length === 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
							}, " No blocked IP addresses. ")) : createCommentVNode("", true),
							(openBlock(true), createBlock(Fragment, null, renderList(blockedIps.value, (blocked) => {
								return openBlock(), createBlock("div", {
									key: blocked.ip,
									class: "flex items-center justify-between rounded-md border p-3"
								}, [createVNode("div", null, [createVNode("p", { class: "font-mono text-sm" }, toDisplayString(blocked.ip), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(blocked.reason) + " · " + toDisplayString(blocked.blockedAt), 1)]), createVNode(Button_default, {
									variant: "ghost",
									size: "icon-sm",
									onClick: ($event) => unblockIp(blocked.ip)
								}, {
									default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
									_: 1
								}, 8, ["onClick"])]);
							}), 128))
						]),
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
//#region app/components/websites/detail/SecurityTab.vue
var _sfc_setup$5 = SecurityTab_vue_vue_type_script_setup_true_lang_default.setup;
SecurityTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/SecurityTab.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SecurityTab_default = Object.assign(SecurityTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailSecurityTab" });
//#endregion
//#region app/components/websites/detail/RedirectsTab.vue?vue&type=script&setup=true&lang.ts
var RedirectsTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RedirectsTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const redirects = ref([{
			id: 1,
			from: "/old-blog",
			to: "/blog",
			type: "301",
			enabled: true
		}, {
			id: 2,
			from: "/contact.html",
			to: "/contact",
			type: "301",
			enabled: true
		}]);
		const form = ref({
			from: "",
			to: "",
			type: "301"
		});
		function addRedirect() {
			if (!form.value.from || !form.value.to) {
				toast.error("Please fill in both source and destination");
				return;
			}
			redirects.value.unshift({
				id: Date.now(),
				from: form.value.from,
				to: form.value.to,
				type: form.value.type,
				enabled: true
			});
			toast.success("Redirect added");
			form.value = {
				from: "",
				to: "",
				type: "301"
			};
		}
		function removeRedirect(id) {
			redirects.value = redirects.value.filter((r) => r.id !== id);
			toast.success("Redirect removed");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4 lg:grid-cols-3" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Add Redirect`);
										else return [createTextVNode("Add Redirect")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Add Redirect")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="grid gap-3"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "from" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Source Path`);
											else return [createTextVNode("Source Path")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "from",
										modelValue: form.value.from,
										"onUpdate:modelValue": ($event) => form.value.from = $event,
										placeholder: "/old-page"
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "to" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Destination`);
											else return [createTextVNode("Destination")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "to",
										modelValue: form.value.to,
										"onUpdate:modelValue": ($event) => form.value.to = $event,
										placeholder: "/new-page"
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Type`);
											else return [createTextVNode("Type")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Select_default, {
										modelValue: form.value.type,
										"onUpdate:modelValue": ($event) => form.value.type = $event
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
															_push(ssrRenderComponent(SelectItem_default, { value: "301" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`301 (Permanent)`);
																	else return [createTextVNode("301 (Permanent)")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "302" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`302 (Temporary)`);
																	else return [createTextVNode("302 (Temporary)")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(SelectItem_default, { value: "301" }, {
															default: withCtx(() => [createTextVNode("301 (Permanent)")]),
															_: 1
														}), createVNode(SelectItem_default, { value: "302" }, {
															default: withCtx(() => [createTextVNode("302 (Temporary)")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, null, {
												default: withCtx(() => [createVNode(SelectValue_default)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [createVNode(SelectItem_default, { value: "301" }, {
													default: withCtx(() => [createTextVNode("301 (Permanent)")]),
													_: 1
												}), createVNode(SelectItem_default, { value: "302" }, {
													default: withCtx(() => [createTextVNode("302 (Temporary)")]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, { type: "submit" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Add Redirect `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Redirect ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</form>`);
								} else return [createVNode("form", {
									class: "grid gap-3",
									onSubmit: withModifiers(addRedirect, ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "from" }, {
										default: withCtx(() => [createTextVNode("Source Path")]),
										_: 1
									}), createVNode(Input_default, {
										id: "from",
										modelValue: form.value.from,
										"onUpdate:modelValue": ($event) => form.value.from = $event,
										placeholder: "/old-page"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "to" }, {
										default: withCtx(() => [createTextVNode("Destination")]),
										_: 1
									}), createVNode(Input_default, {
										id: "to",
										modelValue: form.value.to,
										"onUpdate:modelValue": ($event) => form.value.to = $event,
										placeholder: "/new-page"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Type")]),
										_: 1
									}), createVNode(Select_default, {
										modelValue: form.value.type,
										"onUpdate:modelValue": ($event) => form.value.type = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "301" }, {
												default: withCtx(() => [createTextVNode("301 (Permanent)")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "302" }, {
												default: withCtx(() => [createTextVNode("302 (Temporary)")]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode(Button_default, { type: "submit" }, {
										default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Redirect ")]),
										_: 1
									})
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Add Redirect")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("form", {
							class: "grid gap-3",
							onSubmit: withModifiers(addRedirect, ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "from" }, {
								default: withCtx(() => [createTextVNode("Source Path")]),
								_: 1
							}), createVNode(Input_default, {
								id: "from",
								modelValue: form.value.from,
								"onUpdate:modelValue": ($event) => form.value.from = $event,
								placeholder: "/old-page"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "to" }, {
								default: withCtx(() => [createTextVNode("Destination")]),
								_: 1
							}), createVNode(Input_default, {
								id: "to",
								modelValue: form.value.to,
								"onUpdate:modelValue": ($event) => form.value.to = $event,
								placeholder: "/new-page"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Type")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: form.value.type,
								"onUpdate:modelValue": ($event) => form.value.type = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "301" }, {
										default: withCtx(() => [createTextVNode("301 (Permanent)")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "302" }, {
										default: withCtx(() => [createTextVNode("302 (Temporary)")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(Button_default, { type: "submit" }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Redirect ")]),
								_: 1
							})
						], 32)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, { class: "lg:col-span-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CornerDownRight), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Active Redirects `);
										} else return [createVNode(unref(CornerDownRight), { class: "h-4 w-4 text-primary" }), createTextVNode(" Active Redirects ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(CornerDownRight), { class: "h-4 w-4 text-primary" }), createTextVNode(" Active Redirects ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (redirects.value.length === 0) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"${_scopeId}> No redirects configured. </div>`);
									else _push(`<!---->`);
									_push(`<!--[-->`);
									ssrRenderList(redirects.value, (redirect) => {
										_push(`<div class="flex items-center justify-between border-b py-3 last:border-b-0"${_scopeId}><div class="flex items-center gap-2 text-sm"${_scopeId}><code class="rounded bg-muted px-2 py-0.5 text-xs"${_scopeId}>${ssrInterpolate(redirect.from)}</code>`);
										_push(ssrRenderComponent(unref(ArrowRight), { class: "h-3 w-3 text-muted-foreground" }, null, _parent, _scopeId));
										_push(`<code class="rounded bg-muted px-2 py-0.5 text-xs"${_scopeId}>${ssrInterpolate(redirect.to)}</code></div><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Badge_default, { variant: redirect.type === "301" ? "success" : "info" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(redirect.type)}`);
												else return [createTextVNode(toDisplayString(redirect.type), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => removeRedirect(redirect.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Trash2), { class: "h-4 w-4" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div>`);
									});
									_push(`<!--]-->`);
								} else return [redirects.value.length === 0 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
								}, " No redirects configured. ")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(redirects.value, (redirect) => {
									return openBlock(), createBlock("div", {
										key: redirect.id,
										class: "flex items-center justify-between border-b py-3 last:border-b-0"
									}, [createVNode("div", { class: "flex items-center gap-2 text-sm" }, [
										createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(redirect.from), 1),
										createVNode(unref(ArrowRight), { class: "h-3 w-3 text-muted-foreground" }),
										createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(redirect.to), 1)
									]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: redirect.type === "301" ? "success" : "info" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(redirect.type), 1)]),
										_: 2
									}, 1032, ["variant"]), createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										onClick: ($event) => removeRedirect(redirect.id)
									}, {
										default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
										_: 1
									}, 8, ["onClick"])])]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(CornerDownRight), { class: "h-4 w-4 text-primary" }), createTextVNode(" Active Redirects ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [redirects.value.length === 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
						}, " No redirects configured. ")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(redirects.value, (redirect) => {
							return openBlock(), createBlock("div", {
								key: redirect.id,
								class: "flex items-center justify-between border-b py-3 last:border-b-0"
							}, [createVNode("div", { class: "flex items-center gap-2 text-sm" }, [
								createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(redirect.from), 1),
								createVNode(unref(ArrowRight), { class: "h-3 w-3 text-muted-foreground" }),
								createVNode("code", { class: "rounded bg-muted px-2 py-0.5 text-xs" }, toDisplayString(redirect.to), 1)
							]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, { variant: redirect.type === "301" ? "success" : "info" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(redirect.type), 1)]),
								_: 2
							}, 1032, ["variant"]), createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm",
								onClick: ($event) => removeRedirect(redirect.id)
							}, {
								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
								_: 1
							}, 8, ["onClick"])])]);
						}), 128))]),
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
//#region app/components/websites/detail/RedirectsTab.vue
var _sfc_setup$4 = RedirectsTab_vue_vue_type_script_setup_true_lang_default.setup;
RedirectsTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/RedirectsTab.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var RedirectsTab_default = Object.assign(RedirectsTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailRedirectsTab" });
//#endregion
//#region app/components/websites/detail/CronTab.vue?vue&type=script&setup=true&lang.ts
var CronTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CronTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const cronJobs = ref([{
			id: 1,
			schedule: "*/15 * * * *",
			command: `php ${__props.site.rootPath}/wp-cron.php`,
			enabled: true,
			lastRun: "9m ago"
		}]);
		const form = ref({
			schedule: "",
			command: ""
		});
		function addCron() {
			if (!form.value.schedule || !form.value.command) {
				toast.error("Please fill in schedule and command");
				return;
			}
			cronJobs.value.unshift({
				id: Date.now(),
				schedule: form.value.schedule,
				command: form.value.command,
				enabled: true,
				lastRun: "never"
			});
			toast.success("Cron job added");
			form.value = {
				schedule: "",
				command: ""
			};
		}
		function removeCron(id) {
			cronJobs.value = cronJobs.value.filter((c) => c.id !== id);
			toast.success("Cron job removed");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4 lg:grid-cols-3" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Add Cron Job`);
										else return [createTextVNode("Add Cron Job")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Add Cron Job")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="grid gap-3"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "schedule" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Schedule (cron expression)`);
											else return [createTextVNode("Schedule (cron expression)")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "schedule",
										modelValue: form.value.schedule,
										"onUpdate:modelValue": ($event) => form.value.schedule = $event,
										placeholder: "*/5 * * * *"
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "command" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Command`);
											else return [createTextVNode("Command")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "command",
										modelValue: form.value.command,
										"onUpdate:modelValue": ($event) => form.value.command = $event,
										placeholder: `php ${__props.site.rootPath}/artisan …`
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, { type: "submit" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Add Cron Job `);
											} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Cron Job ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</form>`);
								} else return [createVNode("form", {
									class: "grid gap-3",
									onSubmit: withModifiers(addCron, ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "schedule" }, {
										default: withCtx(() => [createTextVNode("Schedule (cron expression)")]),
										_: 1
									}), createVNode(Input_default, {
										id: "schedule",
										modelValue: form.value.schedule,
										"onUpdate:modelValue": ($event) => form.value.schedule = $event,
										placeholder: "*/5 * * * *"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "command" }, {
										default: withCtx(() => [createTextVNode("Command")]),
										_: 1
									}), createVNode(Input_default, {
										id: "command",
										modelValue: form.value.command,
										"onUpdate:modelValue": ($event) => form.value.command = $event,
										placeholder: `php ${__props.site.rootPath}/artisan …`
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"placeholder"
									])]),
									createVNode(Button_default, { type: "submit" }, {
										default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Cron Job ")]),
										_: 1
									})
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Add Cron Job")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("form", {
							class: "grid gap-3",
							onSubmit: withModifiers(addCron, ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "schedule" }, {
								default: withCtx(() => [createTextVNode("Schedule (cron expression)")]),
								_: 1
							}), createVNode(Input_default, {
								id: "schedule",
								modelValue: form.value.schedule,
								"onUpdate:modelValue": ($event) => form.value.schedule = $event,
								placeholder: "*/5 * * * *"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "command" }, {
								default: withCtx(() => [createTextVNode("Command")]),
								_: 1
							}), createVNode(Input_default, {
								id: "command",
								modelValue: form.value.command,
								"onUpdate:modelValue": ($event) => form.value.command = $event,
								placeholder: `php ${__props.site.rootPath}/artisan …`
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"placeholder"
							])]),
							createVNode(Button_default, { type: "submit" }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Cron Job ")]),
								_: 1
							})
						], 32)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, { class: "lg:col-span-2" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CalendarClock), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Scheduled Jobs `);
										} else return [createVNode(unref(CalendarClock), { class: "h-4 w-4 text-primary" }), createTextVNode(" Scheduled Jobs ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(CalendarClock), { class: "h-4 w-4 text-primary" }), createTextVNode(" Scheduled Jobs ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (cronJobs.value.length === 0) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"${_scopeId}> No cron jobs for this website. </div>`);
									else _push(`<!---->`);
									_push(`<!--[-->`);
									ssrRenderList(cronJobs.value, (job) => {
										_push(`<div class="border-b py-3 last:border-b-0"${_scopeId}><div class="flex items-start justify-between gap-2"${_scopeId}><div class="min-w-0 flex-1"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Badge_default, {
											variant: "outline",
											class: "font-mono"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(job.schedule)}`);
												else return [createTextVNode(toDisplayString(job.schedule), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										if (job.enabled) _push(ssrRenderComponent(Badge_default, { variant: "success" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Enabled`);
												else return [createTextVNode("Enabled")];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(ssrRenderComponent(Badge_default, { variant: "muted" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Disabled`);
												else return [createTextVNode("Disabled")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div><code class="mt-1 block truncate font-mono text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(job.command)}</code><p class="mt-1 text-xs text-muted-foreground"${_scopeId}>Last run: ${ssrInterpolate(job.lastRun)}</p></div><div class="flex shrink-0 gap-1"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Play), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Play), { class: "h-4 w-4" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => removeCron(job.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Trash2), { class: "h-4 w-4" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div></div>`);
									});
									_push(`<!--]-->`);
								} else return [cronJobs.value.length === 0 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
								}, " No cron jobs for this website. ")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(cronJobs.value, (job) => {
									return openBlock(), createBlock("div", {
										key: job.id,
										class: "border-b py-3 last:border-b-0"
									}, [createVNode("div", { class: "flex items-start justify-between gap-2" }, [createVNode("div", { class: "min-w-0 flex-1" }, [
										createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
											variant: "outline",
											class: "font-mono"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(job.schedule), 1)]),
											_: 2
										}, 1024), job.enabled ? (openBlock(), createBlock(Badge_default, {
											key: 0,
											variant: "success"
										}, {
											default: withCtx(() => [createTextVNode("Enabled")]),
											_: 1
										})) : (openBlock(), createBlock(Badge_default, {
											key: 1,
											variant: "muted"
										}, {
											default: withCtx(() => [createTextVNode("Disabled")]),
											_: 1
										}))]),
										createVNode("code", { class: "mt-1 block truncate font-mono text-xs text-muted-foreground" }, toDisplayString(job.command), 1),
										createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "Last run: " + toDisplayString(job.lastRun), 1)
									]), createVNode("div", { class: "flex shrink-0 gap-1" }, [createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm"
									}, {
										default: withCtx(() => [createVNode(unref(Play), { class: "h-4 w-4" })]),
										_: 1
									}), createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										onClick: ($event) => removeCron(job.id)
									}, {
										default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
										_: 1
									}, 8, ["onClick"])])])]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(CalendarClock), { class: "h-4 w-4 text-primary" }), createTextVNode(" Scheduled Jobs ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [cronJobs.value.length === 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
						}, " No cron jobs for this website. ")) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList(cronJobs.value, (job) => {
							return openBlock(), createBlock("div", {
								key: job.id,
								class: "border-b py-3 last:border-b-0"
							}, [createVNode("div", { class: "flex items-start justify-between gap-2" }, [createVNode("div", { class: "min-w-0 flex-1" }, [
								createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Badge_default, {
									variant: "outline",
									class: "font-mono"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(job.schedule), 1)]),
									_: 2
								}, 1024), job.enabled ? (openBlock(), createBlock(Badge_default, {
									key: 0,
									variant: "success"
								}, {
									default: withCtx(() => [createTextVNode("Enabled")]),
									_: 1
								})) : (openBlock(), createBlock(Badge_default, {
									key: 1,
									variant: "muted"
								}, {
									default: withCtx(() => [createTextVNode("Disabled")]),
									_: 1
								}))]),
								createVNode("code", { class: "mt-1 block truncate font-mono text-xs text-muted-foreground" }, toDisplayString(job.command), 1),
								createVNode("p", { class: "mt-1 text-xs text-muted-foreground" }, "Last run: " + toDisplayString(job.lastRun), 1)
							]), createVNode("div", { class: "flex shrink-0 gap-1" }, [createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm"
							}, {
								default: withCtx(() => [createVNode(unref(Play), { class: "h-4 w-4" })]),
								_: 1
							}), createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm",
								onClick: ($event) => removeCron(job.id)
							}, {
								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" })]),
								_: 1
							}, 8, ["onClick"])])])]);
						}), 128))]),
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
//#region app/components/websites/detail/CronTab.vue
var _sfc_setup$3 = CronTab_vue_vue_type_script_setup_true_lang_default.setup;
CronTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/CronTab.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var CronTab_default = Object.assign(CronTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailCronTab" });
//#endregion
//#region app/components/websites/detail/DatabaseTab.vue?vue&type=script&setup=true&lang.ts
var DatabaseTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DatabaseTab",
	__ssrInlineRender: true,
	props: { site: {} },
	setup(__props) {
		const props = __props;
		const db = ref({
			name: props.site.databaseName ?? `${props.site.domain.replace(/\./g, "_")}`,
			user: `${props.site.domain.replace(/\./g, "_")}_usr`,
			engine: "mysql",
			size: 412 * 1024 ** 2,
			host: "localhost"
		});
		const newPassword = ref("");
		const busy = ref(null);
		async function runAction(action) {
			busy.value = { action };
			await new Promise((r) => setTimeout(r, 1400));
			busy.value = null;
			toast.success({
				backup: "Database backup created",
				restore: "Database restored from latest backup",
				password: "Database password updated",
				phpmyadmin: "Opening phpMyAdmin…"
			}[action] ?? "Done");
		}
		async function copy(value) {
			await (void 0).clipboard.writeText(value);
			toast.success("Copied to clipboard");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-4 lg:grid-cols-2" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Database), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Database `);
										} else return [createVNode(unref(Database), { class: "h-4 w-4 text-primary" }), createTextVNode(" Database ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(Database), { class: "h-4 w-4 text-primary" }), createTextVNode(" Database ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3 text-sm" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Name</span><div class="flex items-center gap-1"${_scopeId}><code class="font-mono"${_scopeId}>${ssrInterpolate(db.value.name)}</code>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										onClick: ($event) => copy(db.value.name)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(Copy), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
											else return [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>User</span><code class="font-mono"${_scopeId}>${ssrInterpolate(db.value.user)}</code></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Host</span><code class="font-mono"${_scopeId}>${ssrInterpolate(db.value.host)}</code></div><div class="flex items-center justify-between border-b pb-2"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Engine</span>`);
									_push(ssrRenderComponent(Badge_default, {
										variant: "secondary",
										class: "uppercase"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(db.value.engine)}`);
											else return [createTextVNode(toDisplayString(db.value.engine), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="flex items-center justify-between"${_scopeId}><span class="text-muted-foreground"${_scopeId}>Size</span><span class="font-medium"${_scopeId}>${ssrInterpolate(_ctx.formatBytes(db.value.size))}</span></div><div class="grid gap-2 pt-2"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										disabled: busy.value !== null,
										onClick: ($event) => runAction("backup")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (busy.value?.action === "backup") _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Download), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Backup Database `);
											} else return [busy.value?.action === "backup" ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Download), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" Backup Database ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										disabled: busy.value !== null,
										onClick: ($event) => runAction("restore")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (busy.value?.action === "restore") _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Upload), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Restore Latest Backup `);
											} else return [busy.value?.action === "restore" ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Upload), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" Restore Latest Backup ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										disabled: busy.value !== null,
										onClick: ($event) => runAction("phpmyadmin")
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Open phpMyAdmin `);
											else return [createTextVNode(" Open phpMyAdmin ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("div", { class: "flex items-center gap-1" }, [createVNode("code", { class: "font-mono" }, toDisplayString(db.value.name), 1), createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										onClick: ($event) => copy(db.value.name)
									}, {
										default: withCtx(() => [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })]),
										_: 1
									}, 8, ["onClick"])])]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("code", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("code", { class: "font-mono" }, toDisplayString(db.value.host), 1)]),
									createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, {
										variant: "secondary",
										class: "uppercase"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
										_: 1
									})]),
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", { class: "font-medium" }, toDisplayString(_ctx.formatBytes(db.value.size)), 1)]),
									createVNode("div", { class: "grid gap-2 pt-2" }, [
										createVNode(Button_default, {
											variant: "outline",
											disabled: busy.value !== null,
											onClick: ($event) => runAction("backup")
										}, {
											default: withCtx(() => [busy.value?.action === "backup" ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Download), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" Backup Database ")]),
											_: 1
										}, 8, ["disabled", "onClick"]),
										createVNode(Button_default, {
											variant: "outline",
											disabled: busy.value !== null,
											onClick: ($event) => runAction("restore")
										}, {
											default: withCtx(() => [busy.value?.action === "restore" ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Upload), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" Restore Latest Backup ")]),
											_: 1
										}, 8, ["disabled", "onClick"]),
										createVNode(Button_default, {
											variant: "outline",
											disabled: busy.value !== null,
											onClick: ($event) => runAction("phpmyadmin")
										}, {
											default: withCtx(() => [createTextVNode(" Open phpMyAdmin ")]),
											_: 1
										}, 8, ["disabled", "onClick"])
									])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(Database), { class: "h-4 w-4 text-primary" }), createTextVNode(" Database ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3 text-sm" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Name"), createVNode("div", { class: "flex items-center gap-1" }, [createVNode("code", { class: "font-mono" }, toDisplayString(db.value.name), 1), createVNode(Button_default, {
								variant: "ghost",
								size: "icon-sm",
								onClick: ($event) => copy(db.value.name)
							}, {
								default: withCtx(() => [createVNode(unref(Copy), { class: "h-3.5 w-3.5" })]),
								_: 1
							}, 8, ["onClick"])])]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "User"), createVNode("code", { class: "font-mono" }, toDisplayString(db.value.user), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Host"), createVNode("code", { class: "font-mono" }, toDisplayString(db.value.host), 1)]),
							createVNode("div", { class: "flex items-center justify-between border-b pb-2" }, [createVNode("span", { class: "text-muted-foreground" }, "Engine"), createVNode(Badge_default, {
								variant: "secondary",
								class: "uppercase"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(db.value.engine), 1)]),
								_: 1
							})]),
							createVNode("div", { class: "flex items-center justify-between" }, [createVNode("span", { class: "text-muted-foreground" }, "Size"), createVNode("span", { class: "font-medium" }, toDisplayString(_ctx.formatBytes(db.value.size)), 1)]),
							createVNode("div", { class: "grid gap-2 pt-2" }, [
								createVNode(Button_default, {
									variant: "outline",
									disabled: busy.value !== null,
									onClick: ($event) => runAction("backup")
								}, {
									default: withCtx(() => [busy.value?.action === "backup" ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(Download), {
										key: 1,
										class: "h-4 w-4"
									})), createTextVNode(" Backup Database ")]),
									_: 1
								}, 8, ["disabled", "onClick"]),
								createVNode(Button_default, {
									variant: "outline",
									disabled: busy.value !== null,
									onClick: ($event) => runAction("restore")
								}, {
									default: withCtx(() => [busy.value?.action === "restore" ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(Upload), {
										key: 1,
										class: "h-4 w-4"
									})), createTextVNode(" Restore Latest Backup ")]),
									_: 1
								}, 8, ["disabled", "onClick"]),
								createVNode(Button_default, {
									variant: "outline",
									disabled: busy.value !== null,
									onClick: ($event) => runAction("phpmyadmin")
								}, {
									default: withCtx(() => [createTextVNode(" Open phpMyAdmin ")]),
									_: 1
								}, 8, ["disabled", "onClick"])
							])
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
								if (_push) _push(ssrRenderComponent(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Key), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
											_push(` Change Password `);
										} else return [createVNode(unref(Key), { class: "h-4 w-4 text-primary" }), createTextVNode(" Change Password ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
									default: withCtx(() => [createVNode(unref(Key), { class: "h-4 w-4 text-primary" }), createTextVNode(" Change Password ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="grid gap-3"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "new-pass" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`New Password`);
											else return [createTextVNode("New Password")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "new-pass",
										modelValue: newPassword.value,
										"onUpdate:modelValue": ($event) => newPassword.value = $event,
										type: "password",
										placeholder: "••••••••"
									}, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, {
										type: "submit",
										disabled: !newPassword.value || busy.value !== null
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (busy.value?.action === "password") _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(` Update Password `);
											} else return [busy.value?.action === "password" ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : createCommentVNode("", true), createTextVNode(" Update Password ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<p class="text-xs text-muted-foreground"${_scopeId}> The site&#39;s configuration file will be updated automatically. </p></form>`);
								} else return [createVNode("form", {
									class: "grid gap-3",
									onSubmit: withModifiers(($event) => runAction("password"), ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "new-pass" }, {
										default: withCtx(() => [createTextVNode("New Password")]),
										_: 1
									}), createVNode(Input_default, {
										id: "new-pass",
										modelValue: newPassword.value,
										"onUpdate:modelValue": ($event) => newPassword.value = $event,
										type: "password",
										placeholder: "••••••••"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode(Button_default, {
										type: "submit",
										disabled: !newPassword.value || busy.value !== null
									}, {
										default: withCtx(() => [busy.value?.action === "password" ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "h-4 w-4 animate-spin"
										})) : createCommentVNode("", true), createTextVNode(" Update Password ")]),
										_: 1
									}, 8, ["disabled"]),
									createVNode("p", { class: "text-xs text-muted-foreground" }, " The site's configuration file will be updated automatically. ")
								], 40, ["onSubmit"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(unref(Key), { class: "h-4 w-4 text-primary" }), createTextVNode(" Change Password ")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("form", {
							class: "grid gap-3",
							onSubmit: withModifiers(($event) => runAction("password"), ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "new-pass" }, {
								default: withCtx(() => [createTextVNode("New Password")]),
								_: 1
							}), createVNode(Input_default, {
								id: "new-pass",
								modelValue: newPassword.value,
								"onUpdate:modelValue": ($event) => newPassword.value = $event,
								type: "password",
								placeholder: "••••••••"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(Button_default, {
								type: "submit",
								disabled: !newPassword.value || busy.value !== null
							}, {
								default: withCtx(() => [busy.value?.action === "password" ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "h-4 w-4 animate-spin"
								})) : createCommentVNode("", true), createTextVNode(" Update Password ")]),
								_: 1
							}, 8, ["disabled"]),
							createVNode("p", { class: "text-xs text-muted-foreground" }, " The site's configuration file will be updated automatically. ")
						], 40, ["onSubmit"])]),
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
//#region app/components/websites/detail/DatabaseTab.vue
var _sfc_setup$2 = DatabaseTab_vue_vue_type_script_setup_true_lang_default.setup;
DatabaseTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/DatabaseTab.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DatabaseTab_default = Object.assign(DatabaseTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailDatabaseTab" });
//#endregion
//#region app/components/websites/detail/SettingsTab.vue?vue&type=script&setup=true&lang.ts
var SettingsTab_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SettingsTab",
	__ssrInlineRender: true,
	props: { site: {} },
	emits: ["reload"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const router = useRouter();
		const { remove } = useWebsites();
		const confirmDelete = useConfirm();
		const domain = ref(props.site.domain);
		const webServer = ref(props.site.webServer);
		const saving = ref(false);
		const deleting = ref(false);
		async function save() {
			saving.value = true;
			await new Promise((r) => setTimeout(r, 900));
			saving.value = false;
			toast.success("Website settings saved");
			emit("reload");
		}
		async function deleteSite() {
			deleting.value = true;
			await remove(props.site.id);
			deleting.value = false;
			toast.success("Website deleted");
			router.push("/websites");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="grid gap-4 lg:grid-cols-2">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(CardTitle_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`General Settings`);
										else return [createTextVNode("General Settings")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("General Settings")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<form class="grid gap-4"${_scopeId}><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, { for: "domain" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Domain`);
											else return [createTextVNode("Domain")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										id: "domain",
										modelValue: domain.value,
										"onUpdate:modelValue": ($event) => domain.value = $event
									}, null, _parent, _scopeId));
									_push(`</div><div class="grid gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Web Server`);
											else return [createTextVNode("Web Server")];
										}),
										_: 1
									}, _parent, _scopeId));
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
														} else return [createVNode(SelectItem_default, { value: "nginx" }, {
															default: withCtx(() => [createTextVNode("Nginx")]),
															_: 1
														}), createVNode(SelectItem_default, { value: "apache" }, {
															default: withCtx(() => [createTextVNode("Apache")]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, null, {
												default: withCtx(() => [createVNode(SelectValue_default)]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [createVNode(SelectItem_default, { value: "nginx" }, {
													default: withCtx(() => [createTextVNode("Nginx")]),
													_: 1
												}), createVNode(SelectItem_default, { value: "apache" }, {
													default: withCtx(() => [createTextVNode("Apache")]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(Button_default, {
										type: "submit",
										disabled: saving.value
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (saving.value) _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Save), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` ${ssrInterpolate(saving.value ? "Saving…" : "Save Changes")}`);
											} else return [saving.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Save), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Changes"), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</form>`);
								} else return [createVNode("form", {
									class: "grid gap-4",
									onSubmit: withModifiers(save, ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "domain" }, {
										default: withCtx(() => [createTextVNode("Domain")]),
										_: 1
									}), createVNode(Input_default, {
										id: "domain",
										modelValue: domain.value,
										"onUpdate:modelValue": ($event) => domain.value = $event
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Web Server")]),
										_: 1
									}), createVNode(Select_default, {
										modelValue: webServer.value,
										"onUpdate:modelValue": ($event) => webServer.value = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [createVNode(SelectItem_default, { value: "nginx" }, {
												default: withCtx(() => [createTextVNode("Nginx")]),
												_: 1
											}), createVNode(SelectItem_default, { value: "apache" }, {
												default: withCtx(() => [createTextVNode("Apache")]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode(Button_default, {
										type: "submit",
										disabled: saving.value
									}, {
										default: withCtx(() => [saving.value ? (openBlock(), createBlock(unref(Loader2), {
											key: 0,
											class: "h-4 w-4 animate-spin"
										})) : (openBlock(), createBlock(unref(Save), {
											key: 1,
											class: "h-4 w-4"
										})), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Changes"), 1)]),
										_: 1
									}, 8, ["disabled"])
								], 32)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("General Settings")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode("form", {
							class: "grid gap-4",
							onSubmit: withModifiers(save, ["prevent"])
						}, [
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, { for: "domain" }, {
								default: withCtx(() => [createTextVNode("Domain")]),
								_: 1
							}), createVNode(Input_default, {
								id: "domain",
								modelValue: domain.value,
								"onUpdate:modelValue": ($event) => domain.value = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode("div", { class: "grid gap-2" }, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Web Server")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: webServer.value,
								"onUpdate:modelValue": ($event) => webServer.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, null, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [createVNode(SelectItem_default, { value: "nginx" }, {
										default: withCtx(() => [createTextVNode("Nginx")]),
										_: 1
									}), createVNode(SelectItem_default, { value: "apache" }, {
										default: withCtx(() => [createTextVNode("Apache")]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])]),
							createVNode(Button_default, {
								type: "submit",
								disabled: saving.value
							}, {
								default: withCtx(() => [saving.value ? (openBlock(), createBlock(unref(Loader2), {
									key: 0,
									class: "h-4 w-4 animate-spin"
								})) : (openBlock(), createBlock(unref(Save), {
									key: 1,
									class: "h-4 w-4"
								})), createTextVNode(" " + toDisplayString(saving.value ? "Saving…" : "Save Changes"), 1)]),
								_: 1
							}, 8, ["disabled"])
						], 32)]),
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
									_push(`<p class="text-sm text-muted-foreground"${_scopeId}> Deleting a website permanently removes its files, database, and configuration. This action cannot be undone. </p>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "destructive",
										disabled: deleting.value,
										onClick: ($event) => unref(confirmDelete).open({
											title: "Delete website",
											description: `Permanently delete ${__props.site.domain} and all its data?`,
											confirmText: "Delete",
											onConfirm: deleteSite
										})
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (deleting.value) _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
												else _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Delete Website `);
											} else return [deleting.value ? (openBlock(), createBlock(unref(Loader2), {
												key: 0,
												class: "h-4 w-4 animate-spin"
											})) : (openBlock(), createBlock(unref(Trash2), {
												key: 1,
												class: "h-4 w-4"
											})), createTextVNode(" Delete Website ")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode("p", { class: "text-sm text-muted-foreground" }, " Deleting a website permanently removes its files, database, and configuration. This action cannot be undone. "), createVNode(Button_default, {
									variant: "destructive",
									disabled: deleting.value,
									onClick: ($event) => unref(confirmDelete).open({
										title: "Delete website",
										description: `Permanently delete ${__props.site.domain} and all its data?`,
										confirmText: "Delete",
										onConfirm: deleteSite
									})
								}, {
									default: withCtx(() => [deleting.value ? (openBlock(), createBlock(unref(Loader2), {
										key: 0,
										class: "h-4 w-4 animate-spin"
									})) : (openBlock(), createBlock(unref(Trash2), {
										key: 1,
										class: "h-4 w-4"
									})), createTextVNode(" Delete Website ")]),
									_: 1
								}, 8, ["disabled", "onClick"])];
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
						default: withCtx(() => [createVNode("p", { class: "text-sm text-muted-foreground" }, " Deleting a website permanently removes its files, database, and configuration. This action cannot be undone. "), createVNode(Button_default, {
							variant: "destructive",
							disabled: deleting.value,
							onClick: ($event) => unref(confirmDelete).open({
								title: "Delete website",
								description: `Permanently delete ${__props.site.domain} and all its data?`,
								confirmText: "Delete",
								onConfirm: deleteSite
							})
						}, {
							default: withCtx(() => [deleting.value ? (openBlock(), createBlock(unref(Loader2), {
								key: 0,
								class: "h-4 w-4 animate-spin"
							})) : (openBlock(), createBlock(unref(Trash2), {
								key: 1,
								class: "h-4 w-4"
							})), createTextVNode(" Delete Website ")]),
							_: 1
						}, 8, ["disabled", "onClick"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: unref(confirmDelete).isOpen,
				title: unref(confirmDelete).options?.title,
				description: unref(confirmDelete).options?.description,
				"confirm-text": unref(confirmDelete).options?.confirmText,
				"cancel-text": "Cancel",
				disabled: deleting.value,
				onCancel: unref(confirmDelete).close,
				onConfirm: unref(confirmDelete).handleConfirm
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
//#endregion
//#region app/components/websites/detail/SettingsTab.vue
var _sfc_setup$1 = SettingsTab_vue_vue_type_script_setup_true_lang_default.setup;
SettingsTab_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/websites/detail/SettingsTab.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SettingsTab_default = Object.assign(SettingsTab_vue_vue_type_script_setup_true_lang_default, { __name: "WebsitesDetailSettingsTab" });
//#endregion
//#region app/pages/websites/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useRouter();
		const id = route.params.id;
		const site = ref(null);
		const loading = ref(true);
		const error = ref(null);
		const activeTab = ref("overview");
		async function load() {
			loading.value = true;
			error.value = null;
			try {
				site.value = await websitesService.get(id);
			} catch (e) {
				error.value = e instanceof Error ? e.message : "Failed to load website";
			} finally {
				loading.value = false;
			}
		}
		async function toggleStatus() {
			if (!site.value) return;
			const next = site.value.status === "running" ? "stopped" : "running";
			site.value = await websitesService.setStatus(site.value.id, next);
		}
		function openSite() {
			if (site.value) (void 0).open(`https://${site.value.domain}`, "_blank");
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (loading.value) {
				_push(`<div class="space-y-4">`);
				_push(ssrRenderComponent(Skeleton_default, { class: "h-8 w-64" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-24 w-full" }, null, _parent));
				_push(ssrRenderComponent(Skeleton_default, { class: "h-64 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (error.value) _push(ssrRenderComponent(ErrorState_default, {
				message: error.value,
				onRetry: load
			}, null, _parent));
			else if (site.value) {
				_push(`<div><div class="mb-6">`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/websites",
					class: "mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Back to Websites `);
						} else return [createVNode(unref(ArrowLeft), { class: "h-4 w-4" }), createTextVNode(" Back to Websites ")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div class="flex items-center gap-3"><div class="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">`);
				_push(ssrRenderComponent(unref(Globe), { class: "h-5 w-5 text-primary" }, null, _parent));
				_push(`</div><div><div class="flex items-center gap-2"><h1 class="text-2xl font-semibold tracking-tight">${ssrInterpolate(site.value.domain)}</h1>`);
				_push(ssrRenderComponent(StatusBadge_default, { status: site.value.status }, null, _parent));
				_push(`</div><p class="text-sm text-muted-foreground">${ssrInterpolate(site.value.webServer)} · PHP ${ssrInterpolate(site.value.phpVersion ?? "—")} · created ${ssrInterpolate(new Date(site.value.createdAt).toLocaleDateString())}</p></div></div><div class="flex flex-wrap items-center gap-2">`);
				_push(ssrRenderComponent(Button_default, {
					variant: "outline",
					size: "sm",
					onClick: load
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Reload`);
						} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Reload")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Button_default, {
					variant: "outline",
					size: "sm",
					onClick: openSite
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(ExternalLink), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Open`);
						} else return [createVNode(unref(ExternalLink), { class: "h-4 w-4" }), createTextVNode(" Open")];
					}),
					_: 1
				}, _parent));
				if (site.value.status === "running") _push(ssrRenderComponent(Button_default, {
					variant: "outline",
					size: "sm",
					onClick: toggleStatus
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(Square), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Stop `);
						} else return [createVNode(unref(Square), { class: "h-4 w-4" }), createTextVNode(" Stop ")];
					}),
					_: 1
				}, _parent));
				else _push(ssrRenderComponent(Button_default, {
					variant: "success",
					size: "sm",
					onClick: toggleStatus
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(Play), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Start `);
						} else return [createVNode(unref(Play), { class: "h-4 w-4" }), createTextVNode(" Start ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div>`);
				_push(ssrRenderComponent(Tabs_default, {
					modelValue: activeTab.value,
					"onUpdate:modelValue": ($event) => activeTab.value = $event
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(TabsList_default, { class: "flex h-auto w-full flex-wrap justify-start gap-1" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(TabsTrigger_default, { value: "overview" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Overview`);
												else return [createTextVNode("Overview")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "files" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Files`);
												else return [createTextVNode("Files")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "logs" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Logs`);
												else return [createTextVNode("Logs")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "php" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`PHP Settings`);
												else return [createTextVNode("PHP Settings")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "ssl" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`SSL`);
												else return [createTextVNode("SSL")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "security" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Security`);
												else return [createTextVNode("Security")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "redirects" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Redirects`);
												else return [createTextVNode("Redirects")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "cron" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Cron Jobs`);
												else return [createTextVNode("Cron Jobs")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(TabsTrigger_default, { value: "database" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Database`);
												else return [createTextVNode("Database")];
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
										createVNode(TabsTrigger_default, { value: "overview" }, {
											default: withCtx(() => [createTextVNode("Overview")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "files" }, {
											default: withCtx(() => [createTextVNode("Files")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "logs" }, {
											default: withCtx(() => [createTextVNode("Logs")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "php" }, {
											default: withCtx(() => [createTextVNode("PHP Settings")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "ssl" }, {
											default: withCtx(() => [createTextVNode("SSL")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "security" }, {
											default: withCtx(() => [createTextVNode("Security")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "redirects" }, {
											default: withCtx(() => [createTextVNode("Redirects")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "cron" }, {
											default: withCtx(() => [createTextVNode("Cron Jobs")]),
											_: 1
										}),
										createVNode(TabsTrigger_default, { value: "database" }, {
											default: withCtx(() => [createTextVNode("Database")]),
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
							_push(ssrRenderComponent(TabsContent_default, { value: "overview" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(OverviewTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(OverviewTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "files" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(FilesTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(FilesTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "logs" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(LogsTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(LogsTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "php" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(PhpTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(PhpTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "ssl" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(SslTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(SslTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "security" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(SecurityTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(SecurityTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "redirects" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(RedirectsTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(RedirectsTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "cron" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(CronTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(CronTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "database" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(DatabaseTab_default, { site: site.value }, null, _parent, _scopeId));
									else return [createVNode(DatabaseTab_default, { site: site.value }, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(TabsContent_default, { value: "settings" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(SettingsTab_default, {
										site: site.value,
										onReload: load
									}, null, _parent, _scopeId));
									else return [createVNode(SettingsTab_default, {
										site: site.value,
										onReload: load
									}, null, 8, ["site"])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [
							createVNode(TabsList_default, { class: "flex h-auto w-full flex-wrap justify-start gap-1" }, {
								default: withCtx(() => [
									createVNode(TabsTrigger_default, { value: "overview" }, {
										default: withCtx(() => [createTextVNode("Overview")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "files" }, {
										default: withCtx(() => [createTextVNode("Files")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "logs" }, {
										default: withCtx(() => [createTextVNode("Logs")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "php" }, {
										default: withCtx(() => [createTextVNode("PHP Settings")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "ssl" }, {
										default: withCtx(() => [createTextVNode("SSL")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "security" }, {
										default: withCtx(() => [createTextVNode("Security")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "redirects" }, {
										default: withCtx(() => [createTextVNode("Redirects")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "cron" }, {
										default: withCtx(() => [createTextVNode("Cron Jobs")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "database" }, {
										default: withCtx(() => [createTextVNode("Database")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "settings" }, {
										default: withCtx(() => [createTextVNode("Settings")]),
										_: 1
									})
								]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "overview" }, {
								default: withCtx(() => [createVNode(OverviewTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "files" }, {
								default: withCtx(() => [createVNode(FilesTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "logs" }, {
								default: withCtx(() => [createVNode(LogsTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "php" }, {
								default: withCtx(() => [createVNode(PhpTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "ssl" }, {
								default: withCtx(() => [createVNode(SslTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "security" }, {
								default: withCtx(() => [createVNode(SecurityTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "redirects" }, {
								default: withCtx(() => [createVNode(RedirectsTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "cron" }, {
								default: withCtx(() => [createVNode(CronTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "database" }, {
								default: withCtx(() => [createVNode(DatabaseTab_default, { site: site.value }, null, 8, ["site"])]),
								_: 1
							}),
							createVNode(TabsContent_default, { value: "settings" }, {
								default: withCtx(() => [createVNode(SettingsTab_default, {
									site: site.value,
									onReload: load
								}, null, 8, ["site"])]),
								_: 1
							})
						];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/websites/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/websites/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-B-6KXyqo.mjs.map
