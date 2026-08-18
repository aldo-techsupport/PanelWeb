import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/card/CardHeader.vue?vue&type=script&setup=true&lang.ts
var CardHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardHeader",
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
			_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("flex flex-col space-y-1.5 p-5", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/ui/card/CardHeader.vue
var _sfc_setup = CardHeader_vue_vue_type_script_setup_true_lang_default.setup;
CardHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/card/CardHeader.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CardHeader_default = Object.assign(CardHeader_vue_vue_type_script_setup_true_lang_default, { __name: "UiCardHeader" });

export { CardHeader_default as C };
//# sourceMappingURL=CardHeader-DI1Cs_s9.mjs.map
