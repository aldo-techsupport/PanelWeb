import { c as cn } from './utils-BfrtGQwS.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderSlot } from 'vue/server-renderer';

//#region app/components/ui/table/Table.vue?vue&type=script&setup=true&lang.ts
var Table_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Table",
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
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative w-full overflow-auto scrollbar-thin" }, _attrs))}><table class="${ssrRenderClass(unref(cn)("w-full caption-bottom text-sm", props.class))}">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</table></div>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/Table.vue
var _sfc_setup$5 = Table_vue_vue_type_script_setup_true_lang_default.setup;
Table_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/Table.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var Table_default = Object.assign(Table_vue_vue_type_script_setup_true_lang_default, { __name: "UiTable" });
//#endregion
//#region app/components/ui/table/TableBody.vue?vue&type=script&setup=true&lang.ts
var TableBody_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableBody",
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
			_push(`<tbody${ssrRenderAttrs(mergeProps({ class: unref(cn)("[&_tr:last-child]:border-0", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</tbody>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/TableBody.vue
var _sfc_setup$4 = TableBody_vue_vue_type_script_setup_true_lang_default.setup;
TableBody_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/TableBody.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var TableBody_default = Object.assign(TableBody_vue_vue_type_script_setup_true_lang_default, { __name: "UiTableBody" });
//#endregion
//#region app/components/ui/table/TableCell.vue?vue&type=script&setup=true&lang.ts
var TableCell_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableCell",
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
			_push(`<td${ssrRenderAttrs(mergeProps({ class: unref(cn)("px-3 py-2.5 align-middle [&:has([role=checkbox])]:pr-0", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</td>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/TableCell.vue
var _sfc_setup$3 = TableCell_vue_vue_type_script_setup_true_lang_default.setup;
TableCell_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/TableCell.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var TableCell_default = Object.assign(TableCell_vue_vue_type_script_setup_true_lang_default, { __name: "UiTableCell" });
//#endregion
//#region app/components/ui/table/TableHead.vue?vue&type=script&setup=true&lang.ts
var TableHead_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableHead",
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
			_push(`<th${ssrRenderAttrs(mergeProps({ class: unref(cn)("h-10 px-3 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</th>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/TableHead.vue
var _sfc_setup$2 = TableHead_vue_vue_type_script_setup_true_lang_default.setup;
TableHead_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/TableHead.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TableHead_default = Object.assign(TableHead_vue_vue_type_script_setup_true_lang_default, { __name: "UiTableHead" });
//#endregion
//#region app/components/ui/table/TableHeader.vue?vue&type=script&setup=true&lang.ts
var TableHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableHeader",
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
			_push(`<thead${ssrRenderAttrs(mergeProps({ class: unref(cn)("[&_tr]:border-b", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</thead>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/TableHeader.vue
var _sfc_setup$1 = TableHeader_vue_vue_type_script_setup_true_lang_default.setup;
TableHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/TableHeader.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TableHeader_default = Object.assign(TableHeader_vue_vue_type_script_setup_true_lang_default, { __name: "UiTableHeader" });
//#endregion
//#region app/components/ui/table/TableRow.vue?vue&type=script&setup=true&lang.ts
var TableRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableRow",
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
			_push(`<tr${ssrRenderAttrs(mergeProps({ class: unref(cn)("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", props.class) }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</tr>`);
		};
	}
});
//#endregion
//#region app/components/ui/table/TableRow.vue
var _sfc_setup = TableRow_vue_vue_type_script_setup_true_lang_default.setup;
TableRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/table/TableRow.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var TableRow_default = Object.assign(TableRow_vue_vue_type_script_setup_true_lang_default, { __name: "UiTableRow" });

export { Table_default as T, TableHeader_default as a, TableRow_default as b, TableHead_default as c, TableBody_default as d, TableCell_default as e };
//# sourceMappingURL=TableRow-Dmxs-qOs.mjs.map
