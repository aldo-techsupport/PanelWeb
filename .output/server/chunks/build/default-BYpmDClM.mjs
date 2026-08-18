import { N as NuxtLink, a as useState } from '../virtual/entry.mjs';
import { c as cn } from './utils-BfrtGQwS.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { D as DropdownMenu_default, a as DropdownMenuTrigger_default, b as DropdownMenuContent_default, d as DropdownMenuSeparator_default, c as DropdownMenuItem_default } from './DropdownMenuSeparator-Cc-xiNPx.mjs';
import { m as minutesAgo, h as hoursAgo, d as daysAgo } from './helpers-DOEFHo2z.mjs';
import { defineComponent, ref, watch, computed, mergeProps, withCtx, unref, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, renderSlot, resolveDynamicComponent, useSSRContext } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { defineStore } from 'pinia';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderSlot, ssrRenderVNode } from 'vue/server-renderer';
import { CircleDashed, Menu, ChevronRight, Sun, Moon, Bell, Settings, LogOut, LayoutDashboard, Server, Activity, Globe, Database, FolderOpen, FileText, ShieldCheck, CalendarClock, Store, Braces, Zap, Waypoints, Container, Archive, ListChecks, ListFilter, SquareTerminal, Shield, Key, Lock, Bot, RefreshCw, ChevronsRight, ChevronsLeft, X } from '@lucide/vue';
import { useForwardPropsEmits, DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogClose, DialogTitle, TooltipProvider, TooltipRoot, TooltipTrigger, TooltipPortal, TooltipContent, DropdownMenuLabel } from 'reka-ui';
import { Toaster } from 'vue-sonner';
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
import 'unhead/utils';
import 'clsx';
import 'tailwind-merge';
import 'class-variance-authority';

//#region node_modules/@nuxtjs/color-mode/dist/runtime/composables.js
var useColorMode = () => {
	return useState("color-mode").value;
};
//#endregion
//#region app/components/ui/tooltip/Tooltip.vue?vue&type=script&setup=true&lang.ts
var Tooltip_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Tooltip",
	__ssrInlineRender: true,
	props: {
		text: {},
		side: { default: "top" },
		align: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		delayDuration: { default: 200 }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(TooltipProvider), mergeProps({ "delay-duration": __props.delayDuration }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(TooltipRoot), null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(TooltipTrigger), { "as-child": "" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
										else return [renderSlot(_ctx.$slots, "default")];
									}),
									_: 3
								}, _parent, _scopeId));
								_push(ssrRenderComponent(unref(TooltipPortal), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(TooltipContent), {
											side: __props.side,
											align: __props.align,
											"side-offset": 6,
											class: unref(cn)("z-50 overflow-hidden rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95", props.class)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) ssrRenderSlot(_ctx.$slots, "content", {}, () => {
													_push(`${ssrInterpolate(__props.text)}`);
												}, _push, _parent, _scopeId);
												else return [renderSlot(_ctx.$slots, "content", {}, () => [createTextVNode(toDisplayString(__props.text), 1)])];
											}),
											_: 3
										}, _parent, _scopeId));
										else return [createVNode(unref(TooltipContent), {
											side: __props.side,
											align: __props.align,
											"side-offset": 6,
											class: unref(cn)("z-50 overflow-hidden rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95", props.class)
										}, {
											default: withCtx(() => [renderSlot(_ctx.$slots, "content", {}, () => [createTextVNode(toDisplayString(__props.text), 1)])]),
											_: 3
										}, 8, [
											"side",
											"align",
											"class"
										])];
									}),
									_: 3
								}, _parent, _scopeId));
							} else return [createVNode(unref(TooltipTrigger), { "as-child": "" }, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
								_: 3
							}), createVNode(unref(TooltipPortal), null, {
								default: withCtx(() => [createVNode(unref(TooltipContent), {
									side: __props.side,
									align: __props.align,
									"side-offset": 6,
									class: unref(cn)("z-50 overflow-hidden rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95", props.class)
								}, {
									default: withCtx(() => [renderSlot(_ctx.$slots, "content", {}, () => [createTextVNode(toDisplayString(__props.text), 1)])]),
									_: 3
								}, 8, [
									"side",
									"align",
									"class"
								])]),
								_: 3
							})];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(TooltipRoot), null, {
						default: withCtx(() => [createVNode(unref(TooltipTrigger), { "as-child": "" }, {
							default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
							_: 3
						}), createVNode(unref(TooltipPortal), null, {
							default: withCtx(() => [createVNode(unref(TooltipContent), {
								side: __props.side,
								align: __props.align,
								"side-offset": 6,
								class: unref(cn)("z-50 overflow-hidden rounded-md bg-foreground px-3 py-1.5 text-xs text-background animate-in fade-in-0 zoom-in-95", props.class)
							}, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "content", {}, () => [createTextVNode(toDisplayString(__props.text), 1)])]),
								_: 3
							}, 8, [
								"side",
								"align",
								"class"
							])]),
							_: 3
						})]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/tooltip/Tooltip.vue
