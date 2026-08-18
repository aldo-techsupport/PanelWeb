import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { c as usePlans, d as plansService } from './useModules-BRVIweGk.mjs';
import { T as Textarea_default } from './Textarea-Buvd_o8D.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Plus, Check, Pencil, Trash2 } from '@lucide/vue';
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

//#region app/pages/plans.vue?vue&type=script&setup=true&lang.ts
var plans_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "plans",
	__ssrInlineRender: true,
	setup(__props) {
		const { plans, users, loading, reload } = usePlans();
		const showPlanDialog = ref(false);
		const editingPlan = ref(null);
		const planToDelete = ref(null);
		const saving = ref(false);
		const emptyForm = {
			name: "",
			description: "",
			storageGB: 5,
			bandwidthGB: 50,
			websiteLimit: 1,
			databaseLimit: 1,
			ftpLimit: 1,
			mailLimit: 5,
			cpuPercent: 25,
			ramMB: 512,
			priceMonthly: 0,
			features: ""
		};
		const form = ref({ ...emptyForm });
		const usersPerPlan = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const u of users.value) map.set(u.planId, (map.get(u.planId) ?? 0) + 1);
			return map;
		});
		function openCreate() {
			editingPlan.value = null;
			form.value = { ...emptyForm };
			showPlanDialog.value = true;
		}
		function openEdit(plan) {
			editingPlan.value = plan;
			form.value = {
				name: plan.name,
				description: plan.description,
				storageGB: plan.storageGB,
				bandwidthGB: plan.bandwidthGB,
				websiteLimit: plan.websiteLimit,
				databaseLimit: plan.databaseLimit,
				ftpLimit: plan.ftpLimit,
				mailLimit: plan.mailLimit,
				cpuPercent: plan.cpuPercent,
				ramMB: plan.ramMB,
				priceMonthly: plan.priceMonthly,
				features: plan.features.join("\n")
			};
			showPlanDialog.value = true;
		}
		async function savePlan() {
			if (!form.value.name) {
				toast.error("Plan name is required");
				return;
			}
			saving.value = true;
			const features = form.value.features.split("\n").map((f) => f.trim()).filter(Boolean);
			try {
				if (editingPlan.value) {
					await plansService.updatePlan(editingPlan.value.id, {
						...form.value,
						features
					});
					toast.success("Plan updated");
				} else {
					await plansService.createPlan({
						...form.value,
						features,
						active: true
					});
					toast.success("Plan created");
				}
				showPlanDialog.value = false;
				await reload();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Failed to save plan");
			} finally {
				saving.value = false;
			}
		}
		async function confirmDelete() {
			if (!planToDelete.value) return;
			try {
				await plansService.deletePlan(planToDelete.value.id);
				toast.success("Plan deleted");
				await reload();
			} catch (e) {
				toast.error(e instanceof Error ? e.message : "Cannot delete plan");
			} finally {
				planToDelete.value = null;
			}
		}
		function limitLabel(n) {
			return n === 0 ? "Unlimited" : String(n);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Plans",
				description: "Hosting plan definitions and resource limits"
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
									_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Refresh `);
								} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							size: "sm",
							onClick: openCreate
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Create Plan `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Create Plan ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"]), createVNode(Button_default, {
						size: "sm",
						onClick: openCreate
					}, {
						default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Create Plan ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) {
				_push(`<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(3, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-80 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else {
				_push(`<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(plans), (plan) => {
					_push(ssrRenderComponent(Card_default, {
						key: plan.id,
						class: "flex flex-col"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex flex-1 flex-col p-5" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="mb-2 flex items-start justify-between"${_scopeId}><div${_scopeId}><h3 class="text-lg font-semibold"${_scopeId}>${ssrInterpolate(plan.name)}</h3><p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(plan.description)}</p></div>`);
										_push(ssrRenderComponent(Badge_default, { variant: plan.active ? "success" : "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(plan.active ? "Active" : "Disabled")}`);
												else return [createTextVNode(toDisplayString(plan.active ? "Active" : "Disabled"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div><div class="my-4"${_scopeId}><span class="text-3xl font-bold"${_scopeId}>\$${ssrInterpolate(plan.priceMonthly)}</span><span class="text-sm text-muted-foreground"${_scopeId}>/month</span></div><ul class="mb-4 flex-1 space-y-2 text-sm"${_scopeId}><li class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(limitLabel(plan.storageGB))} storage</li><li class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(limitLabel(plan.bandwidthGB))} bandwidth</li><li class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(limitLabel(plan.websiteLimit))} websites</li><li class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(limitLabel(plan.databaseLimit))} databases</li><li class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(plan.cpuPercent)}% CPU · ${ssrInterpolate(plan.ramMB)} MB RAM</li><!--[-->`);
										ssrRenderList(plan.features, (f) => {
											_push(`<li class="flex items-center gap-2 text-muted-foreground"${_scopeId}>`);
											_push(ssrRenderComponent(unref(Check), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(` ${ssrInterpolate(f)}</li>`);
										});
										_push(`<!--]--></ul><div class="mb-3 text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(usersPerPlan.value.get(plan.id) ?? 0)} users on this plan </div><div class="flex gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											size: "sm",
											class: "flex-1",
											onClick: ($event) => openEdit(plan)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(Pencil), { class: "h-4 w-4" }, null, _parent, _scopeId));
													_push(` Edit `);
												} else return [createVNode(unref(Pencil), { class: "h-4 w-4" }), createTextVNode(" Edit ")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											disabled: (usersPerPlan.value.get(plan.id) ?? 0) > 0,
											onClick: ($event) => planToDelete.value = plan
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
												else return [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div>`);
									} else return [
										createVNode("div", { class: "mb-2 flex items-start justify-between" }, [createVNode("div", null, [createVNode("h3", { class: "text-lg font-semibold" }, toDisplayString(plan.name), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(plan.description), 1)]), createVNode(Badge_default, { variant: plan.active ? "success" : "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(plan.active ? "Active" : "Disabled"), 1)]),
											_: 2
										}, 1032, ["variant"])]),
										createVNode("div", { class: "my-4" }, [createVNode("span", { class: "text-3xl font-bold" }, "$" + toDisplayString(plan.priceMonthly), 1), createVNode("span", { class: "text-sm text-muted-foreground" }, "/month")]),
										createVNode("ul", { class: "mb-4 flex-1 space-y-2 text-sm" }, [
											createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.storageGB)) + " storage", 1)]),
											createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.bandwidthGB)) + " bandwidth", 1)]),
											createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.websiteLimit)) + " websites", 1)]),
											createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.databaseLimit)) + " databases", 1)]),
											createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(plan.cpuPercent) + "% CPU · " + toDisplayString(plan.ramMB) + " MB RAM", 1)]),
											(openBlock(true), createBlock(Fragment, null, renderList(plan.features, (f) => {
												return openBlock(), createBlock("li", {
													key: f,
													class: "flex items-center gap-2 text-muted-foreground"
												}, [createVNode(unref(Check), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(f), 1)]);
											}), 128))
										]),
										createVNode("div", { class: "mb-3 text-xs text-muted-foreground" }, toDisplayString(usersPerPlan.value.get(plan.id) ?? 0) + " users on this plan ", 1),
										createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
											variant: "outline",
											size: "sm",
											class: "flex-1",
											onClick: ($event) => openEdit(plan)
										}, {
											default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" }), createTextVNode(" Edit ")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											disabled: (usersPerPlan.value.get(plan.id) ?? 0) > 0,
											onClick: ($event) => planToDelete.value = plan
										}, {
											default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
											_: 1
										}, 8, ["disabled", "onClick"])])
									];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(CardContent_default, { class: "flex flex-1 flex-col p-5" }, {
								default: withCtx(() => [
									createVNode("div", { class: "mb-2 flex items-start justify-between" }, [createVNode("div", null, [createVNode("h3", { class: "text-lg font-semibold" }, toDisplayString(plan.name), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(plan.description), 1)]), createVNode(Badge_default, { variant: plan.active ? "success" : "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(plan.active ? "Active" : "Disabled"), 1)]),
										_: 2
									}, 1032, ["variant"])]),
									createVNode("div", { class: "my-4" }, [createVNode("span", { class: "text-3xl font-bold" }, "$" + toDisplayString(plan.priceMonthly), 1), createVNode("span", { class: "text-sm text-muted-foreground" }, "/month")]),
									createVNode("ul", { class: "mb-4 flex-1 space-y-2 text-sm" }, [
										createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.storageGB)) + " storage", 1)]),
										createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.bandwidthGB)) + " bandwidth", 1)]),
										createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.websiteLimit)) + " websites", 1)]),
										createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(limitLabel(plan.databaseLimit)) + " databases", 1)]),
										createVNode("li", { class: "flex items-center gap-2" }, [createVNode(unref(Check), { class: "h-4 w-4 text-success" }), createTextVNode(" " + toDisplayString(plan.cpuPercent) + "% CPU · " + toDisplayString(plan.ramMB) + " MB RAM", 1)]),
										(openBlock(true), createBlock(Fragment, null, renderList(plan.features, (f) => {
											return openBlock(), createBlock("li", {
												key: f,
												class: "flex items-center gap-2 text-muted-foreground"
											}, [createVNode(unref(Check), { class: "h-4 w-4" }), createTextVNode(" " + toDisplayString(f), 1)]);
										}), 128))
									]),
									createVNode("div", { class: "mb-3 text-xs text-muted-foreground" }, toDisplayString(usersPerPlan.value.get(plan.id) ?? 0) + " users on this plan ", 1),
									createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
										variant: "outline",
										size: "sm",
										class: "flex-1",
										onClick: ($event) => openEdit(plan)
									}, {
										default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" }), createTextVNode(" Edit ")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										variant: "ghost",
										size: "icon-sm",
										disabled: (usersPerPlan.value.get(plan.id) ?? 0) > 0,
										onClick: ($event) => planToDelete.value = plan
									}, {
										default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
										_: 1
									}, 8, ["disabled", "onClick"])])
								]),
								_: 2
							}, 1024)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(ssrRenderComponent(Dialog_default, {
				open: showPlanDialog.value,
				"onUpdate:open": ($event) => showPlanDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-lg" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(editingPlan.value ? "Edit Plan" : "Create Plan")}`);
												else return [createTextVNode(toDisplayString(editingPlan.value ? "Edit Plan" : "Create Plan"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(editingPlan.value ? "Edit Plan" : "Create Plan"), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="grid max-h-[60vh] grid-cols-2 gap-4 overflow-y-auto pr-1"${_scopeId}><div class="col-span-2"${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Name *`);
										else return [createTextVNode("Name *")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.name,
									"onUpdate:modelValue": ($event) => form.value.name = $event,
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div class="col-span-2"${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Description`);
										else return [createTextVNode("Description")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Textarea_default, {
									modelValue: form.value.description,
									"onUpdate:modelValue": ($event) => form.value.description = $event,
									rows: "2",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Storage (GB, 0 = unlimited)`);
										else return [createTextVNode("Storage (GB, 0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.storageGB,
									"onUpdate:modelValue": ($event) => form.value.storageGB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Bandwidth (GB, 0 = unlimited)`);
										else return [createTextVNode("Bandwidth (GB, 0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.bandwidthGB,
									"onUpdate:modelValue": ($event) => form.value.bandwidthGB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Websites (0 = unlimited)`);
										else return [createTextVNode("Websites (0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.websiteLimit,
									"onUpdate:modelValue": ($event) => form.value.websiteLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Databases (0 = unlimited)`);
										else return [createTextVNode("Databases (0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.databaseLimit,
									"onUpdate:modelValue": ($event) => form.value.databaseLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`FTP Accounts (0 = unlimited)`);
										else return [createTextVNode("FTP Accounts (0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.ftpLimit,
									"onUpdate:modelValue": ($event) => form.value.ftpLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Mailboxes (0 = unlimited)`);
										else return [createTextVNode("Mailboxes (0 = unlimited)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.mailLimit,
									"onUpdate:modelValue": ($event) => form.value.mailLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`CPU %`);
										else return [createTextVNode("CPU %")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.cpuPercent,
									"onUpdate:modelValue": ($event) => form.value.cpuPercent = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "1",
									max: "100",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`RAM (MB)`);
										else return [createTextVNode("RAM (MB)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.ramMB,
									"onUpdate:modelValue": ($event) => form.value.ramMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "128",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Price (\$/month)`);
										else return [createTextVNode("Price ($/month)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.priceMonthly,
									"onUpdate:modelValue": ($event) => form.value.priceMonthly = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									step: "0.5",
									class: "mt-1"
								}, null, _parent, _scopeId));
								_push(`</div><div class="col-span-2"${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Features (one per line)`);
										else return [createTextVNode("Features (one per line)")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Textarea_default, {
									modelValue: form.value.features,
									"onUpdate:modelValue": ($event) => form.value.features = $event,
									rows: "3",
									class: "mt-1",
									placeholder: "Daily backups\nFree SSL"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => showPlanDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												disabled: saving.value,
												onClick: savePlan
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(saving.value ? "Saving..." : "Save Plan")}`);
													else return [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Plan"), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showPlanDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: savePlan
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Plan"), 1)]),
											_: 1
										}, 8, ["disabled"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(editingPlan.value ? "Edit Plan" : "Create Plan"), 1)]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "grid max-h-[60vh] grid-cols-2 gap-4 overflow-y-auto pr-1" }, [
									createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Name *")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.name,
										"onUpdate:modelValue": ($event) => form.value.name = $event,
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Description")]),
										_: 1
									}), createVNode(Textarea_default, {
										modelValue: form.value.description,
										"onUpdate:modelValue": ($event) => form.value.description = $event,
										rows: "2",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Storage (GB, 0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.storageGB,
										"onUpdate:modelValue": ($event) => form.value.storageGB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Bandwidth (GB, 0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.bandwidthGB,
										"onUpdate:modelValue": ($event) => form.value.bandwidthGB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Websites (0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.websiteLimit,
										"onUpdate:modelValue": ($event) => form.value.websiteLimit = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Databases (0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.databaseLimit,
										"onUpdate:modelValue": ($event) => form.value.databaseLimit = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("FTP Accounts (0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.ftpLimit,
										"onUpdate:modelValue": ($event) => form.value.ftpLimit = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Mailboxes (0 = unlimited)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.mailLimit,
										"onUpdate:modelValue": ($event) => form.value.mailLimit = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("CPU %")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.cpuPercent,
										"onUpdate:modelValue": ($event) => form.value.cpuPercent = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "1",
										max: "100",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("RAM (MB)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.ramMB,
										"onUpdate:modelValue": ($event) => form.value.ramMB = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "128",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Price ($/month)")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.priceMonthly,
										"onUpdate:modelValue": ($event) => form.value.priceMonthly = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0",
										step: "0.5",
										class: "mt-1"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Features (one per line)")]),
										_: 1
									}), createVNode(Textarea_default, {
										modelValue: form.value.features,
										"onUpdate:modelValue": ($event) => form.value.features = $event,
										rows: "3",
										class: "mt-1",
										placeholder: "Daily backups\nFree SSL"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showPlanDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: saving.value,
										onClick: savePlan
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Plan"), 1)]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-lg" }, {
						default: withCtx(() => [
							createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(editingPlan.value ? "Edit Plan" : "Create Plan"), 1)]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "grid max-h-[60vh] grid-cols-2 gap-4 overflow-y-auto pr-1" }, [
								createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Name *")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.name,
									"onUpdate:modelValue": ($event) => form.value.name = $event,
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Description")]),
									_: 1
								}), createVNode(Textarea_default, {
									modelValue: form.value.description,
									"onUpdate:modelValue": ($event) => form.value.description = $event,
									rows: "2",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Storage (GB, 0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.storageGB,
									"onUpdate:modelValue": ($event) => form.value.storageGB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Bandwidth (GB, 0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.bandwidthGB,
									"onUpdate:modelValue": ($event) => form.value.bandwidthGB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Websites (0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.websiteLimit,
									"onUpdate:modelValue": ($event) => form.value.websiteLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Databases (0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.databaseLimit,
									"onUpdate:modelValue": ($event) => form.value.databaseLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("FTP Accounts (0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.ftpLimit,
									"onUpdate:modelValue": ($event) => form.value.ftpLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Mailboxes (0 = unlimited)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.mailLimit,
									"onUpdate:modelValue": ($event) => form.value.mailLimit = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("CPU %")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.cpuPercent,
									"onUpdate:modelValue": ($event) => form.value.cpuPercent = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "1",
									max: "100",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("RAM (MB)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.ramMB,
									"onUpdate:modelValue": ($event) => form.value.ramMB = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "128",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Price ($/month)")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.priceMonthly,
									"onUpdate:modelValue": ($event) => form.value.priceMonthly = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0",
									step: "0.5",
									class: "mt-1"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "col-span-2" }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Features (one per line)")]),
									_: 1
								}), createVNode(Textarea_default, {
									modelValue: form.value.features,
									"onUpdate:modelValue": ($event) => form.value.features = $event,
									rows: "3",
									class: "mt-1",
									placeholder: "Daily backups\nFree SSL"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showPlanDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: savePlan
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : "Save Plan"), 1)]),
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
				open: !!planToDelete.value,
				title: "Delete plan?",
				description: `Plan ${planToDelete.value?.name} will be permanently deleted.`,
				"confirm-label": "Delete",
				"onUpdate:open": ($event) => planToDelete.value = null,
				onConfirm: confirmDelete
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/plans.vue
var _sfc_setup = plans_vue_vue_type_script_setup_true_lang_default.setup;
plans_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/plans.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var plans_default = plans_vue_vue_type_script_setup_true_lang_default;

export { plans_default as default };
//# sourceMappingURL=plans-Bdr0CdFn.mjs.map
