import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';
import { useVModel } from '@vueuse/core';

//#region app/components/ui/textarea/Textarea.vue?vue&type=script&setup=true&lang.ts
var Textarea_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Textarea",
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
		placeholder: {},
		disabled: { type: Boolean },
		rows: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const modelValue = useVModel(props, "modelValue", __emit, {
			passive: true,
			defaultValue: props.defaultValue
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<textarea${ssrRenderAttrs(mergeProps({
				placeholder: __props.placeholder,
				disabled: __props.disabled,
				rows: __props.rows,
				class: unref(cn)("flex min-h-[60px] w-full rounded-md border border-input bg-card px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", props.class)
			}, _attrs), "textarea")}>${ssrInterpolate(unref(modelValue))}</textarea>`);
		};
	}
});
//#endregion
//#region app/components/ui/textarea/Textarea.vue
var _sfc_setup = Textarea_vue_vue_type_script_setup_true_lang_default.setup;
Textarea_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/textarea/Textarea.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Textarea_default = Object.assign(Textarea_vue_vue_type_script_setup_true_lang_default, { __name: "UiTextarea" });

export { Textarea_default as T };
//# sourceMappingURL=Textarea-Buvd_o8D.mjs.map
