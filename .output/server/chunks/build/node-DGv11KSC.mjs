import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { a as useNode } from './useRuntimes-CMQLyJG5.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { defineComponent, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Activity, PlayCircle, Square } from '@lucide/vue';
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

//#region app/pages/node.vue?vue&type=script&setup=true&lang.ts
var node_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "node",
	__ssrInlineRender: true,
	setup(__props) {
		const { versions, loading, reload } = useNode();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Node.js",
				description: "Manage Node.js runtimes and versions"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(Activity), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Refresh `);
							} else return [createVNode(unref(Activity), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(Activity), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (!unref(loading) && unref(versions).length === 0) _push(ssrRenderComponent(Alert_default, { variant: "info" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` No Node.js versions detected. The server agent will report installed versions. `);
					else return [createTextVNode(" No Node.js versions detected. The server agent will report installed versions. ")];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div class="space-y-4"><!--[-->`);
				ssrRenderList(unref(versions), (ver) => {
					_push(ssrRenderComponent(Card_default, {
						key: ver.id,
						class: "cursor-pointer transition-colors hover:border-primary/50"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex items-center justify-between"${_scopeId}><div class="space-y-1"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="font-semibold"${_scopeId}>${ssrInterpolate(ver.name)}</span>`);
										_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(ver.version)}`);
												else return [createTextVNode(toDisplayString(ver.version), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed")}`);
												else return [createTextVNode(toDisplayString(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div><p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(ver.configPath)}</p></div><div class="flex items-center gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											size: "sm",
											onClick: ($event) => _ctx.$emit("install", ver)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Install`);
												else return [createTextVNode("Install")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											size: "sm",
											disabled: !ver.installed,
											onClick: ($event) => _ctx.$emit("uninstall", ver.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Uninstall`);
												else return [createTextVNode("Uninstall")];
											}),
											_: 2
										}, _parent, _scopeId));
										if (ver.installed) _push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => _ctx.$emit("restart")
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(PlayCircle), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
												else return [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										if (ver.installed && !ver.active) _push(ssrRenderComponent(Button_default, {
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => _ctx.$emit("enable", ver)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(Square), { class: "h-4 w-4" }, null, _parent, _scopeId));
												else return [createVNode(unref(Square), { class: "h-4 w-4" })];
											}),
											_: 2
										}, _parent, _scopeId));
										else _push(`<!---->`);
										_push(`</div></div>`);
										_push(ssrRenderComponent(Separator_default, { class: "my-3" }, null, _parent, _scopeId));
										_push(`<div class="grid gap-3 md:grid-cols-4"${_scopeId}><div${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Config Path</p><code class="rounded bg-muted px-2 py-1 font-mono text-xs break-all"${_scopeId}>${ssrInterpolate(ver.configPath)}</code></div>`);
										if (ver.port) {
											_push(`<div${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Port</p>`);
											_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(ver.port)}`);
													else return [createTextVNode(toDisplayString(ver.port), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`</div>`);
										} else _push(`<!---->`);
										_push(`<div${_scopeId}><p class="text-xs text-muted-foreground"${_scopeId}>Status</p>`);
										_push(ssrRenderComponent(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(ver.status?.toUpperCase() || "-")}`);
												else return [createTextVNode(toDisplayString(ver.status?.toUpperCase() || "-"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div>`);
									} else return [
										createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "space-y-1" }, [createVNode("div", { class: "flex items-center gap-2" }, [
											createVNode("span", { class: "font-semibold" }, toDisplayString(ver.name), 1),
											createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(ver.version), 1)]),
												_: 2
											}, 1024),
											createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed"), 1)]),
												_: 2
											}, 1032, ["variant"])
										]), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(ver.configPath), 1)]), createVNode("div", { class: "flex items-center gap-2" }, [
											createVNode(Button_default, {
												variant: "outline",
												size: "sm",
												onClick: ($event) => _ctx.$emit("install", ver)
											}, {
												default: withCtx(() => [createTextVNode("Install")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(Button_default, {
												variant: "outline",
												size: "sm",
												disabled: !ver.installed,
												onClick: ($event) => _ctx.$emit("uninstall", ver.id)
											}, {
												default: withCtx(() => [createTextVNode("Uninstall")]),
												_: 1
											}, 8, ["disabled", "onClick"]),
											ver.installed ? (openBlock(), createBlock(Button_default, {
												key: 0,
												variant: "ghost",
												size: "icon-sm",
												onClick: ($event) => _ctx.$emit("restart")
											}, {
												default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true),
											ver.installed && !ver.active ? (openBlock(), createBlock(Button_default, {
												key: 1,
												variant: "ghost",
												size: "icon-sm",
												onClick: ($event) => _ctx.$emit("enable", ver)
											}, {
												default: withCtx(() => [createVNode(unref(Square), { class: "h-4 w-4" })]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("", true)
										])]),
										createVNode(Separator_default, { class: "my-3" }),
										createVNode("div", { class: "grid gap-3 md:grid-cols-4" }, [
											createVNode("div", null, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Config Path"), createVNode("code", { class: "rounded bg-muted px-2 py-1 font-mono text-xs break-all" }, toDisplayString(ver.configPath), 1)]),
											ver.port ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Port"), createVNode(Badge_default, { variant: "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(ver.port), 1)]),
												_: 2
											}, 1024)])) : createCommentVNode("", true),
											createVNode("div", null, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Status"), createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(ver.status?.toUpperCase() || "-"), 1)]),
												_: 2
											}, 1032, ["variant"])])
										])
									];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(CardContent_default, { class: "p-5" }, {
								default: withCtx(() => [
									createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "space-y-1" }, [createVNode("div", { class: "flex items-center gap-2" }, [
										createVNode("span", { class: "font-semibold" }, toDisplayString(ver.name), 1),
										createVNode(Badge_default, { variant: "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.version), 1)]),
											_: 2
										}, 1024),
										createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed"), 1)]),
											_: 2
										}, 1032, ["variant"])
									]), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(ver.configPath), 1)]), createVNode("div", { class: "flex items-center gap-2" }, [
										createVNode(Button_default, {
											variant: "outline",
											size: "sm",
											onClick: ($event) => _ctx.$emit("install", ver)
										}, {
											default: withCtx(() => [createTextVNode("Install")]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(Button_default, {
											variant: "outline",
											size: "sm",
											disabled: !ver.installed,
											onClick: ($event) => _ctx.$emit("uninstall", ver.id)
										}, {
											default: withCtx(() => [createTextVNode("Uninstall")]),
											_: 1
										}, 8, ["disabled", "onClick"]),
										ver.installed ? (openBlock(), createBlock(Button_default, {
											key: 0,
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => _ctx.$emit("restart")
										}, {
											default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true),
										ver.installed && !ver.active ? (openBlock(), createBlock(Button_default, {
											key: 1,
											variant: "ghost",
											size: "icon-sm",
											onClick: ($event) => _ctx.$emit("enable", ver)
										}, {
											default: withCtx(() => [createVNode(unref(Square), { class: "h-4 w-4" })]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("", true)
									])]),
									createVNode(Separator_default, { class: "my-3" }),
									createVNode("div", { class: "grid gap-3 md:grid-cols-4" }, [
										createVNode("div", null, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Config Path"), createVNode("code", { class: "rounded bg-muted px-2 py-1 font-mono text-xs break-all" }, toDisplayString(ver.configPath), 1)]),
										ver.port ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Port"), createVNode(Badge_default, { variant: "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.port), 1)]),
											_: 2
										}, 1024)])) : createCommentVNode("", true),
										createVNode("div", null, [createVNode("p", { class: "text-xs text-muted-foreground" }, "Status"), createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.status?.toUpperCase() || "-"), 1)]),
											_: 2
										}, 1032, ["variant"])])
									])
								]),
								_: 2
							}, 1024)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--><!--[-->`);
				ssrRenderList(3, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: `sk-${n}`,
						style: unref(loading) ? null : { display: "none" },
						class: "h-28 rounded-md border p-4"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/node.vue
var _sfc_setup = node_vue_vue_type_script_setup_true_lang_default.setup;
node_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/node.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var node_default = node_vue_vue_type_script_setup_true_lang_default;

export { node_default as default };
//# sourceMappingURL=node-DGv11KSC.mjs.map