var _sfc_setup$10 = Tooltip_vue_vue_type_script_setup_true_lang_default.setup;
Tooltip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/tooltip/Tooltip.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var Tooltip_default = Object.assign(Tooltip_vue_vue_type_script_setup_true_lang_default, { __name: "UiTooltip" });
//#endregion
//#region app/composables/navigation.ts
var navGroups = [
	{
		label: "Overview",
		items: [
			{
				title: "Dashboard",
				to: "/",
				icon: LayoutDashboard
			},
			{
				title: "Server Info",
				to: "/server",
				icon: Server
			},
			{
				title: "Monitoring",
				to: "/monitoring",
				icon: Activity
			},
			{
				title: "Processes",
				to: "/processes",
				icon: Activity
			}
		]
	},
	{
		label: "Hosting",
		items: [
			{
				title: "Websites",
				to: "/websites",
				icon: Globe
			},
			{
				title: "Domains",
				to: "/domains",
				icon: Globe
			},
			{
				title: "DNS",
				to: "/dns",
				icon: Globe
			},
			{
				title: "Databases",
				to: "/databases",
				icon: Database
			},
			{
				title: "FTP",
				to: "/ftp",
				icon: FolderOpen
			},
			{
				title: "Mail",
				to: "/mail",
				icon: FileText
			},
			{
				title: "File Manager",
				to: "/files",
				icon: FolderOpen
			},
			{
				title: "SSL",
				to: "/ssl",
				icon: ShieldCheck
			},
			{
				title: "Expiration",
				to: "/expiration",
				icon: CalendarClock
			}
		]
	},
	{
		label: "Applications",
		items: [{
			title: "App Store",
			to: "/app-store",
			icon: Store
		}]
	},
	{
		label: "Runtimes",
		items: [
			{
				title: "PHP",
				to: "/php",
				icon: Braces
			},
			{
				title: "Node.js",
				to: "/node",
				icon: Zap
			},
			{
				title: "Python",
				to: "/python",
				icon: Braces
			},
			{
				title: "Nginx",
				to: "/nginx",
				icon: Waypoints
			},
			{
				title: "Apache",
				to: "/apache",
				icon: Waypoints
			},
			{
				title: "Redis",
				to: "/redis",
				icon: Server
			}
		]
	},
	{
		label: "Containers",
		items: [
			{
				title: "Docker",
				to: "/docker",
				icon: Container
			},
			{
				title: "Containers",
				to: "/docker/containers",
				icon: Container
			},
			{
				title: "Images",
				to: "/docker/images",
				icon: Container
			},
			{
				title: "Volumes",
				to: "/docker/volumes",
				icon: Archive
			},
			{
				title: "Networks",
				to: "/docker/networks",
				icon: Waypoints
			}
		]
	},
	{
		label: "Operations",
		items: [
			{
				title: "Services",
				to: "/services",
				icon: ListChecks
			},
			{
				title: "Port Settings",
				to: "/services/port-settings",
				icon: Server
			},
			{
				title: "Tasks",
				to: "/tasks",
				icon: ListFilter
			},
			{
				title: "Cron Jobs",
				to: "/cron",
				icon: CalendarClock
			},
			{
				title: "Logs",
				to: "/logs",
				icon: FileText
			},
			{
				title: "Backups",
				to: "/backups",
				icon: Archive
			},
			{
				title: "Terminal",
				to: "/terminal",
				icon: SquareTerminal
			}
		]
	},
	{
		label: "Security",
		items: [
			{
				title: "Firewall",
				to: "/firewall",
				icon: Shield
			},
			{
				title: "SSH",
				to: "/ssh",
				icon: Key
			},
			{
				title: "Fail2Ban",
				to: "/fail2ban",
				icon: Shield
			},
			{
				title: "Panel Access",
				to: "/panel-access",
				icon: Lock
			},
			{
				title: "Security Audit",
				to: "/security",
				icon: ShieldCheck
			},
			{
				title: "Access Control",
				to: "/access-control",
				icon: Lock
			}
		]
	},
	{
		label: "Intelligence",
		items: [
			{
				title: "AI Agent",
				to: "/agent",
				icon: Bot
			},
			{
				title: "Agent Tasks",
				to: "/agent/tasks",
				icon: Bot
			},
			{
				title: "AI Settings",
				to: "/agent/settings",
				icon: Settings
			}
		]
	},
	{
		label: "System",
		items: [
			{
				title: "Users",
				to: "/users",
				icon: Key
			},
			{
				title: "Plans",
				to: "/plans",
				icon: ListChecks
			},
			{
				title: "Settings",
				to: "/settings",
				icon: Settings
			},
			{
				title: "Updates",
				to: "/updates",
				icon: RefreshCw
			},
			{
				title: "API",
				to: "/api",
				icon: Key
			},
			{
				title: "Notifications",
				to: "/notifications",
				icon: Bell
			},
			{
				title: "About",
				to: "/about",
				icon: CircleDashed
			}
		]
	}
];
var flatNav = navGroups.flatMap((g) => g.items);
function isActiveRoute(currentPath, target) {
	if (target === "/") return currentPath === "/";
	return currentPath === target || currentPath.startsWith(`${target}/`);
}
function titleForPath(path) {
	if (path === "/") return "Dashboard";
	return flatNav.find((item) => item.to !== "/" && (path === item.to || path.startsWith(`${item.to}/`)))?.title ?? null;
}
//#endregion
//#region app/components/AppSidebarNav.vue?vue&type=script&setup=true&lang.ts
var AppSidebarNav_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppSidebarNav",
	__ssrInlineRender: true,
	props: { collapsed: {
		type: Boolean,
		default: false
	} },
	emits: ["navigate"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const route = useRoute();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<nav${ssrRenderAttrs(mergeProps({ class: "flex flex-col gap-4 p-3" }, _attrs))}><!--[-->`);
			ssrRenderList(unref(navGroups), (group) => {
				_push(`<div>`);
				if (!__props.collapsed) _push(`<p class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">${ssrInterpolate(group.label)}</p>`);
				else _push(`<!---->`);
				_push(`<ul class="space-y-0.5"><!--[-->`);
				ssrRenderList(group.items, (item) => {
					_push(`<li>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: item.to,
						title: __props.collapsed ? item.title : void 0,
						class: unref(cn)("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors", __props.collapsed && "justify-center px-2", unref(isActiveRoute)(unref(route).path, item.to) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"),
						onClick: ($event) => emit("navigate", item.to)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.icon), { class: "h-4 w-4 shrink-0" }, null), _parent, _scopeId);
								if (!__props.collapsed) _push(`<span class="truncate"${_scopeId}>${ssrInterpolate(item.title)}</span>`);
								else _push(`<!---->`);
							} else return [(openBlock(), createBlock(resolveDynamicComponent(item.icon), { class: "h-4 w-4 shrink-0" })), !__props.collapsed ? (openBlock(), createBlock("span", {
								key: 0,
								class: "truncate"
							}, toDisplayString(item.title), 1)) : createCommentVNode("", true)];
						}),
						_: 2
					}, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul></div>`);
			});
			_push(`<!--]--></nav>`);
		};
	}
});
//#endregion
//#region app/components/AppSidebarNav.vue
var _sfc_setup$9 = AppSidebarNav_vue_vue_type_script_setup_true_lang_default.setup;
AppSidebarNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSidebarNav.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var AppSidebarNav_default = Object.assign(AppSidebarNav_vue_vue_type_script_setup_true_lang_default, { __name: "AppSidebarNav" });
//#endregion
//#region app/stores/sidebar.ts
var useSidebarStore = defineStore("sidebar", {
	state: () => ({
		collapsed: false,
		mobileOpen: false
	}),
	actions: {
		hydrate() {},
		toggleCollapsed() {
			this.collapsed = !this.collapsed;
		},
		setMobileOpen(open) {
			this.mobileOpen = open;
		}
	}
});
//#endregion
//#region app/components/AppSidebar.vue?vue&type=script&setup=true&lang.ts
var AppSidebar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppSidebar",
	__ssrInlineRender: true,
	setup(__props) {
		const sidebarStore = useSidebarStore();
		const collapsed = computed(() => sidebarStore.collapsed);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<aside${ssrRenderAttrs(mergeProps({ class: unref(cn)("flex h-screen flex-col border-r bg-card transition-[width] duration-200", collapsed.value ? "w-[68px]" : "w-60") }, _attrs))}><div class="${ssrRenderClass(unref(cn)("flex h-14 shrink-0 items-center border-b px-4", collapsed.value && "justify-center px-2"))}">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "flex items-center gap-2 overflow-hidden"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"${_scopeId}>`);
						_push(ssrRenderComponent(unref(CircleDashed), { class: "h-5 w-5" }, null, _parent, _scopeId));
						_push(`</span>`);
						if (!collapsed.value) _push(`<span class="truncate text-base font-semibold tracking-tight"${_scopeId}>MyPanel</span>`);
						else _push(`<!---->`);
					} else return [createVNode("span", { class: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground" }, [createVNode(unref(CircleDashed), { class: "h-5 w-5" })]), !collapsed.value ? (openBlock(), createBlock("span", {
						key: 0,
						class: "truncate text-base font-semibold tracking-tight"
					}, "MyPanel")) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">`);
			_push(ssrRenderComponent(AppSidebarNav_default, { collapsed: collapsed.value }, null, _parent));
			_push(`</div><div class="shrink-0 border-t p-2">`);
			_push(ssrRenderComponent(Tooltip_default, {
				text: collapsed.value ? "Expand sidebar" : "Collapse sidebar",
				side: "right"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "ghost",
						size: "sm",
						class: unref(cn)("w-full justify-start gap-3", collapsed.value && "justify-center px-2"),
						onClick: ($event) => unref(sidebarStore).toggleCollapsed()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (collapsed.value) _push(ssrRenderComponent(unref(ChevronsRight), { class: "h-4 w-4" }, null, _parent, _scopeId));
								else _push(ssrRenderComponent(unref(ChevronsLeft), { class: "h-4 w-4" }, null, _parent, _scopeId));
								if (!collapsed.value) _push(`<span${_scopeId}>Collapse</span>`);
								else _push(`<!---->`);
							} else return [collapsed.value ? (openBlock(), createBlock(unref(ChevronsRight), {
								key: 0,
								class: "h-4 w-4"
							})) : (openBlock(), createBlock(unref(ChevronsLeft), {
								key: 1,
								class: "h-4 w-4"
							})), !collapsed.value ? (openBlock(), createBlock("span", { key: 2 }, "Collapse")) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "ghost",
						size: "sm",
						class: unref(cn)("w-full justify-start gap-3", collapsed.value && "justify-center px-2"),
						onClick: ($event) => unref(sidebarStore).toggleCollapsed()
					}, {
						default: withCtx(() => [collapsed.value ? (openBlock(), createBlock(unref(ChevronsRight), {
							key: 0,
							class: "h-4 w-4"
						})) : (openBlock(), createBlock(unref(ChevronsLeft), {
							key: 1,
							class: "h-4 w-4"
						})), !collapsed.value ? (openBlock(), createBlock("span", { key: 2 }, "Collapse")) : createCommentVNode("", true)]),
						_: 1
					}, 8, ["class", "onClick"])];
				}),
				_: 1
			}, _parent));
			_push(`</div></aside>`);
		};
	}
});
//#endregion
//#region app/components/AppSidebar.vue
var _sfc_setup$8 = AppSidebar_vue_vue_type_script_setup_true_lang_default.setup;
AppSidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSidebar.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var AppSidebar_default = Object.assign(AppSidebar_vue_vue_type_script_setup_true_lang_default, { __name: "AppSidebar" });
//#endregion
//#region app/components/ui/sonner/Sonner.vue?vue&type=script&setup=true&lang.ts
var Sonner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Sonner",
	__ssrInlineRender: true,
	setup(__props) {
		const colorMode = useColorMode();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Toaster), mergeProps({
				theme: unref(colorMode).value,
				class: "toaster group",
				"rich-colors": "",
				position: "top-right",
				"toast-options": { classes: {
					toast: "group toast group-[.toaster]:bg-card group-[.toaster]:text-card-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
					description: "group-[.toast]:text-muted-foreground",
					actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
					cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
				} }
			}, _attrs), null, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/sonner/Sonner.vue
