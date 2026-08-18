import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';
import { cva } from 'class-variance-authority';

//#region app/components/ui/badge/Badge.vue?vue&type=script&setup=true&lang.ts
var Badge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Badge",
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
		const badgeVariants = cva("inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors", {
			variants: { variant: {
				default: "border-transparent bg-primary text-primary-foreground",
				secondary: "border-transparent bg-secondary text-secondary-foreground",
				destructive: "border-transparent bg-destructive/15 text-destructive",
				outline: "text-foreground",
				success: "border-transparent bg-success/15 text-success",
				warning: "border-transparent bg-warning/15 text-warning",
				info: "border-transparent bg-info/15 text-info",
				muted: "border-transparent bg-muted text-muted-foreground"
			} },
			defaultVariants: { variant: "default" }
		});
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: unref(cn)(unref(badgeVariants)({ variant: __props.variant }), props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</span>`);
		};
	}
});
//#endregion
//#region app/components/ui/badge/Badge.vue
var _sfc_setup = Badge_vue_vue_type_script_setup_true_lang_default.setup;
Badge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/badge/Badge.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Badge_default = Object.assign(Badge_vue_vue_type_script_setup_true_lang_default, { __name: "UiBadge" });

export { Badge_default as B };
//# sourceMappingURL=Badge-C7cG3MYn.mjs.map
