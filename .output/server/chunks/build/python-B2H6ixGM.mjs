import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { b as usePython } from './useRuntimes-CMQLyJG5.mjs';
import { A as Alert_default } from './Alert-CPYr6dVS.mjs';
import { defineComponent, resolveComponent, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Activity } from '@lucide/vue';
import './utils-BfrtGQwS.mjs';
import 'clsx';
import 'tailwind-merge';
import 'class-variance-authority';
import './api-0DQVgFcn.mjs';

//#region app/pages/python.vue?vue&type=script&setup=true&lang.ts
var python_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "python",
	__ssrInlineRender: true,
	setup(__props) {
		const { versions, loading, reload } = usePython();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Button = resolveComponent("Button");
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Python",
				description: "Manage Python runtimes and virtual environments"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_Button, {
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
					else return [createVNode(_component_Button, {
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
					if (_push) _push(` No Python versions detected. The server agent will report installed versions. `);
					else return [createTextVNode(" No Python versions detected. The server agent will report installed versions. ")];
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
										_push(`</div></div><div class="flex gap-2"${_scopeId}>`);
										_push(ssrRenderComponent(_component_Button, {
											variant: "outline",
											size: "sm",
											disabled: !ver.installed
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`Activate Venv`);
												else return [createTextVNode("Activate Venv")];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div></div>`);
									} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "space-y-1" }, [createVNode("div", { class: "flex items-center gap-2" }, [
										createVNode("span", { class: "font-semibold" }, toDisplayString(ver.name), 1),
										createVNode(Badge_default, { variant: "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.version), 1)]),
											_: 2
										}, 1024),
										createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed"), 1)]),
											_: 2
										}, 1032, ["variant"])
									])]), createVNode("div", { class: "flex gap-2" }, [createVNode(_component_Button, {
										variant: "outline",
										size: "sm",
										disabled: !ver.installed
									}, {
										default: withCtx(() => [createTextVNode("Activate Venv")]),
										_: 1
									}, 8, ["disabled"])])])];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(CardContent_default, { class: "p-5" }, {
								default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "space-y-1" }, [createVNode("div", { class: "flex items-center gap-2" }, [
									createVNode("span", { class: "font-semibold" }, toDisplayString(ver.name), 1),
									createVNode(Badge_default, { variant: "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(ver.version), 1)]),
										_: 2
									}, 1024),
									createVNode(Badge_default, { variant: ver.active ? "success" : "secondary" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(ver.installed ? ver.active ? "Active" : "Installed" : "Not Installed"), 1)]),
										_: 2
									}, 1032, ["variant"])
								])]), createVNode("div", { class: "flex gap-2" }, [createVNode(_component_Button, {
									variant: "outline",
									size: "sm",
									disabled: !ver.installed
								}, {
									default: withCtx(() => [createTextVNode("Activate Venv")]),
									_: 1
								}, 8, ["disabled"])])])]),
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
//#region app/pages/python.vue
var _sfc_setup = python_vue_vue_type_script_setup_true_lang_default.setup;
python_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/python.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var python_default = python_vue_vue_type_script_setup_true_lang_default;

export { python_default as default };
//# sourceMappingURL=python-B2H6ixGM.mjs.map