var _sfc_setup$7 = Sonner_vue_vue_type_script_setup_true_lang_default.setup;
Sonner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/sonner/Sonner.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var Sonner_default = Object.assign(Sonner_vue_vue_type_script_setup_true_lang_default, { __name: "UiSonner" });
//#endregion
//#region app/components/ui/sheet/Sheet.vue?vue&type=script&setup=true&lang.ts
var Sheet_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Sheet",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		side: { default: "right" },
		hideClose: { type: Boolean },
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const forwarded = useForwardPropsEmits(props, __emit);
		const sideClasses = {
			left: "inset-y-0 left-0 h-full w-3/4 max-w-sm border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
			right: "inset-y-0 right-0 h-full w-3/4 max-w-sm border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
			top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
			bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogRoot), mergeProps(unref(forwarded), _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(DialogPortal), null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(DialogOverlay), { class: "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(unref(DialogContent), { class: unref(cn)("fixed z-50 gap-4 bg-card shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:duration-300 data-[state=open]:duration-300", sideClasses[__props.side], props.class) }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
											if (!__props.hideClose) _push(ssrRenderComponent(unref(DialogClose), { class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(X), { class: "h-4 w-4" }, null, _parent, _scopeId));
														_push(`<span class="sr-only"${_scopeId}>Close</span>`);
													} else return [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
										} else return [renderSlot(_ctx.$slots, "default"), !__props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
											key: 0,
											class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
										}, {
											default: withCtx(() => [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")]),
											_: 1
										})) : createCommentVNode("", true)];
									}),
									_: 3
								}, _parent, _scopeId));
							} else return [createVNode(unref(DialogOverlay), { class: "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" }), createVNode(unref(DialogContent), { class: unref(cn)("fixed z-50 gap-4 bg-card shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:duration-300 data-[state=open]:duration-300", sideClasses[__props.side], props.class) }, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default"), !__props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
									key: 0,
									class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
								}, {
									default: withCtx(() => [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 3
							}, 8, ["class"])];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(DialogPortal), null, {
						default: withCtx(() => [createVNode(unref(DialogOverlay), { class: "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" }), createVNode(unref(DialogContent), { class: unref(cn)("fixed z-50 gap-4 bg-card shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:duration-300 data-[state=open]:duration-300", sideClasses[__props.side], props.class) }, {
							default: withCtx(() => [renderSlot(_ctx.$slots, "default"), !__props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
								key: 0,
								class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
							}, {
								default: withCtx(() => [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")]),
								_: 1
							})) : createCommentVNode("", true)]),
							_: 3
						}, 8, ["class"])]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/sheet/Sheet.vue
var _sfc_setup$6 = Sheet_vue_vue_type_script_setup_true_lang_default.setup;
Sheet_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/sheet/Sheet.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var Sheet_default = Object.assign(Sheet_vue_vue_type_script_setup_true_lang_default, { __name: "UiSheet" });
//#endregion
//#region app/components/ui/sheet/SheetContent.vue?vue&type=script&setup=true&lang.ts
var SheetContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SheetContent",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		hideClose: { type: Boolean },
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogPortal), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(DialogOverlay), { class: "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" }, null, _parent, _scopeId));
						_push(ssrRenderComponent(unref(DialogContent), { class: unref(cn)("fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-card p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", props.class) }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
									if (!__props.hideClose) _push(ssrRenderComponent(unref(DialogClose), { class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(X), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(`<span class="sr-only"${_scopeId}>Close</span>`);
											} else return [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
								} else return [renderSlot(_ctx.$slots, "default"), !__props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
									key: 0,
									class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
								}, {
									default: withCtx(() => [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")]),
									_: 1
								})) : createCommentVNode("", true)];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode(unref(DialogOverlay), { class: "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" }), createVNode(unref(DialogContent), { class: unref(cn)("fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-card p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", props.class) }, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default"), !__props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
							key: 0,
							class: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
						}, {
							default: withCtx(() => [createVNode(unref(X), { class: "h-4 w-4" }), createVNode("span", { class: "sr-only" }, "Close")]),
							_: 1
						})) : createCommentVNode("", true)]),
						_: 3
					}, 8, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/sheet/SheetContent.vue
