import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/alert/AlertDescription.vue?vue&type=script&setup=true&lang.ts
var AlertDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDescription",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("text-sm [&_p]:leading-relaxed", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/ui/alert/AlertDescription.vue
var _sfc_setup = AlertDescription_vue_vue_type_script_setup_true_lang_default.setup;
AlertDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/alert/AlertDescription.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AlertDescription_default = Object.assign(AlertDescription_vue_vue_type_script_setup_true_lang_default, { __name: "UiAlertDescription" });

export { AlertDescription_default as A };
//# sourceMappingURL=AlertDescription-BV8A13V_.mjs.map
