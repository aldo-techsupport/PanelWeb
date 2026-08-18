import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, isRef, withCtx, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderComponent } from 'vue/server-renderer';
import { Check, Minus } from '@lucide/vue';
import { CheckboxRoot, CheckboxIndicator } from 'reka-ui';
import { useVModel } from '@vueuse/core';

//#region app/components/ui/checkbox/Checkbox.vue?vue&type=script&setup=true&lang.ts
var Checkbox_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Checkbox",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		value: {},
		id: {},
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
			_push(ssrRenderComponent(unref(CheckboxRoot), mergeProps({
				checked: unref(checked),
				"onUpdate:checked": ($event) => isRef(checked) ? checked.value = $event : null,
				disabled: __props.disabled,
				class: unref(cn)("peer h-4 w-4 shrink-0 rounded-sm border border-input shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", props.class)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(CheckboxIndicator), { class: "flex h-full w-full items-center justify-center text-current" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (unref(checked) === true) _push(ssrRenderComponent(unref(Check), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
								else if (unref(checked) === "indeterminate") _push(ssrRenderComponent(unref(Minus), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
								else _push(`<!---->`);
							} else return [unref(checked) === true ? (openBlock(), createBlock(unref(Check), {
								key: 0,
								class: "h-3.5 w-3.5"
							})) : unref(checked) === "indeterminate" ? (openBlock(), createBlock(unref(Minus), {
								key: 1,
								class: "h-3.5 w-3.5"
							})) : createCommentVNode("", true)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(unref(CheckboxIndicator), { class: "flex h-full w-full items-center justify-center text-current" }, {
						default: withCtx(() => [unref(checked) === true ? (openBlock(), createBlock(unref(Check), {
							key: 0,
							class: "h-3.5 w-3.5"
						})) : unref(checked) === "indeterminate" ? (openBlock(), createBlock(unref(Minus), {
							key: 1,
							class: "h-3.5 w-3.5"
						})) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ui/checkbox/Checkbox.vue
var _sfc_setup$1 = Checkbox_vue_vue_type_script_setup_true_lang_default.setup;
Checkbox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/checkbox/Checkbox.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Checkbox_default = Object.assign(Checkbox_vue_vue_type_script_setup_true_lang_default, { __name: "UiCheckbox" });
//#endregion
//#region app/components/ui/alert/AlertTitle.vue?vue&type=script&setup=true&lang.ts
var AlertTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertTitle",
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
			_push(`<h5${ssrRenderAttrs(mergeProps({ class: unref(cn)("mb-1 font-medium leading-none tracking-tight", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</h5>`);
		};
	}
});
//#endregion
//#region app/components/ui/alert/AlertTitle.vue
var _sfc_setup = AlertTitle_vue_vue_type_script_setup_true_lang_default.setup;
AlertTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/alert/AlertTitle.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AlertTitle_default = Object.assign(AlertTitle_vue_vue_type_script_setup_true_lang_default, { __name: "UiAlertTitle" });

export { AlertTitle_default as A, Checkbox_default as C };
//# sourceMappingURL=AlertTitle-D0x2iUS3.mjs.map
