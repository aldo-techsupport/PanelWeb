import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { useForwardPropsEmits, ToggleGroupRoot, ToggleGroupItem } from 'reka-ui';

//#region app/components/ui/toggle-group/ToggleGroup.vue?vue&type=script&setup=true&lang.ts
var ToggleGroup_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ToggleGroup",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		rovingFocus: { type: Boolean },
		disabled: { type: Boolean },
		orientation: {},
		dir: {},
		loop: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		type: {},
		modelValue: {},
		defaultValue: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useForwardPropsEmits(props, __emit);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ToggleGroupRoot), mergeProps({ class: unref(cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", props.class) }, _attrs), {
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
//#region app/components/ui/toggle-group/ToggleGroup.vue
var _sfc_setup$1 = ToggleGroup_vue_vue_type_script_setup_true_lang_default.setup;
ToggleGroup_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/toggle-group/ToggleGroup.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ToggleGroup_default = Object.assign(ToggleGroup_vue_vue_type_script_setup_true_lang_default, { __name: "UiToggleGroup" });
//#endregion
//#region app/components/ui/toggle-group/ToggleGroupItem.vue?vue&type=script&setup=true&lang.ts
var ToggleGroupItem_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ToggleGroupItem",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ToggleGroupItem), mergeProps({ class: unref(cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow", props.class) }, _attrs), {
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
//#region app/components/ui/toggle-group/ToggleGroupItem.vue
var _sfc_setup = ToggleGroupItem_vue_vue_type_script_setup_true_lang_default.setup;
ToggleGroupItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/toggle-group/ToggleGroupItem.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ToggleGroupItem_default = Object.assign(ToggleGroupItem_vue_vue_type_script_setup_true_lang_default, { __name: "UiToggleGroupItem" });

export { ToggleGroup_default as T, ToggleGroupItem_default as a };
//# sourceMappingURL=ToggleGroupItem-CAzqls5w.mjs.map
