import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { defineComponent, computed, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/shared/StatusBadge.vue?vue&type=script&setup=true&lang.ts
var StatusBadge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusBadge",
	__ssrInlineRender: true,
	props: { status: {} },
	setup(__props) {
		const props = __props;
		const normalized = computed(() => props.status.toLowerCase());
		const config = computed(() => {
			switch (normalized.value) {
				case "running":
				case "active":
				case "online":
				case "completed":
				case "success":
				case "installed":
				case "enabled": return {
					label: labelFor(normalized.value),
					variant: "success",
					pulse: normalized.value === "running"
				};
				case "stopped":
				case "offline":
				case "disabled": return {
					label: labelFor(normalized.value),
					variant: "secondary"
				};
				case "error":
				case "failed":
				case "expired":
				case "exited": return {
					label: labelFor(normalized.value),
					variant: "destructive"
				};
				case "expiring":
				case "warning":
				case "restarting":
				case "installing":
				case "running-backup": return {
					label: labelFor(normalized.value),
					variant: "warning"
				};
				case "pending":
				case "not-installed":
				case "none":
				case "not installed": return {
					label: labelFor(normalized.value),
					variant: "muted"
				};
				case "paused": return {
					label: "Paused",
					variant: "info"
				};
				default: return {
					label: props.status,
					variant: "info"
				};
			}
		});
		function labelFor(status) {
			return {
				running: "Running",
				stopped: "Stopped",
				error: "Error",
				active: "Active",
				expiring: "Expiring Soon",
				expired: "Expired",
				"not-installed": "Not Installed",
				none: "Not Installed",
				online: "Online",
				offline: "Offline",
				completed: "Completed",
				failed: "Failed",
				restarting: "Restarting",
				installing: "Installing",
				enabled: "Enabled",
				disabled: "Disabled",
				success: "Success",
				pending: "Pending",
				exited: "Exited",
				paused: "Paused"
			}[status] ?? status;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Badge_default, mergeProps({ variant: config.value.variant }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="${ssrRenderClass([{
						"bg-success": config.value.variant === "success",
						"bg-destructive": config.value.variant === "destructive",
						"bg-warning": config.value.variant === "warning",
						"bg-info": config.value.variant === "info",
						"bg-muted-foreground": config.value.variant === "muted" || config.value.variant === "secondary",
						"animate-pulse": config.value.pulse
					}, "inline-block h-1.5 w-1.5 rounded-full"])}"${_scopeId}></span> ${ssrInterpolate(config.value.label)}`);
					else return [createVNode("span", { class: ["inline-block h-1.5 w-1.5 rounded-full", {
						"bg-success": config.value.variant === "success",
						"bg-destructive": config.value.variant === "destructive",
						"bg-warning": config.value.variant === "warning",
						"bg-info": config.value.variant === "info",
						"bg-muted-foreground": config.value.variant === "muted" || config.value.variant === "secondary",
						"animate-pulse": config.value.pulse
					}] }, null, 2), createTextVNode(" " + toDisplayString(config.value.label), 1)];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/shared/StatusBadge.vue
var _sfc_setup = StatusBadge_vue_vue_type_script_setup_true_lang_default.setup;
StatusBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/shared/StatusBadge.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusBadge_default = Object.assign(StatusBadge_vue_vue_type_script_setup_true_lang_default, { __name: "SharedStatusBadge" });

export { StatusBadge_default as S };
//# sourceMappingURL=StatusBadge-D4FQd6Wn.mjs.map
