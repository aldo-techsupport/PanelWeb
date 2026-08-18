import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { a as mockResult } from './api-0DQVgFcn.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { a as databases, l as logEntries } from './core-Cw8b6um2.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { RefreshCw, Download, Trash2 } from '@lucide/vue';
import { toast } from 'vue-sonner';
import '../virtual/entry.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue-router';
import '@vue/shared';
import 'pinia';
import 'unhead/utils';
import './utils-BfrtGQwS.mjs';
import 'clsx';
import 'tailwind-merge';
import 'reka-ui';
import 'class-variance-authority';
import '@vueuse/core';
import './helpers-DOEFHo2z.mjs';

//#region app/services/logManager.ts
/**
* Log manager service (mock data only).
* Flask mapping later: GET /api/logs?category=X&level=Y
*/
var logManager = {
	list(options) {
		let logs = logEntries();
		if (options?.category) logs = logs.filter((l) => l.category === options.category);
		if (options?.level) logs = logs.filter((l) => l.level === options.level);
		return mockResult(() => logs.sort((a, b) => b.timestamp.localeCompare(a.timestamp)));
	},
	getLiveStream() {
		return mockResult(() => logEntries().slice(0, 3), 500);
	},
	clear(category) {
		return mockResult(() => null, 200);
	},
	getDatabases() {
		return mockResult(() => databases());
	}
};
//#endregion
//#region app/composables/useLogs.ts
function useLogs() {
	const logs = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const selectedCategory = ref("all");
	const selectedLevel = ref("all");
	async function load(category, level) {
		loading.value = true;
		error.value = null;
		try {
			logs.value = await logManager.list({
				category,
				level
			});
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load logs";
		} finally {
			loading.value = false;
		}
	}
	async function clear() {
		try {
			await logManager.clear(selectedCategory.value !== "all" ? selectedCategory.value : void 0);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to clear logs";
			return false;
		}
	}
	return {
		logs,
		loading,
		error,
		selectedCategory,
		selectedLevel,
		reload: load,
		clear
	};
}
//#endregion
//#region app/pages/logs.vue?vue&type=script&setup=true&lang.ts
var logs_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "logs",
	__ssrInlineRender: true,
	setup(__props) {
		const activeCategory = ref("all");
		const selectedLevel = ref("all");
		const searchQuery = ref("");
		ref(true);
		const { logs, error, refresh } = useLogs();
		ref(/* @__PURE__ */ new Date());
		ref(null);
		const filteredLogs = computed(() => {
			const allLogs = activeCategory.value === "all" ? logs.value : logs.value.filter((log) => log.category === activeCategory.value);
			if (selectedLevel.value === "all") return allLogs;
			let result = allLogs.filter((log) => log.level === selectedLevel.value.toUpperCase());
			if (searchQuery.value) result = result.filter((log) => log.message.toLowerCase().includes(searchQuery.value.toLowerCase()));
			return result;
		});
		async function handleDownload() {
			const blob = new Blob(filteredLogs.value.map((l) => l.message).join("\n"), { type: "text/plain" });
			const url = URL.createObjectURL(blob);
			const a = (void 0).createElement("a");
			a.href = url;
			a.download = `vendora-logs-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.txt`;
			a.click();
			URL.revokeObjectURL(url);
		}
		async function handleClear(category) {
			console.log("Clear logs:", category || "all");
			toast.success("Logs cleared", { description: "All log entries have been removed." });
		}
		function formatTime(timestamp) {
			return new Date(timestamp).toLocaleTimeString();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Log Manager",
				description: "View and manage server logs"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(refresh)()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(RefreshCw), { class: "h-4 w-4" }, null, _parent, _scopeId));
								_push(` Refresh `);
							} else return [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(refresh)()
					}, {
						default: withCtx(() => [createVNode(unref(RefreshCw), { class: "h-4 w-4" }), createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(refresh)()
			}, null, _parent));
			else {
				_push(`<div>`);
				_push(ssrRenderComponent(Card_default, { class: "mb-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex flex-col gap-4 md:flex-row md:items-center"${_scopeId}><div class="flex flex-1 gap-4"${_scopeId}><div class="relative flex-1 min-w-64"${_scopeId}>`);
									_push(ssrRenderComponent(Select_default, {
										modelValue: activeCategory.value,
										"onUpdate:modelValue": ($event) => activeCategory.value = $event
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(SelectTrigger_default, { class: "w-full" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "All Categories" }, null, _parent, _scopeId));
														else return [createVNode(SelectValue_default, { placeholder: "All Categories" })];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(SelectItem_default, { value: "all" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`All Categories`);
																	else return [createTextVNode("All Categories")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "system" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`System`);
																	else return [createTextVNode("System")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "nginx" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Nginx`);
																	else return [createTextVNode("Nginx")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "apache" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Apache`);
																	else return [createTextVNode("Apache")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "php" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PHP`);
																	else return [createTextVNode("PHP")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "mysql" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`MySQL`);
																	else return [createTextVNode("MySQL")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "postgresql" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`PostgreSQL`);
																	else return [createTextVNode("PostgreSQL")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "docker" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Docker`);
																	else return [createTextVNode("Docker")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "security" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Security`);
																	else return [createTextVNode("Security")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "panel" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Panel`);
																	else return [createTextVNode("Panel")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "agent" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`Agent`);
																	else return [createTextVNode("Agent")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(SelectItem_default, { value: "all" }, {
																default: withCtx(() => [createTextVNode("All Categories")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "system" }, {
																default: withCtx(() => [createTextVNode("System")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "nginx" }, {
																default: withCtx(() => [createTextVNode("Nginx")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "apache" }, {
																default: withCtx(() => [createTextVNode("Apache")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "php" }, {
																default: withCtx(() => [createTextVNode("PHP")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "mysql" }, {
																default: withCtx(() => [createTextVNode("MySQL")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "postgresql" }, {
																default: withCtx(() => [createTextVNode("PostgreSQL")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "docker" }, {
																default: withCtx(() => [createTextVNode("Docker")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "security" }, {
																default: withCtx(() => [createTextVNode("Security")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "panel" }, {
																default: withCtx(() => [createTextVNode("Panel")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "agent" }, {
																default: withCtx(() => [createTextVNode("Agent")]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, { class: "w-full" }, {
												default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Categories" })]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
													createVNode(SelectItem_default, { value: "all" }, {
														default: withCtx(() => [createTextVNode("All Categories")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "system" }, {
														default: withCtx(() => [createTextVNode("System")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "nginx" }, {
														default: withCtx(() => [createTextVNode("Nginx")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "apache" }, {
														default: withCtx(() => [createTextVNode("Apache")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "php" }, {
														default: withCtx(() => [createTextVNode("PHP")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "mysql" }, {
														default: withCtx(() => [createTextVNode("MySQL")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "postgresql" }, {
														default: withCtx(() => [createTextVNode("PostgreSQL")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "docker" }, {
														default: withCtx(() => [createTextVNode("Docker")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "security" }, {
														default: withCtx(() => [createTextVNode("Security")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "panel" }, {
														default: withCtx(() => [createTextVNode("Panel")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "agent" }, {
														default: withCtx(() => [createTextVNode("Agent")]),
														_: 1
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="w-40"${_scopeId}>`);
									_push(ssrRenderComponent(Select_default, {
										modelValue: selectedLevel.value,
										"onUpdate:modelValue": ($event) => selectedLevel.value = $event
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(SelectTrigger_default, { class: "w-full" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(SelectValue_default, { placeholder: "All Levels" }, null, _parent, _scopeId));
														else return [createVNode(SelectValue_default, { placeholder: "All Levels" })];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(SelectContent_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(SelectItem_default, { value: "all" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`All Levels`);
																	else return [createTextVNode("All Levels")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "INFO" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`INFO`);
																	else return [createTextVNode("INFO")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "WARNING" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`WARNING`);
																	else return [createTextVNode("WARNING")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "ERROR" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`ERROR`);
																	else return [createTextVNode("ERROR")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(SelectItem_default, { value: "DEBUG" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`DEBUG`);
																	else return [createTextVNode("DEBUG")];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(SelectItem_default, { value: "all" }, {
																default: withCtx(() => [createTextVNode("All Levels")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "INFO" }, {
																default: withCtx(() => [createTextVNode("INFO")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "WARNING" }, {
																default: withCtx(() => [createTextVNode("WARNING")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "ERROR" }, {
																default: withCtx(() => [createTextVNode("ERROR")]),
																_: 1
															}),
															createVNode(SelectItem_default, { value: "DEBUG" }, {
																default: withCtx(() => [createTextVNode("DEBUG")]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(SelectTrigger_default, { class: "w-full" }, {
												default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Levels" })]),
												_: 1
											}), createVNode(SelectContent_default, null, {
												default: withCtx(() => [
													createVNode(SelectItem_default, { value: "all" }, {
														default: withCtx(() => [createTextVNode("All Levels")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "INFO" }, {
														default: withCtx(() => [createTextVNode("INFO")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "WARNING" }, {
														default: withCtx(() => [createTextVNode("WARNING")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "ERROR" }, {
														default: withCtx(() => [createTextVNode("ERROR")]),
														_: 1
													}),
													createVNode(SelectItem_default, { value: "DEBUG" }, {
														default: withCtx(() => [createTextVNode("DEBUG")]),
														_: 1
													})
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div><div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Input_default, {
										modelValue: searchQuery.value,
										"onUpdate:modelValue": ($event) => searchQuery.value = $event,
										placeholder: "Search logs...",
										class: "w-64 font-mono"
									}, null, _parent, _scopeId));
									_push(`</div></div><div class="flex gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										size: "sm",
										onClick: handleDownload
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Download), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Download `);
											} else return [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Download ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										size: "sm",
										onClick: ($event) => handleClear(activeCategory.value !== "all" ? activeCategory.value : void 0)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
												_push(` Clear `);
											} else return [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Clear ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div>`);
								} else return [createVNode("div", { class: "flex flex-col gap-4 md:flex-row md:items-center" }, [createVNode("div", { class: "flex flex-1 gap-4" }, [
									createVNode("div", { class: "relative flex-1 min-w-64" }, [createVNode(Select_default, {
										modelValue: activeCategory.value,
										"onUpdate:modelValue": ($event) => activeCategory.value = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-full" }, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Categories" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "all" }, {
													default: withCtx(() => [createTextVNode("All Categories")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "system" }, {
													default: withCtx(() => [createTextVNode("System")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "nginx" }, {
													default: withCtx(() => [createTextVNode("Nginx")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "apache" }, {
													default: withCtx(() => [createTextVNode("Apache")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "php" }, {
													default: withCtx(() => [createTextVNode("PHP")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "mysql" }, {
													default: withCtx(() => [createTextVNode("MySQL")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "postgresql" }, {
													default: withCtx(() => [createTextVNode("PostgreSQL")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "docker" }, {
													default: withCtx(() => [createTextVNode("Docker")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "security" }, {
													default: withCtx(() => [createTextVNode("Security")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "panel" }, {
													default: withCtx(() => [createTextVNode("Panel")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "agent" }, {
													default: withCtx(() => [createTextVNode("Agent")]),
													_: 1
												})
											]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "w-40" }, [createVNode(Select_default, {
										modelValue: selectedLevel.value,
										"onUpdate:modelValue": ($event) => selectedLevel.value = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-full" }, {
											default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Levels" })]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [
												createVNode(SelectItem_default, { value: "all" }, {
													default: withCtx(() => [createTextVNode("All Levels")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "INFO" }, {
													default: withCtx(() => [createTextVNode("INFO")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "WARNING" }, {
													default: withCtx(() => [createTextVNode("WARNING")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "ERROR" }, {
													default: withCtx(() => [createTextVNode("ERROR")]),
													_: 1
												}),
												createVNode(SelectItem_default, { value: "DEBUG" }, {
													default: withCtx(() => [createTextVNode("DEBUG")]),
													_: 1
												})
											]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Input_default, {
										modelValue: searchQuery.value,
										"onUpdate:modelValue": ($event) => searchQuery.value = $event,
										placeholder: "Search logs...",
										class: "w-64 font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])
								]), createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
									variant: "outline",
									size: "sm",
									onClick: handleDownload
								}, {
									default: withCtx(() => [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Download ")]),
									_: 1
								}), createVNode(Button_default, {
									variant: "outline",
									size: "sm",
									onClick: ($event) => handleClear(activeCategory.value !== "all" ? activeCategory.value : void 0)
								}, {
									default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Clear ")]),
									_: 1
								}, 8, ["onClick"])])])];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-4" }, {
							default: withCtx(() => [createVNode("div", { class: "flex flex-col gap-4 md:flex-row md:items-center" }, [createVNode("div", { class: "flex flex-1 gap-4" }, [
								createVNode("div", { class: "relative flex-1 min-w-64" }, [createVNode(Select_default, {
									modelValue: activeCategory.value,
									"onUpdate:modelValue": ($event) => activeCategory.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-full" }, {
										default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Categories" })]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "all" }, {
												default: withCtx(() => [createTextVNode("All Categories")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "system" }, {
												default: withCtx(() => [createTextVNode("System")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "nginx" }, {
												default: withCtx(() => [createTextVNode("Nginx")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "apache" }, {
												default: withCtx(() => [createTextVNode("Apache")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "php" }, {
												default: withCtx(() => [createTextVNode("PHP")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "mysql" }, {
												default: withCtx(() => [createTextVNode("MySQL")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "postgresql" }, {
												default: withCtx(() => [createTextVNode("PostgreSQL")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "docker" }, {
												default: withCtx(() => [createTextVNode("Docker")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "security" }, {
												default: withCtx(() => [createTextVNode("Security")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "panel" }, {
												default: withCtx(() => [createTextVNode("Panel")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "agent" }, {
												default: withCtx(() => [createTextVNode("Agent")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "w-40" }, [createVNode(Select_default, {
									modelValue: selectedLevel.value,
									"onUpdate:modelValue": ($event) => selectedLevel.value = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, { class: "w-full" }, {
										default: withCtx(() => [createVNode(SelectValue_default, { placeholder: "All Levels" })]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [
											createVNode(SelectItem_default, { value: "all" }, {
												default: withCtx(() => [createTextVNode("All Levels")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "INFO" }, {
												default: withCtx(() => [createTextVNode("INFO")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "WARNING" }, {
												default: withCtx(() => [createTextVNode("WARNING")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "ERROR" }, {
												default: withCtx(() => [createTextVNode("ERROR")]),
												_: 1
											}),
											createVNode(SelectItem_default, { value: "DEBUG" }, {
												default: withCtx(() => [createTextVNode("DEBUG")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", { class: "flex items-center gap-2" }, [createVNode(Input_default, {
									modelValue: searchQuery.value,
									"onUpdate:modelValue": ($event) => searchQuery.value = $event,
									placeholder: "Search logs...",
									class: "w-64 font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])
							]), createVNode("div", { class: "flex gap-2" }, [createVNode(Button_default, {
								variant: "outline",
								size: "sm",
								onClick: handleDownload
							}, {
								default: withCtx(() => [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Download ")]),
								_: 1
							}), createVNode(Button_default, {
								variant: "outline",
								size: "sm",
								onClick: ($event) => handleClear(activeCategory.value !== "all" ? activeCategory.value : void 0)
							}, {
								default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Clear ")]),
								_: 1
							}, 8, ["onClick"])])])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				if (filteredLogs.value.length > 0) {
					_push(`<div class="overflow-x-auto rounded-md border bg-muted/50"><table class="min-w-full text-left text-sm"><thead class="bg-muted text-muted-foreground"><tr><th class="px-4 py-2 font-medium">Timestamp</th><th class="px-4 py-2 font-medium">Category</th><th class="px-4 py-2 font-medium">Level</th><th class="px-4 py-2 font-medium">Message</th></tr></thead><tbody class="divide-y divide-border bg-card"><!--[-->`);
					ssrRenderList(filteredLogs.value.slice(-100), (log) => {
						_push(`<tr><td class="px-4 py-2 font-mono text-xs text-muted-foreground">${ssrInterpolate(formatTime(log.timestamp))}</td><td class="px-4 py-2">`);
						_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(log.category)}`);
								else return [createTextVNode(toDisplayString(log.category), 1)];
							}),
							_: 2
						}, _parent));
						_push(`</td><td class="px-4 py-2">`);
						_push(ssrRenderComponent(Badge_default, { variant: log.level === "ERROR" ? "destructive" : log.level === "WARNING" ? "warning" : "success" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(log.level)}`);
								else return [createTextVNode(toDisplayString(log.level), 1)];
							}),
							_: 2
						}, _parent));
						_push(`</td><td class="px-4 py-2 max-w-xl break-all">${ssrInterpolate(log.message)}</td></tr>`);
					});
					_push(`<!--]--></tbody></table></div>`);
				} else _push(ssrRenderComponent(Card_default, { class: "mt-4" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-6 text-center" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(EmptyState_default, {
									title: "No logs found",
									description: "Select a category or adjust filters."
								}, null, _parent, _scopeId));
								else return [createVNode(EmptyState_default, {
									title: "No logs found",
									description: "Select a category or adjust filters."
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "p-6 text-center" }, {
							default: withCtx(() => [createVNode(EmptyState_default, {
								title: "No logs found",
								description: "Select a category or adjust filters."
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/logs.vue
var _sfc_setup = logs_vue_vue_type_script_setup_true_lang_default.setup;
logs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/logs.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var logs_default = logs_vue_vue_type_script_setup_true_lang_default;

export { logs_default as default };
//# sourceMappingURL=logs-DnOjfazV.mjs.map
