import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDynamicModelProps } from 'vue/server-renderer';
import { useVModel } from '@vueuse/core';

//#region app/components/ui/input/Input.vue?vue&type=script&setup=true&lang.ts
var Input_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Input",
	__ssrInlineRender: true,
	props: {
		defaultValue: {},
		modelValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		type: { default: "text" },
		placeholder: {},
		disabled: { type: Boolean },
		autocomplete: {},
		spellcheck: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const modelValue = useVModel(props, "modelValue", __emit, {
			passive: true,
			defaultValue: props.defaultValue
		});
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				type: __props.type,
				placeholder: __props.placeholder,
				disabled: __props.disabled,
				autocomplete: __props.autocomplete,
				spellcheck: __props.spellcheck,
				class: unref(cn)("flex h-9 w-full rounded-md border border-input bg-card px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", props.class)
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, unref(modelValue)))))}>`);
		};
	}
});
//#endregion
//#region app/components/ui/input/Input.vue
var _sfc_setup = Input_vue_vue_type_script_setup_true_lang_default.setup;
Input_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/input/Input.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Input_default = Object.assign(Input_vue_vue_type_script_setup_true_lang_default, { __name: "UiInput" });

export { Input_default as I };
//# sourceMappingURL=Input-Dj9AJNlU.mjs.map
