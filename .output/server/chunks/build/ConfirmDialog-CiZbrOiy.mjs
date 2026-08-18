import { defineComponent, resolveComponent, mergeProps, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/shared/ConfirmDialog.vue?vue&type=script&setup=true&lang.ts
var ConfirmDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ConfirmDialog",
	__ssrInlineRender: true,
	props: {
		open: { type: Boolean },
		title: {},
		description: {},
		confirmText: {},
		cancelText: {},
		disabled: { type: Boolean },
		icon: {},
		onConfirm: { type: Function }
	},
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const handleClose = () => emit("close");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Dialog = resolveComponent("Dialog");
			const _component_DialogContent = resolveComponent("DialogContent");
			const _component_DialogHeader = resolveComponent("DialogHeader");
			const _component_DialogTitle = resolveComponent("DialogTitle");
			const _component_DialogDescription = resolveComponent("DialogDescription");
			const _component_Button = resolveComponent("Button");
			_push(ssrRenderComponent(_component_Dialog, mergeProps({
				open: __props.open,
				"onUpdate:open": handleClose
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_DialogContent, {
						class: "max-w-md",
						"hide-close": ""
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(_component_DialogHeader, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (__props.title) _push(ssrRenderComponent(_component_DialogTitle, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(__props.title)}`);
													else return [createTextVNode(toDisplayString(__props.title), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (__props.description) _push(ssrRenderComponent(_component_DialogDescription, { class: { "hidden": !__props.title } }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(__props.description)}`);
													else return [createTextVNode(toDisplayString(__props.description), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
										} else return [__props.title ? (openBlock(), createBlock(_component_DialogTitle, { key: 0 }, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
											_: 1
										})) : createCommentVNode("", true), __props.description ? (openBlock(), createBlock(_component_DialogDescription, {
											key: 1,
											class: { "hidden": !__props.title }
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
											_: 1
										}, 8, ["class"])) : createCommentVNode("", true)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="flex flex-col gap-2 sm:flex-row-reverse"${_scopeId}>`);
								_push(ssrRenderComponent(_component_Button, {
									variant: "destructive",
									size: "sm",
									disabled: __props.disabled,
									onClick: __props.onConfirm
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.confirmText ?? "Confirm")}`);
										else return [createTextVNode(toDisplayString(__props.confirmText ?? "Confirm"), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(_component_Button, {
									variant: "outline",
									size: "sm",
									onClick: handleClose
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.cancelText ?? "Cancel")}`);
										else return [createTextVNode(toDisplayString(__props.cancelText ?? "Cancel"), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
							} else return [createVNode(_component_DialogHeader, null, {
								default: withCtx(() => [__props.title ? (openBlock(), createBlock(_component_DialogTitle, { key: 0 }, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
									_: 1
								})) : createCommentVNode("", true), __props.description ? (openBlock(), createBlock(_component_DialogDescription, {
									key: 1,
									class: { "hidden": !__props.title }
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
									_: 1
								}, 8, ["class"])) : createCommentVNode("", true)]),
								_: 1
							}), createVNode("div", { class: "flex flex-col gap-2 sm:flex-row-reverse" }, [createVNode(_component_Button, {
								variant: "destructive",
								size: "sm",
								disabled: __props.disabled,
								onClick: __props.onConfirm
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.confirmText ?? "Confirm"), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"]), createVNode(_component_Button, {
								variant: "outline",
								size: "sm",
								onClick: handleClose
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.cancelText ?? "Cancel"), 1)]),
								_: 1
							})])];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_DialogContent, {
						class: "max-w-md",
						"hide-close": ""
					}, {
						default: withCtx(() => [createVNode(_component_DialogHeader, null, {
							default: withCtx(() => [__props.title ? (openBlock(), createBlock(_component_DialogTitle, { key: 0 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
								_: 1
							})) : createCommentVNode("", true), __props.description ? (openBlock(), createBlock(_component_DialogDescription, {
								key: 1,
								class: { "hidden": !__props.title }
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
								_: 1
							}, 8, ["class"])) : createCommentVNode("", true)]),
							_: 1
						}), createVNode("div", { class: "flex flex-col gap-2 sm:flex-row-reverse" }, [createVNode(_component_Button, {
							variant: "destructive",
							size: "sm",
							disabled: __props.disabled,
							onClick: __props.onConfirm
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.confirmText ?? "Confirm"), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"]), createVNode(_component_Button, {
							variant: "outline",
							size: "sm",
							onClick: handleClose
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(__props.cancelText ?? "Cancel"), 1)]),
							_: 1
						})])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/shared/ConfirmDialog.vue
var _sfc_setup = ConfirmDialog_vue_vue_type_script_setup_true_lang_default.setup;
ConfirmDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/ConfirmDialog.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ConfirmDialog_default = Object.assign(ConfirmDialog_vue_vue_type_script_setup_true_lang_default, { __name: "SharedConfirmDialog" });

export { ConfirmDialog_default as C };
//# sourceMappingURL=ConfirmDialog-CiZbrOiy.mjs.map
