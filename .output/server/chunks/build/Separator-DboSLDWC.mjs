import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { Separator } from 'reka-ui';

//#region app/components/ui/separator/Separator.vue?vue&type=script&setup=true&lang.ts
var Separator_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Separator",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		orientation: { default: "horizontal" },
		decorative: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Separator), mergeProps({
				class: unref(cn)("shrink-0 bg-border", __props.orientation === "horizontal" ? "h-px w-full" : "h-full w-px", props.class),
				orientation: __props.orientation
			}, _attrs), null, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/separator/Separator.vue
var _sfc_setup = Separator_vue_vue_type_script_setup_true_lang_default.setup;
Separator_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/separator/Separator.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Separator_default = Object.assign(Separator_vue_vue_type_script_setup_true_lang_default, { __name: "UiSeparator" });

export { Separator_default as S };
//# sourceMappingURL=Separator-DboSLDWC.mjs.map
