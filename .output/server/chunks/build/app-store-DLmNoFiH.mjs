import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { defineComponent, withCtx, createTextVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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
import '@lucide/vue';

//#region app/pages/app-store.vue?vue&type=script&setup=true&lang.ts
var app_store_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app-store",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "App Store",
				description: "Install popular apps and frameworks with one click"
			}, null, _parent));
			_push(ssrRenderComponent(Card_default, { class: "p-0" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(EmptyState_default, {
						icon: "Store",
						title: "App Store",
						description: "Browse available applications like WordPress, Laravel, Docker apps, and more."
					}, {
						action: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(Button_default, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`Browse Apps`);
									else return [createTextVNode("Browse Apps")];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(Button_default, null, {
								default: withCtx(() => [createTextVNode("Browse Apps")]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(EmptyState_default, {
						icon: "Store",
						title: "App Store",
						description: "Browse available applications like WordPress, Laravel, Docker apps, and more."
					}, {
						action: withCtx(() => [createVNode(Button_default, null, {
							default: withCtx(() => [createTextVNode("Browse Apps")]),
							_: 1
						})]),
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
//#region app/pages/app-store.vue
var _sfc_setup = app_store_vue_vue_type_script_setup_true_lang_default.setup;
app_store_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/app-store.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var app_store_default = app_store_vue_vue_type_script_setup_true_lang_default;

export { app_store_default as default };
//# sourceMappingURL=app-store-DLmNoFiH.mjs.map
