import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/card/CardDescription.vue?vue&type=script&setup=true&lang.ts
var CardDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardDescription",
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
			_push(`<p${ssrRenderAttrs(mergeProps({ class: unref(cn)("text-sm text-muted-foreground", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</p>`);
		};
	}
});
//#endregion
//#region app/components/ui/card/CardDescription.vue
var _sfc_setup = CardDescription_vue_vue_type_script_setup_true_lang_default.setup;
CardDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/card/CardDescription.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CardDescription_default = Object.assign(CardDescription_vue_vue_type_script_setup_true_lang_default, { __name: "UiCardDescription" });

export { CardDescription_default as C };
//# sourceMappingURL=CardDescription-CNfd-mvc.mjs.map
