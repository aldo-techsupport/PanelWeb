import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/card/CardTitle.vue?vue&type=script&setup=true&lang.ts
var CardTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardTitle",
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
			_push(`<h3${ssrRenderAttrs(mergeProps({ class: unref(cn)("font-semibold leading-none tracking-tight", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</h3>`);
		};
	}
});
//#endregion
//#region app/components/ui/card/CardTitle.vue
var _sfc_setup = CardTitle_vue_vue_type_script_setup_true_lang_default.setup;
CardTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/card/CardTitle.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CardTitle_default = Object.assign(CardTitle_vue_vue_type_script_setup_true_lang_default, { __name: "UiCardTitle" });

export { CardTitle_default as C };
//# sourceMappingURL=CardTitle-D-GfcYYF.mjs.map
