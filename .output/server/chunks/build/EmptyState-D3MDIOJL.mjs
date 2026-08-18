import { defineComponent, mergeProps, createVNode, resolveDynamicComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderVNode, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';
import { Inbox } from '@lucide/vue';

//#region app/components/shared/EmptyState.vue?vue&type=script&setup=true&lang.ts
var EmptyState_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "EmptyState",
	__ssrInlineRender: true,
	props: {
		title: {},
		description: {},
		icon: { default: Inbox }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-14 text-center" }, _attrs))}><div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">`);
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.icon), { class: "h-6 w-6 text-muted-foreground" }, null), _parent);
			_push(`</div><h3 class="text-base font-medium">${ssrInterpolate(__props.title)}</h3>`);
			if (__props.description) _push(`<p class="mt-1 max-w-sm text-sm text-muted-foreground">${ssrInterpolate(__props.description)}</p>`);
			else _push(`<!---->`);
			if (_ctx.$slots.action) {
				_push(`<div class="mt-4">`);
				ssrRenderSlot(_ctx.$slots, "action", {}, null, _push, _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/shared/EmptyState.vue
var _sfc_setup = EmptyState_vue_vue_type_script_setup_true_lang_default.setup;
EmptyState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/EmptyState.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var EmptyState_default = Object.assign(EmptyState_vue_vue_type_script_setup_true_lang_default, { __name: "SharedEmptyState" });

export { EmptyState_default as E };
//# sourceMappingURL=EmptyState-D3MDIOJL.mjs.map
