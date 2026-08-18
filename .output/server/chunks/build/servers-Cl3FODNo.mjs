import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { C as CardTitle_default } from './CardTitle-D-GfcYYF.mjs';
import { C as CardDescription_default } from './CardDescription-CNfd-mvc.mjs';
import { defineComponent, unref, withCtx, createTextVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { Server } from '@lucide/vue';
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

//#region app/pages/servers.vue?vue&type=script&setup=true&lang.ts
var servers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "servers",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="flex min-h-[60px] items-center gap-2 rounded-lg border bg-muted p-3 text-sm">`);
			_push(ssrRenderComponent(unref(Server), { class: "h-4 w-4" }, null, _parent));
			_push(` Server: <span class="ml-1 font-medium">mypanel-srv-01</span> (103.28.54.17) </div>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Servers",
				description: "Manage your Linux servers in one place"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Add Server`);
							else return [createTextVNode("Add Server")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, null, {
						default: withCtx(() => [createTextVNode("Add Server")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(CardTitle_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Servers (mock)`);
											else return [createTextVNode("Servers (mock)")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(CardDescription_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Total: 1`);
											else return [createTextVNode("Total: 1")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(CardTitle_default, null, {
									default: withCtx(() => [createTextVNode("Servers (mock)")]),
									_: 1
								}), createVNode(CardDescription_default, null, {
									default: withCtx(() => [createTextVNode("Total: 1")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(EmptyState_default, {
									title: "Add a new server",
									description: "Connect your first Linux server to start managing it."
								}, {
									action: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(Button_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Add Server`);
												else return [createTextVNode("Add Server")];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(Button_default, null, {
											default: withCtx(() => [createTextVNode("Add Server")]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(EmptyState_default, {
									title: "Add a new server",
									description: "Connect your first Linux server to start managing it."
								}, {
									action: withCtx(() => [createVNode(Button_default, null, {
										default: withCtx(() => [createTextVNode("Add Server")]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, null, {
						default: withCtx(() => [createVNode(CardTitle_default, null, {
							default: withCtx(() => [createTextVNode("Servers (mock)")]),
							_: 1
						}), createVNode(CardDescription_default, null, {
							default: withCtx(() => [createTextVNode("Total: 1")]),
							_: 1
						})]),
						_: 1
					}), createVNode(CardContent_default, null, {
						default: withCtx(() => [createVNode(EmptyState_default, {
							title: "Add a new server",
							description: "Connect your first Linux server to start managing it."
						}, {
							action: withCtx(() => [createVNode(Button_default, null, {
								default: withCtx(() => [createTextVNode("Add Server")]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><!--]-->`);
		};
	}
});
//#endregion
//#region app/pages/servers.vue
var _sfc_setup = servers_vue_vue_type_script_setup_true_lang_default.setup;
servers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/servers.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var servers_default = servers_vue_vue_type_script_setup_true_lang_default;

export { servers_default as default };
//# sourceMappingURL=servers-Cl3FODNo.mjs.map
