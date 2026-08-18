import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { SelectValue } from 'reka-ui';

//#region app/components/ui/select/SelectValue.vue?vue&type=script&setup=true&lang.ts
var SelectValue_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectValue",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		placeholder: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SelectValue), mergeProps({
				class: unref(cn)(props.class),
				placeholder: __props.placeholder
			}, _attrs), {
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
//#region app/components/ui/select/SelectValue.vue
var _sfc_setup = SelectValue_vue_vue_type_script_setup_true_lang_default.setup;
SelectValue_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/select/SelectValue.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SelectValue_default = Object.assign(SelectValue_vue_vue_type_script_setup_true_lang_default, { __name: "UiSelectValue" });

export { SelectValue_default as S };
//# sourceMappingURL=SelectValue-ijPTefv3.mjs.map
