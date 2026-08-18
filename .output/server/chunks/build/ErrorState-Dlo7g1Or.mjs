import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { defineComponent, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { CloudOff, RefreshCw } from '@lucide/vue';

//#region app/components/shared/ErrorState.vue?vue&type=script&setup=true&lang.ts
var ErrorState_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ErrorState",
	__ssrInlineRender: true,
	props: {
		message: { default: "Something went wrong while loading this data." },
		loading: { type: Boolean }
	},
	emits: ["retry"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center justify-center rounded-lg border border-dashed border-destructive/40 bg-destructive/5 px-6 py-14 text-center" }, _attrs))}><div class="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">`);
			_push(ssrRenderComponent(unref(CloudOff), { class: "h-6 w-6 text-destructive" }, null, _parent));
			_push(`</div><h3 class="text-base font-medium"> Failed to load </h3><p class="mt-1 max-w-sm text-sm text-muted-foreground">${ssrInterpolate(__props.message)}</p>`);
			_push(ssrRenderComponent(Button_default, {
				class: "mt-4",
				variant: "outline",
				disabled: __props.loading,
				onClick: ($event) => emit("retry")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": __props.loading }] }, null, _parent, _scopeId));
						_push(` Try again `);
					} else return [createVNode(unref(RefreshCw), { class: ["h-4 w-4", { "animate-spin": __props.loading }] }, null, 8, ["class"]), createTextVNode(" Try again ")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/shared/ErrorState.vue
var _sfc_setup = ErrorState_vue_vue_type_script_setup_true_lang_default.setup;
ErrorState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/ErrorState.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ErrorState_default = Object.assign(ErrorState_vue_vue_type_script_setup_true_lang_default, { __name: "SharedErrorState" });

export { ErrorState_default as E };
//# sourceMappingURL=ErrorState-Dlo7g1Or.mjs.map
