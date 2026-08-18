import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';
import { cva } from 'class-variance-authority';

//#region app/components/ui/alert/Alert.vue?vue&type=script&setup=true&lang.ts
var Alert_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Alert",
	__ssrInlineRender: true,
	props: {
		variant: { default: "default" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const alertVariants = cva("relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7", {
			variants: { variant: {
				default: "bg-card text-card-foreground",
				destructive: "border-destructive/40 bg-destructive/10 text-destructive [&>svg]:text-destructive",
				success: "border-success/40 bg-success/10 text-success [&>svg]:text-success",
				warning: "border-warning/40 bg-warning/10 text-warning [&>svg]:text-warning",
				info: "border-info/40 bg-info/10 text-info [&>svg]:text-info"
			} },
			defaultVariants: { variant: "default" }
		});
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: unref(cn)(unref(alertVariants)({ variant: __props.variant }), props.class),
				role: "alert"
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/ui/alert/Alert.vue
var _sfc_setup = Alert_vue_vue_type_script_setup_true_lang_default.setup;
Alert_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/alert/Alert.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Alert_default = Object.assign(Alert_vue_vue_type_script_setup_true_lang_default, { __name: "UiAlert" });

export { Alert_default as A };
//# sourceMappingURL=Alert-CPYr6dVS.mjs.map
