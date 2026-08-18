import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { Primitive } from 'reka-ui';
import { cva } from 'class-variance-authority';

//#region app/components/ui/button/Button.vue?vue&type=script&setup=true&lang.ts
var Button_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Button",
	__ssrInlineRender: true,
	props: {
		variant: { default: "default" },
		size: { default: "default" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		disabled: { type: Boolean },
		type: { default: "button" },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(__props) {
		const buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
			variants: {
				variant: {
					default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
					destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
					outline: "border border-input bg-card shadow-sm hover:bg-accent hover:text-accent-foreground",
					secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
					ghost: "hover:bg-accent hover:text-accent-foreground",
					link: "text-primary underline-offset-4 hover:underline",
					success: "bg-success text-success-foreground shadow-sm hover:bg-success/90"
				},
				size: {
					default: "h-9 px-4 py-2",
					sm: "h-8 rounded-md px-3 text-xs",
					lg: "h-10 rounded-md px-8",
					icon: "h-9 w-9",
					"icon-sm": "h-8 w-8"
				}
			},
			defaultVariants: {
				variant: "default",
				size: "default"
			}
		});
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Primitive), mergeProps({
				as: __props.as,
				"as-child": __props.asChild,
				class: unref(cn)(unref(buttonVariants)({
					variant: __props.variant,
					size: __props.size
				}), props.class),
				disabled: __props.disabled,
				type: __props.type
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, void 0, true)];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/button/Button.vue
var _sfc_setup = Button_vue_vue_type_script_setup_true_lang_default.setup;
Button_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/button/Button.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Button_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Button_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6b462a9e"]]), { __name: "UiButton" });

export { Button_default as B };
//# sourceMappingURL=Button-Bs3xmb0D.mjs.map