var _sfc_setup$5 = SheetContent_vue_vue_type_script_setup_true_lang_default.setup;
SheetContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/sheet/SheetContent.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SheetContent_default = Object.assign(SheetContent_vue_vue_type_script_setup_true_lang_default, { __name: "UiSheetContent" });
//#endregion
//#region app/components/ui/sheet/SheetHeader.vue?vue&type=script&setup=true&lang.ts
var SheetHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SheetHeader",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("flex flex-col space-y-1.5 p-5", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/ui/sheet/SheetHeader.vue
var _sfc_setup$4 = SheetHeader_vue_vue_type_script_setup_true_lang_default.setup;
SheetHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/sheet/SheetHeader.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SheetHeader_default = Object.assign(SheetHeader_vue_vue_type_script_setup_true_lang_default, { __name: "UiSheetHeader" });
//#endregion
//#region app/components/ui/sheet/SheetTitle.vue?vue&type=script&setup=true&lang.ts
var SheetTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SheetTitle",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogTitle), mergeProps({ class: unref(cn)("text-lg font-semibold text-foreground", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/sheet/SheetTitle.vue
var _sfc_setup$3 = SheetTitle_vue_vue_type_script_setup_true_lang_default.setup;
SheetTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/sheet/SheetTitle.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var SheetTitle_default = Object.assign(SheetTitle_vue_vue_type_script_setup_true_lang_default, { __name: "UiSheetTitle" });
//#endregion
//#region app/components/ui/avatar/Avatar.vue?vue&type=script&setup=true&lang.ts
var Avatar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Avatar",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		fallback: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: unref(cn)("relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-primary/15 text-primary items-center justify-center text-sm font-semibold", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, () => {
				_push(`${ssrInterpolate(__props.fallback)}`);
			}, _push, _parent);
			_push(`</span>`);
		};
	}
});
//#endregion
//#region app/components/ui/avatar/Avatar.vue
var _sfc_setup$2 = Avatar_vue_vue_type_script_setup_true_lang_default.setup;
Avatar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/avatar/Avatar.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Avatar_default = Object.assign(Avatar_vue_vue_type_script_setup_true_lang_default, { __name: "UiAvatar" });
//#endregion
//#region app/components/ui/dropdown-menu/DropdownMenuLabel.vue?vue&type=script&setup=true&lang.ts
var DropdownMenuLabel_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DropdownMenuLabel",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DropdownMenuLabel), mergeProps({ class: unref(cn)("px-2 py-1.5 text-sm font-semibold", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/dropdown-menu/DropdownMenuLabel.vue
var _sfc_setup$1 = DropdownMenuLabel_vue_vue_type_script_setup_true_lang_default.setup;
DropdownMenuLabel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/dropdown-menu/DropdownMenuLabel.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var DropdownMenuLabel_default = Object.assign(DropdownMenuLabel_vue_vue_type_script_setup_true_lang_default, { __name: "UiDropdownMenuLabel" });
//#endregion
//#region app/mocks/settings.ts
var notifications = [
	{
		id: "ntf-1",
		title: "SSL certificate expiring soon",
		description: "The certificate for test.com expires in 12 days.",
		level: "warning",
		time: minutesAgo(42),
		read: false
	},
	{
		id: "ntf-2",
		title: "Backup completed",
		description: "example.com full site backup finished successfully (1.4 GB).",
		level: "success",
		time: hoursAgo(6),
		read: false
	},
	{
		id: "ntf-3",
		title: "Suspicious SSH activity blocked",
		description: "Fail2ban banned 203.0.113.42 after repeated failed logins.",
		level: "error",
		time: hoursAgo(29),
		read: true
	},
	{
		id: "ntf-4",
		title: "Update available",
		description: "Apache 2.4.62 and MongoDB 8.0.4 updates are available in the App Store.",
		level: "info",
		time: daysAgo(1),
		read: true
	}
];
var currentUser = {
	id: "user-1",
	name: "Admin",
	email: "admin@mypanel.local",
	role: "admin",
	lastLogin: hoursAgo(3)
};
daysAgo(2);
daysAgo(90), hoursAgo(4), daysAgo(30);
//#endregion
//#region app/stores/notifications.ts
var useNotificationsStore = defineStore("notifications", {
	state: () => ({ items: [...notifications] }),
	getters: { unreadCount: (state) => state.items.filter((n) => !n.read).length },
	actions: {
		markRead(id) {
			const item = this.items.find((n) => n.id === id);
			if (item) item.read = true;
		},
		markAllRead() {
			this.items.forEach((n) => n.read = true);
		},
		clearAll() {
			this.items = [];
		},
		push(item) {
			this.items.unshift({
				...item,
				id: `ntf-${Math.random().toString(36).slice(2, 8)}`,
				time: (/* @__PURE__ */ new Date()).toISOString(),
				read: false
			});
		}
	}
});
//#endregion
//#region app/stores/session.ts
var useSessionStore = defineStore("session", { state: () => ({ user: { ...currentUser } }) });
//#endregion
//#region app/layouts/default.vue?vue&type=script&setup=true&lang.ts
var default_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "default",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const colorMode = useColorMode();
		useSidebarStore();
		const notificationsStore = useNotificationsStore();
		const sessionStore = useSessionStore();
		const mobileOpen = ref(false);
		watch(() => route.path, () => {
			mobileOpen.value = false;
		});
		const breadcrumbs = computed(() => {
			const parts = route.path.split("/").filter(Boolean);
			const crumbs = [{
				title: "Dashboard",
				to: "/"
			}];
			let acc = "";
			for (const part of parts) {
				acc += `/${part}`;
				crumbs.push({
					title: titleForPath(acc) ?? part,
					to: acc
				});
			}
			return crumbs;
		});
		function toggleDark() {
			colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
		}
		function initials(name) {
			return name.split(" ").map((part) => part.charAt(0)).slice(0, 2).join("").toUpperCase();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex h-screen overflow-hidden bg-background text-foreground" }, _attrs))}><div class="hidden md:block">`);
			_push(ssrRenderComponent(AppSidebar_default, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(Sheet_default, {
				open: mobileOpen.value,
				"onUpdate:open": ($event) => mobileOpen.value = $event,
				side: "left",
				"hide-close": ""
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(SheetContent_default, {
						side: "left",
						class: "w-72 p-0",
						"hide-close": ""
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(SheetHeader_default, { class: "h-14 flex-row items-center justify-between space-y-0 border-b px-4" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="flex items-center gap-2"${_scopeId}><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"${_scopeId}>`);
											_push(ssrRenderComponent(unref(CircleDashed), { class: "h-5 w-5" }, null, _parent, _scopeId));
											_push(`</span>`);
											_push(ssrRenderComponent(SheetTitle_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`MyPanel`);
													else return [createTextVNode("MyPanel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(`</div>`);
										} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground" }, [createVNode(unref(CircleDashed), { class: "h-5 w-5" })]), createVNode(SheetTitle_default, null, {
											default: withCtx(() => [createTextVNode("MyPanel")]),
											_: 1
										})])];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="min-h-0 flex-1 overflow-y-auto scrollbar-thin"${_scopeId}>`);
								_push(ssrRenderComponent(AppSidebarNav_default, {
									collapsed: false,
									onNavigate: ($event) => mobileOpen.value = false
								}, null, _parent, _scopeId));
								_push(`</div>`);
							} else return [createVNode(SheetHeader_default, { class: "h-14 flex-row items-center justify-between space-y-0 border-b px-4" }, {
								default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground" }, [createVNode(unref(CircleDashed), { class: "h-5 w-5" })]), createVNode(SheetTitle_default, null, {
									default: withCtx(() => [createTextVNode("MyPanel")]),
									_: 1
								})])]),
								_: 1
							}), createVNode("div", { class: "min-h-0 flex-1 overflow-y-auto scrollbar-thin" }, [createVNode(AppSidebarNav_default, {
								collapsed: false,
								onNavigate: ($event) => mobileOpen.value = false
							}, null, 8, ["onNavigate"])])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(SheetContent_default, {
						side: "left",
						class: "w-72 p-0",
						"hide-close": ""
					}, {
						default: withCtx(() => [createVNode(SheetHeader_default, { class: "h-14 flex-row items-center justify-between space-y-0 border-b px-4" }, {
							default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("span", { class: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground" }, [createVNode(unref(CircleDashed), { class: "h-5 w-5" })]), createVNode(SheetTitle_default, null, {
								default: withCtx(() => [createTextVNode("MyPanel")]),
								_: 1
							})])]),
							_: 1
						}), createVNode("div", { class: "min-h-0 flex-1 overflow-y-auto scrollbar-thin" }, [createVNode(AppSidebarNav_default, {
							collapsed: false,
							onNavigate: ($event) => mobileOpen.value = false
						}, null, 8, ["onNavigate"])])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="flex min-w-0 flex-1 flex-col"><header class="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-4">`);
			_push(ssrRenderComponent(Button_default, {
				variant: "ghost",
				size: "icon-sm",
				class: "md:hidden",
				"aria-label": "Open navigation menu",
				onClick: ($event) => mobileOpen.value = true
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(Menu), { class: "h-5 w-5" }, null, _parent, _scopeId));
					else return [createVNode(unref(Menu), { class: "h-5 w-5" })];
				}),
				_: 1
			}, _parent));
			_push(`<nav class="flex min-w-0 items-center gap-1 text-sm" aria-label="Breadcrumb"><!--[-->`);
			ssrRenderList(breadcrumbs.value, (crumb, i) => {
				_push(`<!--[-->`);
				if (i > 0) _push(ssrRenderComponent(unref(ChevronRight), { class: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: crumb.to,
					class: unref(cn)("max-w-40 truncate hover:text-foreground", i === breadcrumbs.value.length - 1 ? "font-medium text-foreground" : "text-muted-foreground")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(crumb.title)}`);
						else return [createTextVNode(toDisplayString(crumb.title), 1)];
					}),
					_: 2
				}, _parent));
				_push(`<!--]-->`);
			});
			_push(`<!--]--></nav><div class="ml-auto flex items-center gap-1">`);
			_push(ssrRenderComponent(Tooltip_default, { text: unref(colorMode).value === "dark" ? "Switch to light mode" : "Switch to dark mode" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "ghost",
						size: "icon-sm",
						"aria-label": "Toggle theme",
						onClick: toggleDark
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (unref(colorMode).value === "dark") _push(ssrRenderComponent(unref(Sun), { class: "h-4 w-4" }, null, _parent, _scopeId));
								else _push(ssrRenderComponent(unref(Moon), { class: "h-4 w-4" }, null, _parent, _scopeId));
							} else return [unref(colorMode).value === "dark" ? (openBlock(), createBlock(unref(Sun), {
								key: 0,
								class: "h-4 w-4"
							})) : (openBlock(), createBlock(unref(Moon), {
								key: 1,
								class: "h-4 w-4"
							}))];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "ghost",
						size: "icon-sm",
						"aria-label": "Toggle theme",
						onClick: toggleDark
					}, {
						default: withCtx(() => [unref(colorMode).value === "dark" ? (openBlock(), createBlock(unref(Sun), {
							key: 0,
							class: "h-4 w-4"
						})) : (openBlock(), createBlock(unref(Moon), {
							key: 1,
							class: "h-4 w-4"
						}))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(DropdownMenu_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(DropdownMenuTrigger_default, { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, {
									variant: "ghost",
									size: "icon-sm",
									class: "relative",
									"aria-label": "Notifications"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Bell), { class: "h-4 w-4" }, null, _parent, _scopeId));
											if (unref(notificationsStore).unreadCount > 0) _push(`<span class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground"${_scopeId}>${ssrInterpolate(unref(notificationsStore).unreadCount)}</span>`);
											else _push(`<!---->`);
										} else return [createVNode(unref(Bell), { class: "h-4 w-4" }), unref(notificationsStore).unreadCount > 0 ? (openBlock(), createBlock("span", {
											key: 0,
											class: "absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground"
										}, toDisplayString(unref(notificationsStore).unreadCount), 1)) : createCommentVNode("", true)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, {
									variant: "ghost",
									size: "icon-sm",
									class: "relative",
									"aria-label": "Notifications"
								}, {
									default: withCtx(() => [createVNode(unref(Bell), { class: "h-4 w-4" }), unref(notificationsStore).unreadCount > 0 ? (openBlock(), createBlock("span", {
										key: 0,
										class: "absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground"
									}, toDisplayString(unref(notificationsStore).unreadCount), 1)) : createCommentVNode("", true)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(DropdownMenuContent_default, {
							align: "end",
							class: "w-80"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(DropdownMenuLabel_default, { class: "flex items-center justify-between" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(` Notifications `);
												if (unref(notificationsStore).items.length) _push(ssrRenderComponent(Button_default, {
													variant: "ghost",
													size: "sm",
													class: "h-6 px-2 text-xs",
													onClick: ($event) => unref(notificationsStore).markAllRead()
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` Mark all read `);
														else return [createTextVNode(" Mark all read ")];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
											} else return [createTextVNode(" Notifications "), unref(notificationsStore).items.length ? (openBlock(), createBlock(Button_default, {
												key: 0,
												variant: "ghost",
												size: "sm",
												class: "h-6 px-2 text-xs",
												onClick: ($event) => unref(notificationsStore).markAllRead()
											}, {
												default: withCtx(() => [createTextVNode(" Mark all read ")]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
									if (unref(notificationsStore).items.length) {
										_push(`<!--[-->`);
										ssrRenderList(unref(notificationsStore).items.slice(0, 5), (item) => {
											_push(ssrRenderComponent(DropdownMenuItem_default, {
												key: item.id,
												class: "items-start gap-2",
												onSelect: ($event) => unref(notificationsStore).markRead(item.id)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<span class="${ssrRenderClass([{
														"bg-success": item.level === "success",
														"bg-destructive": item.level === "error",
														"bg-warning": item.level === "warning",
														"bg-info": item.level === "info"
													}, "mt-1.5 h-2 w-2 shrink-0 rounded-full"])}"${_scopeId}></span><div class="min-w-0"${_scopeId}><p class="${ssrRenderClass([{ "text-muted-foreground": item.read }, "text-sm font-medium"])}"${_scopeId}>${ssrInterpolate(item.title)}</p><p class="truncate text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(item.description)}</p></div>`);
													else return [createVNode("span", { class: ["mt-1.5 h-2 w-2 shrink-0 rounded-full", {
														"bg-success": item.level === "success",
														"bg-destructive": item.level === "error",
														"bg-warning": item.level === "warning",
														"bg-info": item.level === "info"
													}] }, null, 2), createVNode("div", { class: "min-w-0" }, [createVNode("p", { class: ["text-sm font-medium", { "text-muted-foreground": item.read }] }, toDisplayString(item.title), 3), createVNode("p", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.description), 1)])];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else _push(`<div class="px-2 py-6 text-center text-sm text-muted-foreground"${_scopeId}> No notifications </div>`);
								} else return [
									createVNode(DropdownMenuLabel_default, { class: "flex items-center justify-between" }, {
										default: withCtx(() => [createTextVNode(" Notifications "), unref(notificationsStore).items.length ? (openBlock(), createBlock(Button_default, {
											key: 0,
											variant: "ghost",
											size: "sm",
											class: "h-6 px-2 text-xs",
											onClick: ($event) => unref(notificationsStore).markAllRead()
										}, {
											default: withCtx(() => [createTextVNode(" Mark all read ")]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true)]),
										_: 1
									}),
									createVNode(DropdownMenuSeparator_default),
									unref(notificationsStore).items.length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(unref(notificationsStore).items.slice(0, 5), (item) => {
										return openBlock(), createBlock(DropdownMenuItem_default, {
											key: item.id,
											class: "items-start gap-2",
											onSelect: ($event) => unref(notificationsStore).markRead(item.id)
										}, {
											default: withCtx(() => [createVNode("span", { class: ["mt-1.5 h-2 w-2 shrink-0 rounded-full", {
												"bg-success": item.level === "success",
												"bg-destructive": item.level === "error",
												"bg-warning": item.level === "warning",
												"bg-info": item.level === "info"
											}] }, null, 2), createVNode("div", { class: "min-w-0" }, [createVNode("p", { class: ["text-sm font-medium", { "text-muted-foreground": item.read }] }, toDisplayString(item.title), 3), createVNode("p", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.description), 1)])]),
											_: 2
										}, 1032, ["onSelect"]);
									}), 128)) : (openBlock(), createBlock("div", {
										key: 1,
										class: "px-2 py-6 text-center text-sm text-muted-foreground"
									}, " No notifications "))
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
						default: withCtx(() => [createVNode(Button_default, {
							variant: "ghost",
							size: "icon-sm",
							class: "relative",
							"aria-label": "Notifications"
						}, {
							default: withCtx(() => [createVNode(unref(Bell), { class: "h-4 w-4" }), unref(notificationsStore).unreadCount > 0 ? (openBlock(), createBlock("span", {
								key: 0,
								class: "absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground"
							}, toDisplayString(unref(notificationsStore).unreadCount), 1)) : createCommentVNode("", true)]),
							_: 1
						})]),
						_: 1
					}), createVNode(DropdownMenuContent_default, {
						align: "end",
						class: "w-80"
					}, {
						default: withCtx(() => [
							createVNode(DropdownMenuLabel_default, { class: "flex items-center justify-between" }, {
								default: withCtx(() => [createTextVNode(" Notifications "), unref(notificationsStore).items.length ? (openBlock(), createBlock(Button_default, {
									key: 0,
									variant: "ghost",
									size: "sm",
									class: "h-6 px-2 text-xs",
									onClick: ($event) => unref(notificationsStore).markAllRead()
								}, {
									default: withCtx(() => [createTextVNode(" Mark all read ")]),
									_: 1
								}, 8, ["onClick"])) : createCommentVNode("", true)]),
								_: 1
							}),
							createVNode(DropdownMenuSeparator_default),
							unref(notificationsStore).items.length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(unref(notificationsStore).items.slice(0, 5), (item) => {
								return openBlock(), createBlock(DropdownMenuItem_default, {
									key: item.id,
									class: "items-start gap-2",
									onSelect: ($event) => unref(notificationsStore).markRead(item.id)
								}, {
									default: withCtx(() => [createVNode("span", { class: ["mt-1.5 h-2 w-2 shrink-0 rounded-full", {
										"bg-success": item.level === "success",
										"bg-destructive": item.level === "error",
										"bg-warning": item.level === "warning",
										"bg-info": item.level === "info"
									}] }, null, 2), createVNode("div", { class: "min-w-0" }, [createVNode("p", { class: ["text-sm font-medium", { "text-muted-foreground": item.read }] }, toDisplayString(item.title), 3), createVNode("p", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.description), 1)])]),
									_: 2
								}, 1032, ["onSelect"]);
							}), 128)) : (openBlock(), createBlock("div", {
								key: 1,
								class: "px-2 py-6 text-center text-sm text-muted-foreground"
							}, " No notifications "))
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Separator_default, {
				orientation: "vertical",
				class: "mx-1 h-6"
			}, null, _parent));
			_push(ssrRenderComponent(DropdownMenu_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(DropdownMenuTrigger_default, { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, {
									variant: "ghost",
									size: "sm",
									class: "gap-2 px-2"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Avatar_default, {
												class: "h-7 w-7 text-xs",
												fallback: initials(unref(sessionStore).user.name)
											}, null, _parent, _scopeId));
											_push(`<span class="hidden text-sm font-medium sm:inline"${_scopeId}>${ssrInterpolate(unref(sessionStore).user.name)}</span>`);
										} else return [createVNode(Avatar_default, {
											class: "h-7 w-7 text-xs",
											fallback: initials(unref(sessionStore).user.name)
										}, null, 8, ["fallback"]), createVNode("span", { class: "hidden text-sm font-medium sm:inline" }, toDisplayString(unref(sessionStore).user.name), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, {
									variant: "ghost",
									size: "sm",
									class: "gap-2 px-2"
								}, {
									default: withCtx(() => [createVNode(Avatar_default, {
										class: "h-7 w-7 text-xs",
										fallback: initials(unref(sessionStore).user.name)
									}, null, 8, ["fallback"]), createVNode("span", { class: "hidden text-sm font-medium sm:inline" }, toDisplayString(unref(sessionStore).user.name), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(DropdownMenuContent_default, {
							align: "end",
							class: "w-56"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(DropdownMenuLabel_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<p class="text-sm font-medium"${_scopeId}>${ssrInterpolate(unref(sessionStore).user.name)}</p><p class="text-xs font-normal text-muted-foreground"${_scopeId}>${ssrInterpolate(unref(sessionStore).user.email)}</p>`);
											else return [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(unref(sessionStore).user.name), 1), createVNode("p", { class: "text-xs font-normal text-muted-foreground" }, toDisplayString(unref(sessionStore).user.email), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
									_push(ssrRenderComponent(DropdownMenuItem_default, { onSelect: ($event) => unref(router).push("/settings") }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Settings), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Settings `);
											} else return [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Settings ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DropdownMenuSeparator_default, null, null, _parent, _scopeId));
									_push(ssrRenderComponent(DropdownMenuItem_default, { class: "text-destructive focus:text-destructive" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(LogOut), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Sign out `);
											} else return [createVNode(unref(LogOut), { class: "h-4 w-4" }), createTextVNode(" Sign out ")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(DropdownMenuLabel_default, null, {
										default: withCtx(() => [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(unref(sessionStore).user.name), 1), createVNode("p", { class: "text-xs font-normal text-muted-foreground" }, toDisplayString(unref(sessionStore).user.email), 1)]),
										_: 1
									}),
									createVNode(DropdownMenuSeparator_default),
									createVNode(DropdownMenuItem_default, { onSelect: ($event) => unref(router).push("/settings") }, {
										default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Settings ")]),
										_: 1
									}, 8, ["onSelect"]),
									createVNode(DropdownMenuSeparator_default),
									createVNode(DropdownMenuItem_default, { class: "text-destructive focus:text-destructive" }, {
										default: withCtx(() => [createVNode(unref(LogOut), { class: "h-4 w-4" }), createTextVNode(" Sign out ")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(DropdownMenuTrigger_default, { "as-child": "" }, {
						default: withCtx(() => [createVNode(Button_default, {
							variant: "ghost",
							size: "sm",
							class: "gap-2 px-2"
						}, {
							default: withCtx(() => [createVNode(Avatar_default, {
								class: "h-7 w-7 text-xs",
								fallback: initials(unref(sessionStore).user.name)
							}, null, 8, ["fallback"]), createVNode("span", { class: "hidden text-sm font-medium sm:inline" }, toDisplayString(unref(sessionStore).user.name), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(DropdownMenuContent_default, {
						align: "end",
						class: "w-56"
					}, {
						default: withCtx(() => [
							createVNode(DropdownMenuLabel_default, null, {
								default: withCtx(() => [createVNode("p", { class: "text-sm font-medium" }, toDisplayString(unref(sessionStore).user.name), 1), createVNode("p", { class: "text-xs font-normal text-muted-foreground" }, toDisplayString(unref(sessionStore).user.email), 1)]),
								_: 1
							}),
							createVNode(DropdownMenuSeparator_default),
							createVNode(DropdownMenuItem_default, { onSelect: ($event) => unref(router).push("/settings") }, {
								default: withCtx(() => [createVNode(unref(Settings), { class: "h-4 w-4" }), createTextVNode(" Settings ")]),
								_: 1
							}, 8, ["onSelect"]),
							createVNode(DropdownMenuSeparator_default),
							createVNode(DropdownMenuItem_default, { class: "text-destructive focus:text-destructive" }, {
								default: withCtx(() => [createVNode(unref(LogOut), { class: "h-4 w-4" }), createTextVNode(" Sign out ")]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></header><main class="min-h-0 flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main></div>`);
			_push(ssrRenderComponent(Sonner_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/layouts/default.vue
var _sfc_setup = default_vue_vue_type_script_setup_true_lang_default.setup;
default_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = default_vue_vue_type_script_setup_true_lang_default;

export { default_default as default };
//# sourceMappingURL=default-BYpmDClM.mjs.map
