import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { DialogDescription } from 'reka-ui';

//#region app/components/ui/dialog/DialogDescription.vue?vue&type=script&setup=true&lang.ts
var DialogDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogDescription",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogDescription), mergeProps({ class: unref(cn)("text-sm text-muted-foreground", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/dialog/DialogDescription.vue
var _sfc_setup = DialogDescription_vue_vue_type_script_setup_true_lang_default.setup;
DialogDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/dialog/DialogDescription.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var DialogDescription_default = Object.assign(DialogDescription_vue_vue_type_script_setup_true_lang_default, { __name: "UiDialogDescription" });

export { DialogDescription_default as D };
//# sourceMappingURL=DialogDescription-B0TG9Rtm.mjs.map
