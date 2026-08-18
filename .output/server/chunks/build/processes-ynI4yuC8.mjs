import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { f as formatBytes, a as formatUptime } from './format-CIbp2GHy.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { p as processes } from './core-Cw8b6um2.mjs';
import { defineComponent, ref, withCtx, unref, createTextVNode, createVNode, isRef, openBlock, createBlock, createCommentVNode, toDisplayString, Fragment, renderList, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { Search, ArrowUpDown, Flag, AlertCircle } from '@lucide/vue';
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

//#region app/services/processManager.ts
var state = { processes: clone(processes()) };
/**
* Process manager service.
* Flask mapping later: GET /api/processes, DELETE /api/processes/:pid
*/
var processManager = {
	list() {
		return mockResult(() => clone(state.processes));
	},
	kill(pid) {
		return mockResult(() => {
			const idx = state.processes.findIndex((p) => p.pid === pid);
			if (idx !== -1) state.processes.splice(idx, 1);
			return null;
		}, 400);
	},
	terminate(pid) {
		return mockResult(() => {
			const idx = state.processes.findIndex((p) => p.pid === pid);
			if (idx !== -1) state.processes.splice(idx, 1);
			return null;
		}, 600);
	}
};
//#endregion
//#region app/composables/useProcesses.ts
function useProcesses() {
	const processes = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const searchQuery = ref("");
	const sortField = ref("cpu");
	const sortDirection = ref("desc");
	const filteredProcesses = computed(() => {
		let result = processes.value;
		if (searchQuery.value) {
			const query = searchQuery.value.toLowerCase();
			result = result.filter((p) => p.name.toLowerCase().includes(query) || p.user.toLowerCase().includes(query) || p.command.toLowerCase().includes(query));
		}
		result = [...result].sort((a, b) => {
			const aVal = a[sortField.value];
			const bVal = b[sortField.value];
			const cmp = typeof aVal === "number" && typeof bVal === "number" ? aVal - bVal : String(aVal).localeCompare(String(bVal));
			return sortDirection.value === "asc" ? cmp : -cmp;
		});
		return result;
	});
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			processes.value = await processManager.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load processes";
		} finally {
			loading.value = false;
		}
	}
	async function kill(pid) {
		try {
			await processManager.kill(pid);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to kill process";
			return false;
		}
	}
	async function terminate(pid) {
		try {
			await processManager.terminate(pid);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to terminate process";
			return false;
		}
	}
	return {
		processes,
		filteredProcesses,
		loading,
		error,
		searchQuery,
		sortField,
		sortDirection,
		reload: load,
		kill,
		terminate
	};
}
//#endregion
//#region app/pages/processes.vue?vue&type=script&setup=true&lang.ts
var processes_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "processes",
	__ssrInlineRender: true,
	setup(__props) {
		const { processes, filteredProcesses, loading, error, searchQuery, sortField, sortDirection, reload, kill, terminate } = useProcesses();
		const confirmDialog = ref(false);
		const targetProcess = ref(null);
		async function openKill(pid, name) {
			targetProcess.value = {
				pid,
				name,
				action: "kill"
			};
			confirmDialog.value = true;
		}
		async function openTerminate(pid, name) {
			targetProcess.value = {
				pid,
				name,
				action: "terminate"
			};
			confirmDialog.value = true;
		}
		async function executeAction() {
			if (!targetProcess.value) return;
			const { pid, action } = targetProcess.value;
			await (action === "kill" ? kill(pid) : terminate(pid));
			confirmDialog.value = false;
			targetProcess.value = null;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-08009ce7>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Processes",
				description: "Monitor and manage running system processes"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Refresh `);
							else return [createTextVNode(" Refresh ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(Button_default, {
						variant: "outline",
						size: "sm",
						onClick: ($event) => unref(reload)()
					}, {
						default: withCtx(() => [createTextVNode(" Refresh ")]),
						_: 1
					}, 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) {
				_push(`<div class="space-y-4" data-v-08009ce7><div class="grid grid-cols-[1fr_1fr_2fr_1fr] gap-4" data-v-08009ce7><!--[-->`);
				ssrRenderList(6, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-12 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div></div>`);
			} else if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(reload)()
			}, null, _parent));
			else _push(ssrRenderComponent(Card_default, { class: "space-y-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="mb-4 flex items-center gap-2" data-v-08009ce7${_scopeId}>`);
								_push(ssrRenderComponent(unref(Search), { class: "h-4 w-4 text-muted-foreground" }, null, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: unref(searchQuery),
									"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
									placeholder: "Search processes by name, user or command...",
									class: "max-w-md"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (unref(searchQuery)) _push(`<div class="text-sm text-muted-foreground" data-v-08009ce7${_scopeId}> Showing ${ssrInterpolate(unref(filteredProcesses).length)} of ${ssrInterpolate(unref(processes).length)} processes matching &quot;${ssrInterpolate(unref(searchQuery))}&quot; </div>`);
								else _push(`<!---->`);
								_push(ssrRenderComponent(Table_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(TableHeader_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(TableRow_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(TableHead_default, {
																	class: "cursor-pointer hover:bg-accent",
																	onClick: ($event) => {
																		sortField.value = "pid";
																		sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
																	}
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(` PID `);
																			if (unref(sortField) === "pid") _push(ssrRenderComponent(unref(ArrowUpDown), { class: "ml-2 inline h-3.5 w-3.5" }, null, _parent, _scopeId));
																			else _push(`<!---->`);
																		} else return [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
																			key: 0,
																			class: "ml-2 inline h-3.5 w-3.5"
																		})) : createCommentVNode("", true)];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Name`);
																		else return [createTextVNode("Name")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`User`);
																		else return [createTextVNode("User")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`CPU`);
																		else return [createTextVNode("CPU")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Memory`);
																		else return [createTextVNode("Memory")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Status`);
																		else return [createTextVNode("Status")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Uptime`);
																		else return [createTextVNode("Uptime")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "text-right" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Actions`);
																		else return [createTextVNode("Actions")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [
																createVNode(TableHead_default, {
																	class: "cursor-pointer hover:bg-accent",
																	onClick: ($event) => {
																		sortField.value = "pid";
																		sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
																	}
																}, {
																	default: withCtx(() => [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
																		key: 0,
																		class: "ml-2 inline h-3.5 w-3.5"
																	})) : createCommentVNode("", true)]),
																	_: 1
																}, 8, ["onClick"]),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Name")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("User")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("CPU")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Memory")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Status")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Uptime")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "text-right" }, {
																	default: withCtx(() => [createTextVNode("Actions")]),
																	_: 1
																})
															];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(TableRow_default, null, {
														default: withCtx(() => [
															createVNode(TableHead_default, {
																class: "cursor-pointer hover:bg-accent",
																onClick: ($event) => {
																	sortField.value = "pid";
																	sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
																}
															}, {
																default: withCtx(() => [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
																	key: 0,
																	class: "ml-2 inline h-3.5 w-3.5"
																})) : createCommentVNode("", true)]),
																_: 1
															}, 8, ["onClick"]),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Name")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("User")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("CPU")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Memory")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Uptime")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "text-right" }, {
																default: withCtx(() => [createTextVNode("Actions")]),
																_: 1
															})
														]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(TableBody_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<!--[-->`);
														ssrRenderList(unref(filteredProcesses), (p) => {
															_push(`<tr data-v-08009ce7${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(p.pid)}`);
																	else return [createTextVNode(toDisplayString(p.pid), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(p.name)}`);
																	else return [createTextVNode(toDisplayString(p.name), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(p.user)}`);
																	else return [createTextVNode(toDisplayString(p.user), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		if (unref(sortField) === "cpu") _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(p.cpu.toFixed(1))}%`);
																				else return [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(`<span class="text-muted-foreground" data-v-08009ce7${_scopeId}>${ssrInterpolate(p.cpu.toFixed(1))}%</span>`);
																	} else return [unref(sortField) === "cpu" ? (openBlock(), createBlock(Badge_default, {
																		key: 0,
																		variant: "secondary"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)]),
																		_: 2
																	}, 1024)) : (openBlock(), createBlock("span", {
																		key: 1,
																		class: "text-muted-foreground"
																	}, toDisplayString(p.cpu.toFixed(1)) + "%", 1))];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden lg:table-cell font-mono text-sm" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(unref(formatBytes)(p.memory))}`);
																	else return [createTextVNode(toDisplayString(unref(formatBytes)(p.memory)), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(p.status)}`);
																			else return [createTextVNode(toDisplayString(p.status), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(p.status), 1)]),
																		_: 2
																	}, 1032, ["variant"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-xs text-muted-foreground" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(unref(formatUptime)(p.uptime))}`);
																	else return [createTextVNode(toDisplayString(unref(formatUptime)(p.uptime)), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => openKill(p.pid, p.name),
																			title: "Send SIGTERM"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(Flag), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
																				else return [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => openTerminate(p.pid, p.name),
																			title: "Send SIGKILL"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" }, null, _parent, _scopeId));
																				else return [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																	} else return [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => openKill(p.pid, p.name),
																		title: "Send SIGTERM"
																	}, {
																		default: withCtx(() => [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })]),
																		_: 1
																	}, 8, ["onClick"]), createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => openTerminate(p.pid, p.name),
																		title: "Send SIGKILL"
																	}, {
																		default: withCtx(() => [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProcesses), (p) => {
														return openBlock(), createBlock("tr", { key: p.pid }, [
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(p.pid), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(p.name), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createTextVNode(toDisplayString(p.user), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [unref(sortField) === "cpu" ? (openBlock(), createBlock(Badge_default, {
																	key: 0,
																	variant: "secondary"
																}, {
																	default: withCtx(() => [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)]),
																	_: 2
																}, 1024)) : (openBlock(), createBlock("span", {
																	key: 1,
																	class: "text-muted-foreground"
																}, toDisplayString(p.cpu.toFixed(1)) + "%", 1))]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(p.memory)), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(p.status), 1)]),
																	_: 2
																}, 1032, ["variant"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-xs text-muted-foreground" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(unref(formatUptime)(p.uptime)), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: ($event) => openKill(p.pid, p.name),
																	title: "Send SIGTERM"
																}, {
																	default: withCtx(() => [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })]),
																	_: 1
																}, 8, ["onClick"]), createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: ($event) => openTerminate(p.pid, p.name),
																	title: "Send SIGKILL"
																}, {
																	default: withCtx(() => [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })]),
																	_: 1
																}, 8, ["onClick"])]),
																_: 2
															}, 1024)
														]);
													}), 128))];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(TableHeader_default, null, {
											default: withCtx(() => [createVNode(TableRow_default, null, {
												default: withCtx(() => [
													createVNode(TableHead_default, {
														class: "cursor-pointer hover:bg-accent",
														onClick: ($event) => {
															sortField.value = "pid";
															sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
														}
													}, {
														default: withCtx(() => [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
															key: 0,
															class: "ml-2 inline h-3.5 w-3.5"
														})) : createCommentVNode("", true)]),
														_: 1
													}, 8, ["onClick"]),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Name")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("User")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("CPU")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("Memory")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Status")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Uptime")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "text-right" }, {
														default: withCtx(() => [createTextVNode("Actions")]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										}), createVNode(TableBody_default, null, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProcesses), (p) => {
												return openBlock(), createBlock("tr", { key: p.pid }, [
													createVNode(TableCell_default, { class: "font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(p.pid), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(p.name), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(p.user), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [unref(sortField) === "cpu" ? (openBlock(), createBlock(Badge_default, {
															key: 0,
															variant: "secondary"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)]),
															_: 2
														}, 1024)) : (openBlock(), createBlock("span", {
															key: 1,
															class: "text-muted-foreground"
														}, toDisplayString(p.cpu.toFixed(1)) + "%", 1))]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(p.memory)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(p.status), 1)]),
															_: 2
														}, 1032, ["variant"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-xs text-muted-foreground" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(formatUptime)(p.uptime)), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => openKill(p.pid, p.name),
															title: "Send SIGTERM"
														}, {
															default: withCtx(() => [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })]),
															_: 1
														}, 8, ["onClick"]), createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => openTerminate(p.pid, p.name),
															title: "Send SIGKILL"
														}, {
															default: withCtx(() => [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode("div", { class: "mb-4 flex items-center gap-2" }, [createVNode(unref(Search), { class: "h-4 w-4 text-muted-foreground" }), createVNode(Input_default, {
									modelValue: unref(searchQuery),
									"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
									placeholder: "Search processes by name, user or command...",
									class: "max-w-md"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								unref(searchQuery) ? (openBlock(), createBlock("div", {
									key: 0,
									class: "text-sm text-muted-foreground"
								}, " Showing " + toDisplayString(unref(filteredProcesses).length) + " of " + toDisplayString(unref(processes).length) + " processes matching \"" + toDisplayString(unref(searchQuery)) + "\" ", 1)) : createCommentVNode("", true),
								createVNode(Table_default, null, {
									default: withCtx(() => [createVNode(TableHeader_default, null, {
										default: withCtx(() => [createVNode(TableRow_default, null, {
											default: withCtx(() => [
												createVNode(TableHead_default, {
													class: "cursor-pointer hover:bg-accent",
													onClick: ($event) => {
														sortField.value = "pid";
														sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
													}
												}, {
													default: withCtx(() => [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
														key: 0,
														class: "ml-2 inline h-3.5 w-3.5"
													})) : createCommentVNode("", true)]),
													_: 1
												}, 8, ["onClick"]),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Name")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("User")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("CPU")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Memory")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Uptime")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "text-right" }, {
													default: withCtx(() => [createTextVNode("Actions")]),
													_: 1
												})
											]),
											_: 1
										})]),
										_: 1
									}), createVNode(TableBody_default, null, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProcesses), (p) => {
											return openBlock(), createBlock("tr", { key: p.pid }, [
												createVNode(TableCell_default, { class: "font-mono text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.pid), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.name), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.user), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [unref(sortField) === "cpu" ? (openBlock(), createBlock(Badge_default, {
														key: 0,
														variant: "secondary"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)]),
														_: 2
													}, 1024)) : (openBlock(), createBlock("span", {
														key: 1,
														class: "text-muted-foreground"
													}, toDisplayString(p.cpu.toFixed(1)) + "%", 1))]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(p.memory)), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(p.status), 1)]),
														_: 2
													}, 1032, ["variant"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-xs text-muted-foreground" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(formatUptime)(p.uptime)), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														onClick: ($event) => openKill(p.pid, p.name),
														title: "Send SIGTERM"
													}, {
														default: withCtx(() => [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })]),
														_: 1
													}, 8, ["onClick"]), createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														onClick: ($event) => openTerminate(p.pid, p.name),
														title: "Send SIGKILL"
													}, {
														default: withCtx(() => [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })]),
														_: 1
													}, 8, ["onClick"])]),
													_: 2
												}, 1024)
											]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, null, {
						default: withCtx(() => [
							createVNode("div", { class: "mb-4 flex items-center gap-2" }, [createVNode(unref(Search), { class: "h-4 w-4 text-muted-foreground" }), createVNode(Input_default, {
								modelValue: unref(searchQuery),
								"onUpdate:modelValue": ($event) => isRef(searchQuery) ? searchQuery.value = $event : null,
								placeholder: "Search processes by name, user or command...",
								class: "max-w-md"
							}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
							unref(searchQuery) ? (openBlock(), createBlock("div", {
								key: 0,
								class: "text-sm text-muted-foreground"
							}, " Showing " + toDisplayString(unref(filteredProcesses).length) + " of " + toDisplayString(unref(processes).length) + " processes matching \"" + toDisplayString(unref(searchQuery)) + "\" ", 1)) : createCommentVNode("", true),
							createVNode(Table_default, null, {
								default: withCtx(() => [createVNode(TableHeader_default, null, {
									default: withCtx(() => [createVNode(TableRow_default, null, {
										default: withCtx(() => [
											createVNode(TableHead_default, {
												class: "cursor-pointer hover:bg-accent",
												onClick: ($event) => {
													sortField.value = "pid";
													sortDirection.value = unref(sortDirection) === "asc" ? "desc" : "asc";
												}
											}, {
												default: withCtx(() => [createTextVNode(" PID "), unref(sortField) === "pid" ? (openBlock(), createBlock(unref(ArrowUpDown), {
													key: 0,
													class: "ml-2 inline h-3.5 w-3.5"
												})) : createCommentVNode("", true)]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Name")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("User")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("CPU")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
												default: withCtx(() => [createTextVNode("Memory")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Status")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("Uptime")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "text-right" }, {
												default: withCtx(() => [createTextVNode("Actions")]),
												_: 1
											})
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(TableBody_default, null, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(filteredProcesses), (p) => {
										return openBlock(), createBlock("tr", { key: p.pid }, [
											createVNode(TableCell_default, { class: "font-mono text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(p.pid), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(p.name), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createTextVNode(toDisplayString(p.user), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [unref(sortField) === "cpu" ? (openBlock(), createBlock(Badge_default, {
													key: 0,
													variant: "secondary"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.cpu.toFixed(1)) + "%", 1)]),
													_: 2
												}, 1024)) : (openBlock(), createBlock("span", {
													key: 1,
													class: "text-muted-foreground"
												}, toDisplayString(p.cpu.toFixed(1)) + "%", 1))]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden lg:table-cell font-mono text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(formatBytes)(p.memory)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: p.status === "running" ? "success" : "muted" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(p.status), 1)]),
													_: 2
												}, 1032, ["variant"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-xs text-muted-foreground" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(formatUptime)(p.uptime)), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													onClick: ($event) => openKill(p.pid, p.name),
													title: "Send SIGTERM"
												}, {
													default: withCtx(() => [createVNode(unref(Flag), { class: "h-3.5 w-3.5" })]),
													_: 1
												}, 8, ["onClick"]), createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													onClick: ($event) => openTerminate(p.pid, p.name),
													title: "Send SIGKILL"
												}, {
													default: withCtx(() => [createVNode(unref(AlertCircle), { class: "h-3.5 w-3.5 text-destructive" })]),
													_: 1
												}, 8, ["onClick"])]),
												_: 2
											}, 1024)
										]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: confirmDialog.value,
				"onUpdate:open": ($event) => confirmDialog.value = $event,
				title: `Kill process ${targetProcess.value?.name || ""}?`,
				description: targetProcess.value ? `This will send ${targetProcess.value.action.toUpperCase()} signal to process "${targetProcess.value.name}" (PID: ${targetProcess.value.pid}). This may stop the application.` : "",
				"cancel-label": "Cancel",
				"confirm-label": targetProcess.value?.action === "kill" ? "Kill" : "Terminate",
				onConfirm: ($event) => executeAction()
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/processes.vue
var _sfc_setup = processes_vue_vue_type_script_setup_true_lang_default.setup;
processes_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/processes.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var processes_default = /*#__PURE__*/ _plugin_vue_export_helper_default(processes_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-08009ce7"]]);

export { processes_default as default };
//# sourceMappingURL=processes-ynI4yuC8.mjs.map
