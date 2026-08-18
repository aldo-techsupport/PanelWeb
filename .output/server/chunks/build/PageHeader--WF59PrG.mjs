import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/shared/PageHeader.vue?vue&type=script&setup=true&lang.ts
var PageHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PageHeader",
	__ssrInlineRender: true,
	props: {
		title: {},
		description: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, _attrs))}><div><h1 class="text-2xl font-semibold tracking-tight">${ssrInterpolate(__props.title)}</h1>`);
			if (__props.description) _push(`<p class="mt-1 text-sm text-muted-foreground">${ssrInterpolate(__props.description)}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex shrink-0 flex-wrap items-center gap-2">`);
			ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region app/components/shared/PageHeader.vue
var _sfc_setup = PageHeader_vue_vue_type_script_setup_true_lang_default.setup;
PageHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/PageHeader.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PageHeader_default = Object.assign(PageHeader_vue_vue_type_script_setup_true_lang_default, { __name: "SharedPageHeader" });

export { PageHeader_default as P };
//# sourceMappingURL=PageHeader--WF59PrG.mjs.map
