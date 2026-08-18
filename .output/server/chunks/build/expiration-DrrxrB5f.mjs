import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { u as useExpiration } from './useModules-BRVIweGk.mjs';
import { u as useWebsites } from './useWebsites-D1HvI7Up.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
import { RefreshCw, CalendarClock, CheckCircle2, AlertTriangle, XCircle, Ban, Plus, PlayCircle, PauseCircle } from '@lucide/vue';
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
import './api-0DQVgFcn.mjs';
import './modules-zpi8hKhr.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/types/modules.ts
var EXPIRATION_PRESETS = [
	{
		label: "7 days",
		days: 7
	},
	{
		label: "30 days",
		days: 30
	},
	{
		label: "90 days",
		days: 90
	},
	{
		label: "180 days",
		days: 180
	},
	{
		label: "365 days",
		days: 365
	}
];
//#endregion
//#region app/pages/expiration.vue?vue&type=script&setup=true&lang.ts
var expiration_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "expiration",
	__ssrInlineRender: true,
	setup(__props) {
		const { expirations, summary, loading, error, reload, extend, suspend, reactivate, daysUntil } = useExpiration();
		const { websites } = useWebsites();
		const filter = ref("all");
		const sortBy = ref("expiration");
		const selectedIds = ref([]);
		const extendTarget = ref(null);
		const suspendTarget = ref(null);
		const extendDays = ref(30);
		const websiteMap = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const w of websites.value) map.set(w.id, w.domain);
			return map;
		});
		const filtered = computed(() => {
			let list = expirations.value;
			if (filter.value !== "all") list = list.filter((e) => e.status === filter.value);
			return [...list].sort((a, b) => {
				if (sortBy.value === "domain") return (websiteMap.value.get(a.websiteId) ?? "").localeCompare(websiteMap.value.get(b.websiteId) ?? "");
				const da = daysUntil(a);
				const db = daysUntil(b);
				if (da === null) return 1;
				if (db === null) return -1;
				return da - db;
			});
		});
		function statusVariant(status) {
			switch (status) {
				case "active": return "success";
				case "expiring-soon": return "warning";
				case "grace-period": return "warning";
				case "expired": return "destructive";
				case "suspended": return "secondary";
			}
		}
		function daysRemainingClass(exp) {
			const days = daysUntil(exp);
			if (days === null) return "text-muted-foreground";
			if (days < 0) return "text-destructive font-semibold";
			if (days <= 7) return "text-destructive font-semibold";
			if (days <= 30) return "text-warning font-medium";
			return "text-foreground";
		}
		function formatDays(exp) {
			const days = daysUntil(exp);
			if (days === null) return "Unlimited";
			if (days < 0) return `Expired ${Math.abs(days)}d ago`;
			return `${days} days`;
		}
		async function handleExtend() {
			if (!extendTarget.value) return;
			const ok = await extend(extendTarget.value.websiteId, extendDays.value);
			extendTarget.value = null;
			if (ok) toast.success(`Website extended by ${extendDays.value} days`);
		}
		async function handleSuspend() {
			if (!suspendTarget.value) return;
			const ok = await suspend(suspendTarget.value.websiteId);
			suspendTarget.value = null;
			if (ok) toast.success("Website suspended", { description: "Files and databases are preserved. The suspension page is now served." });
		}
		async function handleReactivate(exp) {
			if (await reactivate(exp.websiteId)) toast.success("Website reactivated");
		}
		function toggleSelect(id) {
			const idx = selectedIds.value.indexOf(id);
			if (idx >= 0) selectedIds.value.splice(idx, 1);
			else selectedIds.value.push(id);
		}
		async function bulkExtend() {
			for (const id of selectedIds.value) await extend(id, extendDays.value);
			toast.success(`${selectedIds.value.length} websites extended by ${extendDays.value} days`);
			selectedIds.value = [];
		}
		async function bulkSuspend() {
			for (const id of selectedIds.value) await suspend(id);
			toast.success(`${selectedIds.value.length} websites suspended`);
			selectedIds.value = [];
		}
		async function bulkReactivate() {
			for (const id of selectedIds.value) await reactivate(id);
			toast.success(`${selectedIds.value.length} websites reactivated`);
			selectedIds.value = [];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Expiration",
				description: "Website expiration, suspension and renewal management"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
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
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mb-4 grid gap-4 md:grid-cols-5">`);
			_push(ssrRenderComponent(Card_default, {
				class: ["cursor-pointer", { "ring-1 ring-primary": filter.value === "all" }],
				onClick: ($event) => filter.value = "all"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Total</p>`);
								_push(ssrRenderComponent(unref(CalendarClock), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(summary).total)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total"), createVNode(unref(CalendarClock), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).total), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total"), createVNode(unref(CalendarClock), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).total), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, {
				class: ["cursor-pointer", { "ring-1 ring-primary": filter.value === "active" }],
				onClick: ($event) => filter.value = "active"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Active</p>`);
								_push(ssrRenderComponent(unref(CheckCircle2), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(summary).active)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active"), createVNode(unref(CheckCircle2), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).active), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Active"), createVNode(unref(CheckCircle2), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).active), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, {
				class: ["cursor-pointer", { "ring-1 ring-primary": filter.value === "expiring-soon" }],
				onClick: ($event) => filter.value = "expiring-soon"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Expiring</p>`);
								_push(ssrRenderComponent(unref(AlertTriangle), { class: "h-4 w-4 text-warning" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(summary).expiringSoon)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expiring"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-warning" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).expiringSoon), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expiring"), createVNode(unref(AlertTriangle), { class: "h-4 w-4 text-warning" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).expiringSoon), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, {
				class: ["cursor-pointer", { "ring-1 ring-primary": filter.value === "expired" || filter.value === "grace-period" }],
				onClick: ($event) => filter.value = "expired"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Expired</p>`);
								_push(ssrRenderComponent(unref(XCircle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(summary).expired + unref(summary).gracePeriod)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expired"), createVNode(unref(XCircle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).expired + unref(summary).gracePeriod), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Expired"), createVNode(unref(XCircle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).expired + unref(summary).gracePeriod), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, {
				class: ["cursor-pointer", { "ring-1 ring-primary": filter.value === "suspended" }],
				onClick: ($event) => filter.value = "suspended"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Suspended</p>`);
								_push(ssrRenderComponent(unref(Ban), { class: "h-4 w-4 text-muted-foreground" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(summary).suspended)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Suspended"), createVNode(unref(Ban), { class: "h-4 w-4 text-muted-foreground" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).suspended), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-4" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Suspended"), createVNode(unref(Ban), { class: "h-4 w-4 text-muted-foreground" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(summary).suspended), 1)]),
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
			else {
				_push(`<!--[--><div class="mb-4 flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2">`);
				_push(ssrRenderComponent(Select_default, {
					modelValue: sortBy.value,
					"onUpdate:modelValue": ($event) => sortBy.value = $event
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(SelectTrigger_default, { class: "w-48" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "Sort by" }, null, _parent, _scopeId));
									else return [createVNode(SelectValue_default, { placeholder: "Sort by" })];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(SelectContent_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(SelectItem_default, { value: "expiration" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Sort: Expiration date`);
												else return [createTextVNode("Sort: Expiration date")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "days" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Sort: Days remaining`);
												else return [createTextVNode("Sort: Days remaining")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(ssrRenderComponent(SelectItem_default, { value: "domain" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Sort: Domain`);
												else return [createTextVNode("Sort: Domain")];
											}),
											_: 1
										}, _parent, _scopeId));
									} else return [
										createVNode(SelectItem_default, { value: "expiration" }, {
											default: withCtx(() => [createTextVNode("Sort: Expiration date")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "days" }, {
											default: withCtx(() => [createTextVNode("Sort: Days remaining")]),
											_: 1
										}),
										createVNode(SelectItem_default, { value: "domain" }, {
											default: withCtx(() => [createTextVNode("Sort: Domain")]),
											_: 1
										})
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(SelectTrigger_default, { class: "w-48" }, {
							default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "Sort by" })]),
							_: 1
						}), createVNode(SelectContent_default, null, {
							default: withCtx(() => [
								createVNode(SelectItem_default, { value: "expiration" }, {
									default: withCtx(() => [createTextVNode("Sort: Expiration date")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "days" }, {
									default: withCtx(() => [createTextVNode("Sort: Days remaining")]),
									_: 1
								}),
								createVNode(SelectItem_default, { value: "domain" }, {
									default: withCtx(() => [createTextVNode("Sort: Domain")]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
				if (selectedIds.value.length > 0) {
					_push(`<div class="flex items-center gap-2"><span class="text-sm text-muted-foreground">${ssrInterpolate(selectedIds.value.length)} selected</span>`);
					_push(ssrRenderComponent(Select_default, {
						modelValue: extendDays.value,
						"onUpdate:modelValue": ($event) => extendDays.value = $event
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(SelectTrigger_default, { class: "w-32" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
										else return [createVNode(SelectValue_default)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(SelectContent_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<!--[-->`);
											ssrRenderList(unref(EXPIRATION_PRESETS), (p) => {
												_push(ssrRenderComponent(SelectItem_default, {
													key: p.days,
													value: p.days
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(p.label)}`);
														else return [createTextVNode(toDisplayString(p.label), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
											return openBlock(), createBlock(SelectItem_default, {
												key: p.days,
												value: p.days
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
												_: 2
											}, 1032, ["value"]);
										}), 128))];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode(SelectTrigger_default, { class: "w-32" }, {
								default: withCtx(() => [createVNode(SelectValue_default)]),
								_: 1
							}), createVNode(SelectContent_default, null, {
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
									return openBlock(), createBlock(SelectItem_default, {
										key: p.days,
										value: p.days
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
										_: 2
									}, 1032, ["value"]);
								}), 128))]),
								_: 1
							})];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(Button_default, {
						size: "sm",
						onClick: bulkExtend
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Extend`);
							} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Extend")];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(Button_default, {
						size: "sm",
						variant: "outline",
						onClick: bulkReactivate
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(PlayCircle), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Reactivate`);
							} else return [createVNode(unref(PlayCircle), { class: "h-4 w-4" }), createTextVNode(" Reactivate")];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(Button_default, {
						size: "sm",
						variant: "destructive",
						onClick: bulkSuspend
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(PauseCircle), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Suspend`);
							} else return [createVNode(unref(PauseCircle), { class: "h-4 w-4" }), createTextVNode(" Suspend")];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
				if (unref(loading)) {
					_push(`<div class="space-y-2"><!--[-->`);
					ssrRenderList(5, (n) => {
						_push(ssrRenderComponent(Skeleton_default, {
							key: n,
							class: "h-14 w-full"
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else if (filtered.value.length === 0) _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(EmptyState_default, {
							title: "No websites match this filter",
							description: "Change the filter or add websites first."
						}, null, _parent, _scopeId));
						else return [createVNode(EmptyState_default, {
							title: "No websites match this filter",
							description: "Change the filter or add websites first."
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
																_push(ssrRenderComponent(TableHead_default, { class: "w-10" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`<input type="checkbox"${ssrIncludeBooleanAttr(selectedIds.value.length === filtered.value.length && filtered.value.length > 0) ? " checked" : ""}${_scopeId}>`);
																		else return [createVNode("input", {
																			type: "checkbox",
																			checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
																			onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
																		}, null, 40, ["checked", "onChange"])];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Website`);
																		else return [createTextVNode("Website")];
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
																		if (_push) _push(`Start Date`);
																		else return [createTextVNode("Start Date")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Expiration`);
																		else return [createTextVNode("Expiration")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Days Left`);
																		else return [createTextVNode("Days Left")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Grace`);
																		else return [createTextVNode("Grace")];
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
																createVNode(TableHead_default, { class: "w-10" }, {
																	default: withCtx(() => [createVNode("input", {
																		type: "checkbox",
																		checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
																		onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
																	}, null, 40, ["checked", "onChange"])]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Website")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Status")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Start Date")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Expiration")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Days Left")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Grace")]),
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
															createVNode(TableHead_default, { class: "w-10" }, {
																default: withCtx(() => [createVNode("input", {
																	type: "checkbox",
																	checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
																	onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
																}, null, 40, ["checked", "onChange"])]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Website")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Start Date")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Expiration")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Days Left")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Grace")]),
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
														ssrRenderList(filtered.value, (exp) => {
															_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<input type="checkbox"${ssrIncludeBooleanAttr(selectedIds.value.includes(exp.websiteId)) ? " checked" : ""}${_scopeId}>`);
																	else return [createVNode("input", {
																		type: "checkbox",
																		checked: selectedIds.value.includes(exp.websiteId),
																		onChange: ($event) => toggleSelect(exp.websiteId)
																	}, null, 40, ["checked", "onChange"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(websiteMap.value.get(exp.websiteId) || exp.websiteId)}`);
																	else return [createTextVNode(toDisplayString(websiteMap.value.get(exp.websiteId) || exp.websiteId), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, { variant: statusVariant(exp.status) }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(exp.status)}`);
																			else return [createTextVNode(toDisplayString(exp.status), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, { variant: statusVariant(exp.status) }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(exp.status), 1)]),
																		_: 2
																	}, 1032, ["variant"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(new Date(exp.startDate).toLocaleDateString())}`);
																	else return [createTextVNode(toDisplayString(new Date(exp.startDate).toLocaleDateString()), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-sm" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited")}`);
																	else return [createTextVNode(toDisplayString(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited"), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<span class="${ssrRenderClass(daysRemainingClass(exp))}"${_scopeId}>${ssrInterpolate(formatDays(exp))}</span>`);
																	else return [createVNode("span", { class: daysRemainingClass(exp) }, toDisplayString(formatDays(exp)), 3)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(exp.gracePeriodDays)}d`);
																	else return [createTextVNode(toDisplayString(exp.gracePeriodDays) + "d", 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex justify-end gap-1"${_scopeId}>`);
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "sm",
																			title: "Extend",
																			onClick: ($event) => {
																				extendTarget.value = exp;
																				extendDays.value = 30;
																			}
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
																				else return [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		if (exp.status === "suspended") _push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "sm",
																			title: "Reactivate",
																			onClick: ($event) => handleReactivate(exp)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(PlayCircle), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
																				else return [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "sm",
																			title: "Suspend",
																			onClick: ($event) => suspendTarget.value = exp
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(PauseCircle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																				else return [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																		variant: "ghost",
																		size: "sm",
																		title: "Extend",
																		onClick: ($event) => {
																			extendTarget.value = exp;
																			extendDays.value = 30;
																		}
																	}, {
																		default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })]),
																		_: 1
																	}, 8, ["onClick"]), exp.status === "suspended" ? (openBlock(), createBlock(Button_default, {
																		key: 0,
																		variant: "ghost",
																		size: "sm",
																		title: "Reactivate",
																		onClick: ($event) => handleReactivate(exp)
																	}, {
																		default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
																		_: 1
																	}, 8, ["onClick"])) : (openBlock(), createBlock(Button_default, {
																		key: 1,
																		variant: "ghost",
																		size: "sm",
																		title: "Suspend",
																		onClick: ($event) => suspendTarget.value = exp
																	}, {
																		default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"]))])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (exp) => {
														return openBlock(), createBlock("tr", {
															key: exp.websiteId,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("input", {
																	type: "checkbox",
																	checked: selectedIds.value.includes(exp.websiteId),
																	onChange: ($event) => toggleSelect(exp.websiteId)
																}, null, 40, ["checked", "onChange"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(websiteMap.value.get(exp.websiteId) || exp.websiteId), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: statusVariant(exp.status) }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(exp.status), 1)]),
																	_: 2
																}, 1032, ["variant"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(new Date(exp.startDate).toLocaleDateString()), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("span", { class: daysRemainingClass(exp) }, toDisplayString(formatDays(exp)), 3)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(exp.gracePeriodDays) + "d", 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "sm",
																	title: "Extend",
																	onClick: ($event) => {
																		extendTarget.value = exp;
																		extendDays.value = 30;
																	}
																}, {
																	default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })]),
																	_: 1
																}, 8, ["onClick"]), exp.status === "suspended" ? (openBlock(), createBlock(Button_default, {
																	key: 0,
																	variant: "ghost",
																	size: "sm",
																	title: "Reactivate",
																	onClick: ($event) => handleReactivate(exp)
																}, {
																	default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
																	_: 1
																}, 8, ["onClick"])) : (openBlock(), createBlock(Button_default, {
																	key: 1,
																	variant: "ghost",
																	size: "sm",
																	title: "Suspend",
																	onClick: ($event) => suspendTarget.value = exp
																}, {
																	default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
																	_: 1
																}, 8, ["onClick"]))])]),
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
													createVNode(TableHead_default, { class: "w-10" }, {
														default: withCtx(() => [createVNode("input", {
															type: "checkbox",
															checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
															onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
														}, null, 40, ["checked", "onChange"])]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Website")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Status")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Start Date")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Expiration")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Days Left")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("Grace")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (exp) => {
												return openBlock(), createBlock("tr", {
													key: exp.websiteId,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("input", {
															type: "checkbox",
															checked: selectedIds.value.includes(exp.websiteId),
															onChange: ($event) => toggleSelect(exp.websiteId)
														}, null, 40, ["checked", "onChange"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(websiteMap.value.get(exp.websiteId) || exp.websiteId), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: statusVariant(exp.status) }, {
															default: withCtx(() => [createTextVNode(toDisplayString(exp.status), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(new Date(exp.startDate).toLocaleDateString()), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("span", { class: daysRemainingClass(exp) }, toDisplayString(formatDays(exp)), 3)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(exp.gracePeriodDays) + "d", 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
															variant: "ghost",
															size: "sm",
															title: "Extend",
															onClick: ($event) => {
																extendTarget.value = exp;
																extendDays.value = 30;
															}
														}, {
															default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })]),
															_: 1
														}, 8, ["onClick"]), exp.status === "suspended" ? (openBlock(), createBlock(Button_default, {
															key: 0,
															variant: "ghost",
															size: "sm",
															title: "Reactivate",
															onClick: ($event) => handleReactivate(exp)
														}, {
															default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
															_: 1
														}, 8, ["onClick"])) : (openBlock(), createBlock(Button_default, {
															key: 1,
															variant: "ghost",
															size: "sm",
															title: "Suspend",
															onClick: ($event) => suspendTarget.value = exp
														}, {
															default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["onClick"]))])]),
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
												createVNode(TableHead_default, { class: "w-10" }, {
													default: withCtx(() => [createVNode("input", {
														type: "checkbox",
														checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
														onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
													}, null, 40, ["checked", "onChange"])]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Website")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Start Date")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Expiration")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Days Left")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Grace")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (exp) => {
											return openBlock(), createBlock("tr", {
												key: exp.websiteId,
												class: "transition-colors hover:bg-muted/50"
											}, [
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("input", {
														type: "checkbox",
														checked: selectedIds.value.includes(exp.websiteId),
														onChange: ($event) => toggleSelect(exp.websiteId)
													}, null, 40, ["checked", "onChange"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(websiteMap.value.get(exp.websiteId) || exp.websiteId), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: statusVariant(exp.status) }, {
														default: withCtx(() => [createTextVNode(toDisplayString(exp.status), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(new Date(exp.startDate).toLocaleDateString()), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("span", { class: daysRemainingClass(exp) }, toDisplayString(formatDays(exp)), 3)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(exp.gracePeriodDays) + "d", 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
														variant: "ghost",
														size: "sm",
														title: "Extend",
														onClick: ($event) => {
															extendTarget.value = exp;
															extendDays.value = 30;
														}
													}, {
														default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })]),
														_: 1
													}, 8, ["onClick"]), exp.status === "suspended" ? (openBlock(), createBlock(Button_default, {
														key: 0,
														variant: "ghost",
														size: "sm",
														title: "Reactivate",
														onClick: ($event) => handleReactivate(exp)
													}, {
														default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
														_: 1
													}, 8, ["onClick"])) : (openBlock(), createBlock(Button_default, {
														key: 1,
														variant: "ghost",
														size: "sm",
														title: "Suspend",
														onClick: ($event) => suspendTarget.value = exp
													}, {
														default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
														_: 1
													}, 8, ["onClick"]))])]),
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
											createVNode(TableHead_default, { class: "w-10" }, {
												default: withCtx(() => [createVNode("input", {
													type: "checkbox",
													checked: selectedIds.value.length === filtered.value.length && filtered.value.length > 0,
													onChange: ($event) => selectedIds.value = $event.target.checked ? filtered.value.map((e) => e.websiteId) : []
												}, null, 40, ["checked", "onChange"])]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Website")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Start Date")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Expiration")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Days Left")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Grace")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filtered.value, (exp) => {
										return openBlock(), createBlock("tr", {
											key: exp.websiteId,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("input", {
													type: "checkbox",
													checked: selectedIds.value.includes(exp.websiteId),
													onChange: ($event) => toggleSelect(exp.websiteId)
												}, null, 40, ["checked", "onChange"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(websiteMap.value.get(exp.websiteId) || exp.websiteId), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: statusVariant(exp.status) }, {
													default: withCtx(() => [createTextVNode(toDisplayString(exp.status), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(new Date(exp.startDate).toLocaleDateString()), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(exp.expirationDate ? new Date(exp.expirationDate).toLocaleDateString() : "Unlimited"), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("span", { class: daysRemainingClass(exp) }, toDisplayString(formatDays(exp)), 3)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden text-sm text-muted-foreground lg:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(exp.gracePeriodDays) + "d", 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
													variant: "ghost",
													size: "sm",
													title: "Extend",
													onClick: ($event) => {
														extendTarget.value = exp;
														extendDays.value = 30;
													}
												}, {
													default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4 text-success" })]),
													_: 1
												}, 8, ["onClick"]), exp.status === "suspended" ? (openBlock(), createBlock(Button_default, {
													key: 0,
													variant: "ghost",
													size: "sm",
													title: "Reactivate",
													onClick: ($event) => handleReactivate(exp)
												}, {
													default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
													_: 1
												}, 8, ["onClick"])) : (openBlock(), createBlock(Button_default, {
													key: 1,
													variant: "ghost",
													size: "sm",
													title: "Suspend",
													onClick: ($event) => suspendTarget.value = exp
												}, {
													default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
													_: 1
												}, 8, ["onClick"]))])]),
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
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(Dialog_default, {
				open: !!extendTarget.value,
				"onUpdate:open": ($event) => extendTarget.value = null
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Extend: ${ssrInterpolate(extendTarget.value ? websiteMap.value.get(extendTarget.value.websiteId) : "")}`);
												else return [createTextVNode("Extend: " + toDisplayString(extendTarget.value ? websiteMap.value.get(extendTarget.value.websiteId) : ""), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode("Extend: " + toDisplayString(extendTarget.value ? websiteMap.value.get(extendTarget.value.websiteId) : ""), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Extend By`);
										else return [createTextVNode("Extend By")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: extendDays.value,
									"onUpdate:modelValue": ($event) => extendDays.value = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, { class: "mt-1" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<!--[-->`);
														ssrRenderList(unref(EXPIRATION_PRESETS), (p) => {
															_push(ssrRenderComponent(SelectItem_default, {
																key: p.days,
																value: p.days
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(p.label)}`);
																	else return [createTextVNode(toDisplayString(p.label), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
														return openBlock(), createBlock(SelectItem_default, {
															key: p.days,
															value: p.days
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
															_: 2
														}, 1032, ["value"]);
													}), 128))];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, { class: "mt-1" }, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
												return openBlock(), createBlock(SelectItem_default, {
													key: p.days,
													value: p.days
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
													_: 2
												}, 1032, ["value"]);
											}), 128))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => extendTarget.value = null
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, { onClick: handleExtend }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Extend ${ssrInterpolate(extendDays.value)} Days`);
													else return [createTextVNode("Extend " + toDisplayString(extendDays.value) + " Days", 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => extendTarget.value = null
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleExtend }, {
											default: withCtx(() => [createTextVNode("Extend " + toDisplayString(extendDays.value) + " Days", 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode("Extend: " + toDisplayString(extendTarget.value ? websiteMap.value.get(extendTarget.value.websiteId) : ""), 1)]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Extend By")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: extendDays.value,
									"onUpdate:modelValue": ($event) => extendDays.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, { class: "mt-1" }, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
											return openBlock(), createBlock(SelectItem_default, {
												key: p.days,
												value: p.days
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
												_: 2
											}, 1032, ["value"]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])])]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => extendTarget.value = null
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleExtend }, {
										default: withCtx(() => [createTextVNode("Extend " + toDisplayString(extendDays.value) + " Days", 1)]),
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
									default: withCtx(() => [createTextVNode("Extend: " + toDisplayString(extendTarget.value ? websiteMap.value.get(extendTarget.value.websiteId) : ""), 1)]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
								default: withCtx(() => [createTextVNode("Extend By")]),
								_: 1
							}), createVNode(Select_default, {
								modelValue: extendDays.value,
								"onUpdate:modelValue": ($event) => extendDays.value = $event
							}, {
								default: withCtx(() => [createVNode(SelectTrigger_default, { class: "mt-1" }, {
									default: withCtx(() => [createVNode(SelectValue_default)]),
									_: 1
								}), createVNode(SelectContent_default, null, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(EXPIRATION_PRESETS), (p) => {
										return openBlock(), createBlock(SelectItem_default, {
											key: p.days,
											value: p.days
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(p.label), 1)]),
											_: 2
										}, 1032, ["value"]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							}, 8, ["modelValue", "onUpdate:modelValue"])])]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => extendTarget.value = null
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, { onClick: handleExtend }, {
									default: withCtx(() => [createTextVNode("Extend " + toDisplayString(extendDays.value) + " Days", 1)]),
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
				open: !!suspendTarget.value,
				title: "Suspend website?",
				description: `The suspension page will be served for ${suspendTarget.value ? websiteMap.value.get(suspendTarget.value.websiteId) : ""}. Files and databases are preserved.`,
				"confirm-label": "Suspend",
				"onUpdate:open": ($event) => suspendTarget.value = null,
				onConfirm: handleSuspend
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/expiration.vue
var _sfc_setup = expiration_vue_vue_type_script_setup_true_lang_default.setup;
expiration_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/expiration.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var expiration_default = expiration_vue_vue_type_script_setup_true_lang_default;

export { expiration_default as default };
//# sourceMappingURL=expiration-DrrxrB5f.mjs.map
