import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/card/CardContent.vue?vue&type=script&setup=true&lang.ts
var CardContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardContent",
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
			_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("p-5 pt-0", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/ui/card/CardContent.vue
var _sfc_setup = CardContent_vue_vue_type_script_setup_true_lang_default.setup;
CardContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/card/CardContent.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CardContent_default = Object.assign(CardContent_vue_vue_type_script_setup_true_lang_default, { __name: "UiCardContent" });

export { CardContent_default as C };
//# sourceMappingURL=CardContent-Dk54aXE0.mjs.map
