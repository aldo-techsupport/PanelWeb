import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { S as Separator_default } from './Separator-DboSLDWC.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { u as useApache } from './useRuntimes-CMQLyJG5.mjs';
import { defineComponent, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { RefreshCw } from '@lucide/vue';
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

//#region app/pages/apache.vue?vue&type=script&setup=true&lang.ts
var apache_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "apache",
	__ssrInlineRender: true,
	setup(__props) {
		const { status, loading, reload } = useApache();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Apache HTTP Server",
				description: "Manage Apache web server configuration and status"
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
								_push(` Reload Status `);
							} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Reload Status ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Reload Status ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (!unref(loading) && unref(status)) _push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between mb-4"${_scopeId}><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Status</p>`);
								_push(ssrRenderComponent(Badge_default, {
									variant: unref(status).status === "running" ? "success" : "secondary",
									class: "mt-1 capitalize"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(unref(status).status)}`);
										else return [createTextVNode(toDisplayString(unref(status).status), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Version</p>`);
								_push(ssrRenderComponent(Badge_default, {
									variant: "secondary",
									class: "mt-1 font-mono"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(unref(status).version)}`);
										else return [createTextVNode(toDisplayString(unref(status).version), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div class="flex gap-2"${_scopeId}>`);
								_push(ssrRenderComponent(Button_default, {
									variant: "outline",
									size: "sm"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Restart`);
										else return [createTextVNode("Restart")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Button_default, {
									variant: "ghost",
									size: "sm"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
										else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" })];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div></div>`);
								_push(ssrRenderComponent(Separator_default, { class: "my-3" }, null, _parent, _scopeId));
								_push(`<div${_scopeId}><p class="mb-1 text-xs text-muted-foreground"${_scopeId}>Configuration File</p><code class="rounded bg-muted px-2 py-1 font-mono text-xs"${_scopeId}>/etc/apache2/apache2.conf</code></div>`);
							} else return [
								createVNode("div", { class: "flex items-center justify-between mb-4" }, [
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Status"), createVNode(Badge_default, {
										variant: unref(status).status === "running" ? "success" : "secondary",
										class: "mt-1 capitalize"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(status).status), 1)]),
										_: 1
									}, 8, ["variant"])]),
									createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Version"), createVNode(Badge_default, {
										variant: "secondary",
										class: "mt-1 font-mono"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(status).version), 1)]),
										_: 1
									})]),
									createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
										variant: "outline",
										size: "sm"
									}, {
										default: withCtx(() => [createTextVNode("Restart")]),
										_: 1
									}), createVNode(Button_default, {
										variant: "ghost",
										size: "sm"
									}, {
										default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
										_: 1
									})])
								]),
								createVNode(Separator_default, { class: "my-3" }),
								createVNode("div", null, [createVNode("p", { class: "mb-1 text-xs text-muted-foreground" }, "Configuration File"), createVNode("code", { class: "rounded bg-muted px-2 py-1 font-mono text-xs" }, "/etc/apache2/apache2.conf")])
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex items-center justify-between mb-4" }, [
								createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Status"), createVNode(Badge_default, {
									variant: unref(status).status === "running" ? "success" : "secondary",
									class: "mt-1 capitalize"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(status).status), 1)]),
									_: 1
								}, 8, ["variant"])]),
								createVNode("div", null, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Version"), createVNode(Badge_default, {
									variant: "secondary",
									class: "mt-1 font-mono"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(status).version), 1)]),
									_: 1
								})]),
								createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
									variant: "outline",
									size: "sm"
								}, {
									default: withCtx(() => [createTextVNode("Restart")]),
									_: 1
								}), createVNode(Button_default, {
									variant: "ghost",
									size: "sm"
								}, {
									default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" })]),
									_: 1
								})])
							]),
							createVNode(Separator_default, { class: "my-3" }),
							createVNode("div", null, [createVNode("p", { class: "mb-1 text-xs text-muted-foreground" }, "Configuration File"), createVNode("code", { class: "rounded bg-muted px-2 py-1 font-mono text-xs" }, "/etc/apache2/apache2.conf")])
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<!--[-->`);
			ssrRenderList(3, (n) => {
				_push(ssrRenderComponent(Skeleton_default, {
					key: `sk-${n}`,
					style: unref(loading) ? null : { display: "none" },
					class: "h-32 rounded-md border p-6"
				}, null, _parent));
			});
			_push(`<!--]--></div>`);
		};
	}
});
//#endregion
//#region app/pages/apache.vue
var _sfc_setup = apache_vue_vue_type_script_setup_true_lang_default.setup;
apache_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/apache.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var apache_default = apache_vue_vue_type_script_setup_true_lang_default;

export { apache_default as default };
//# sourceMappingURL=apache-CiLwhOBK.mjs.map
