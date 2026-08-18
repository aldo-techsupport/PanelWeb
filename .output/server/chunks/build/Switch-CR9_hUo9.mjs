import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, unref, mergeProps, isRef, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { SwitchRoot, SwitchThumb } from 'reka-ui';
import { useVModel } from '@vueuse/core';

//#region app/components/ui/switch/Switch.vue?vue&type=script&setup=true&lang.ts
var Switch_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Switch",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		defaultValue: { default: false },
		modelValue: {},
		disabled: { type: Boolean },
		id: {},
		value: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const checked = useVModel(props, "checked", __emit, {
			passive: true,
			defaultValue: props.defaultValue
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SwitchRoot), mergeProps({
				checked: unref(checked),
				"onUpdate:checked": ($event) => isRef(checked) ? checked.value = $event : null,
				disabled: __props.disabled,
				class: unref(cn)("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", props.class)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(SwitchThumb), { class: "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0" }, null, _parent, _scopeId));
					else return [createVNode(unref(SwitchThumb), { class: "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0" })];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/switch/Switch.vue
var _sfc_setup = Switch_vue_vue_type_script_setup_true_lang_default.setup;
Switch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/switch/Switch.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Switch_default = Object.assign(Switch_vue_vue_type_script_setup_true_lang_default, { __name: "UiSwitch" });

export { Switch_default as S };
//# sourceMappingURL=Switch-CR9_hUo9.mjs.map
