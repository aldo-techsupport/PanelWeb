import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { m as mockMutation, a as mockResult, c as clone } from './api-0DQVgFcn.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { T as Tabs_default, a as TabsList_default, b as TabsTrigger_default } from './TabsTrigger-aCzTw8G6.mjs';
import { t as tasks } from './core-Cw8b6um2.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
import { Activity, PlayCircle, Clock, CheckCircle2, XCircle, PauseCircle } from '@lucide/vue';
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
import './Badge-C7cG3MYn.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/services/taskManager.ts
var state = { tasks: clone(tasks()) };
/**
* Task manager service.
* Flask mapping later: GET/POST /api/tasks, DELETE /api/tasks/:id, PATCH /api/tasks/:id/status
*/
var taskManager = {
	list() {
		return mockResult(() => clone(state.tasks));
	},
	cancel(id) {
		return mockMutation(() => {
			const task = state.tasks.find((t) => t.id === id);
			if (task) {
				task.status = "cancelled";
				task.logs.push("Task cancelled by user");
			}
			return null;
		}, 300);
	},
	retry(id) {
		return mockMutation(() => {
			const task = state.tasks.find((t) => t.id === id);
			if (task && task.status === "failed") {
				task.status = "queued";
				task.progress = 0;
				task.error = void 0;
				task.startedAt = (/* @__PURE__ */ new Date()).toISOString();
			}
			return null;
		}, 300);
	}
};
//#endregion
//#region app/composables/useTasks.ts
function useTasks() {
	const tasks = ref([]);
	const loading = ref(true);
	const error = ref(null);
	const runningTasks = computed(() => tasks.value.filter((t) => t.status === "running"));
	const queuedTasks = computed(() => tasks.value.filter((t) => t.status === "queued"));
	const completedTasks = computed(() => tasks.value.filter((t) => t.status === "completed"));
	const failedTasks = computed(() => tasks.value.filter((t) => t.status === "failed"));
	async function load() {
		loading.value = true;
		error.value = null;
		try {
			tasks.value = await taskManager.list();
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to load tasks";
		} finally {
			loading.value = false;
		}
	}
	async function cancel(id) {
		try {
			await taskManager.cancel(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to cancel task";
			return false;
		}
	}
	async function retry(id) {
		try {
			await taskManager.retry(id);
			await load();
			return true;
		} catch (e) {
			error.value = e instanceof Error ? e.message : "Failed to retry task";
			return false;
		}
	}
	return {
		tasks,
		runningTasks,
		queuedTasks,
		completedTasks,
		failedTasks,
		loading,
		error,
		reload: load,
		cancel,
		retry
	};
}
//#endregion
//#region app/pages/tasks.vue?vue&type=script&setup=true&lang.ts
var tasks_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "tasks",
	__ssrInlineRender: true,
	setup(__props) {
		const { tasks, loading, error, refresh, cancelTask, retryTask } = useTasks();
		const filterTab = ref("all");
		const filteredTasks = computed(() => {
			if (filterTab.value === "all") return tasks.value;
			if (filterTab.value === "queued") return tasks.value.filter((t) => t.status === "queued");
			if (filterTab.value === "running") return tasks.value.filter((t) => t.status === "running");
			if (filterTab.value === "completed") return tasks.value.filter((t) => t.status === "completed");
			if (filterTab.value === "failed") return tasks.value.filter((t) => t.status === "failed");
			if (filterTab.value === "cancelled") return tasks.value.filter((t) => t.status === "cancelled");
			return tasks.value;
		});
		const statusColor = (status) => {
			switch (status) {
				case "running": return "success";
				case "queued": return "warning";
				case "completed": return "success";
				case "failed": return "destructive";
				case "cancelled": return "secondary";
				default: return "muted";
			}
		};
		async function handleCancel(task) {
			await cancelTask(task.id);
		}
		async function handleRetry(task) {
			await retryTask(task.id);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: "Tasks",
				description: "Monitor background jobs and scheduled operations"
			}, null, _parent));
			_push(`<div class="mb-4 grid gap-4 md:grid-cols-5">`);
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Total</p>`);
								_push(ssrRenderComponent(unref(Activity), { class: "h-4 w-4 text-primary" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(tasks).length)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total"), createVNode(unref(Activity), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).length), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Total"), createVNode(unref(Activity), { class: "h-4 w-4 text-primary" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).length), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Running</p>`);
								_push(ssrRenderComponent(unref(PlayCircle), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "running").length)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Running"), createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "running").length), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Running"), createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "running").length), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Queued</p>`);
								_push(ssrRenderComponent(unref(Clock), { class: "h-4 w-4 text-warning" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "queued").length)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Queued"), createVNode(unref(Clock), { class: "h-4 w-4 text-warning" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "queued").length), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Queued"), createVNode(unref(Clock), { class: "h-4 w-4 text-warning" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "queued").length), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Completed</p>`);
								_push(ssrRenderComponent(unref(CheckCircle2), { class: "h-4 w-4 text-muted-foreground" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "completed").length)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Completed"), createVNode(unref(CheckCircle2), { class: "h-4 w-4 text-muted-foreground" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "completed").length), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Completed"), createVNode(unref(CheckCircle2), { class: "h-4 w-4 text-muted-foreground" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "completed").length), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Card_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "p-5" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-between"${_scopeId}><p class="text-sm text-muted-foreground"${_scopeId}>Failed</p>`);
								_push(ssrRenderComponent(unref(XCircle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
								_push(`</div><p class="mt-1 text-2xl font-semibold"${_scopeId}>${ssrInterpolate(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "failed").length)}</p>`);
							} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Failed"), createVNode(unref(XCircle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "failed").length), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "p-5" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("p", { class: "text-sm text-muted-foreground" }, "Failed"), createVNode(unref(XCircle), { class: "h-4 w-4 text-destructive" })]), createVNode("p", { class: "mt-1 text-2xl font-semibold" }, toDisplayString(unref(loading) ? "—" : unref(tasks).filter((t) => t.status === "failed").length), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(refresh)()
			}, null, _parent));
			else if (!unref(loading)) _push(ssrRenderComponent(Tabs_default, {
				modelValue: filterTab.value,
				"onUpdate:modelValue": ($event) => filterTab.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex items-center justify-between"${_scopeId}>`);
						_push(ssrRenderComponent(TabsList_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(TabsTrigger_default, { value: "all" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`All`);
											else return [createTextVNode("All")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "running" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Running`);
											else return [createTextVNode("Running")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "queued" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Queued`);
											else return [createTextVNode("Queued")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "completed" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Completed`);
											else return [createTextVNode("Completed")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(TabsTrigger_default, { value: "failed" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Failed`);
											else return [createTextVNode("Failed")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(TabsTrigger_default, { value: "all" }, {
										default: withCtx(() => [createTextVNode("All")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "running" }, {
										default: withCtx(() => [createTextVNode("Running")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "queued" }, {
										default: withCtx(() => [createTextVNode("Queued")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "completed" }, {
										default: withCtx(() => [createTextVNode("Completed")]),
										_: 1
									}),
									createVNode(TabsTrigger_default, { value: "failed" }, {
										default: withCtx(() => [createTextVNode("Failed")]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
						if (filteredTasks.value.length > 0) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0 mt-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Table_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(TableHeader_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(TableRow_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Status`);
																		else return [createTextVNode("Status")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Type`);
																		else return [createTextVNode("Type")];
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
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Progress`);
																		else return [createTextVNode("Progress")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Start Time`);
																		else return [createTextVNode("Start Time")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Duration`);
																		else return [createTextVNode("Duration")];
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
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Status")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Type")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Name")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("User")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("Progress")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Start Time")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Duration")]),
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
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Status")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Type")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Name")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("User")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("Progress")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Start Time")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
																default: withCtx(() => [createTextVNode("Duration")]),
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
														ssrRenderList(filteredTasks.value, (task) => {
															_push(`<tr${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(StatusBadge_default, { status: statusColor(task.status) }, null, _parent, _scopeId));
																	else return [createVNode(StatusBadge_default, { status: statusColor(task.status) }, null, 8, ["status"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-xs uppercase" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(task.type)}`);
																	else return [createTextVNode(toDisplayString(task.type), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-medium" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(task.name)}`);
																	else return [createTextVNode(toDisplayString(task.name), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(task.user || "-")}`);
																	else return [createTextVNode(toDisplayString(task.user || "-"), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		if (task.progress) _push(`<div class="flex items-center gap-2"${_scopeId}><div class="h-2 w-20 rounded-full bg-secondary"${_scopeId}><div class="h-2 rounded-full bg-primary transition-all" style="${ssrRenderStyle({ width: `${task.progress}%` })}"${_scopeId}></div></div><span class="text-xs tabular-nums"${_scopeId}>${ssrInterpolate(task.progress)}%</span></div>`);
																		else _push(`<span class="text-sm text-muted-foreground"${_scopeId}>-</span>`);
																	} else return [task.progress ? (openBlock(), createBlock("div", {
																		key: 0,
																		class: "flex items-center gap-2"
																	}, [createVNode("div", { class: "h-2 w-20 rounded-full bg-secondary" }, [createVNode("div", {
																		class: "h-2 rounded-full bg-primary transition-all",
																		style: { width: `${task.progress}%` }
																	}, null, 4)]), createVNode("span", { class: "text-xs tabular-nums" }, toDisplayString(task.progress) + "%", 1)])) : (openBlock(), createBlock("span", {
																		key: 1,
																		class: "text-sm text-muted-foreground"
																	}, "-"))];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(new Date(task.startedAt).toLocaleString())}`);
																	else return [createTextVNode(toDisplayString(new Date(task.startedAt).toLocaleString()), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(task.duration ? `${task.duration}` : "-")}`);
																	else return [createTextVNode(toDisplayString(task.duration ? `${task.duration}` : "-"), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		if (task.status === "running") _push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			disabled: task.canceling,
																			onClick: ($event) => handleCancel(task),
																			title: "Cancel task"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(PauseCircle), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																				else return [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																		if (task.status === "failed") _push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			disabled: task.retrying,
																			onClick: ($event) => handleRetry(task),
																			title: "Retry task"
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(PlayCircle), { class: "h-4 w-4 text-success" }, null, _parent, _scopeId));
																				else return [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else _push(`<!---->`);
																	} else return [task.status === "running" ? (openBlock(), createBlock(Button_default, {
																		key: 0,
																		variant: "ghost",
																		size: "icon-sm",
																		disabled: task.canceling,
																		onClick: ($event) => handleCancel(task),
																		title: "Cancel task"
																	}, {
																		default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
																		_: 1
																	}, 8, ["disabled", "onClick"])) : createCommentVNode("", true), task.status === "failed" ? (openBlock(), createBlock(Button_default, {
																		key: 1,
																		variant: "ghost",
																		size: "icon-sm",
																		disabled: task.retrying,
																		onClick: ($event) => handleRetry(task),
																		title: "Retry task"
																	}, {
																		default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
																		_: 1
																	}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(filteredTasks.value, (task) => {
														return openBlock(), createBlock("tr", { key: task.id }, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(StatusBadge_default, { status: statusColor(task.status) }, null, 8, ["status"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-xs uppercase" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(task.type), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(task.name), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createTextVNode(toDisplayString(task.user || "-"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [task.progress ? (openBlock(), createBlock("div", {
																	key: 0,
																	class: "flex items-center gap-2"
																}, [createVNode("div", { class: "h-2 w-20 rounded-full bg-secondary" }, [createVNode("div", {
																	class: "h-2 rounded-full bg-primary transition-all",
																	style: { width: `${task.progress}%` }
																}, null, 4)]), createVNode("span", { class: "text-xs tabular-nums" }, toDisplayString(task.progress) + "%", 1)])) : (openBlock(), createBlock("span", {
																	key: 1,
																	class: "text-sm text-muted-foreground"
																}, "-"))]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(new Date(task.startedAt).toLocaleString()), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(task.duration ? `${task.duration}` : "-"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [task.status === "running" ? (openBlock(), createBlock(Button_default, {
																	key: 0,
																	variant: "ghost",
																	size: "icon-sm",
																	disabled: task.canceling,
																	onClick: ($event) => handleCancel(task),
																	title: "Cancel task"
																}, {
																	default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
																	_: 1
																}, 8, ["disabled", "onClick"])) : createCommentVNode("", true), task.status === "failed" ? (openBlock(), createBlock(Button_default, {
																	key: 1,
																	variant: "ghost",
																	size: "icon-sm",
																	disabled: task.retrying,
																	onClick: ($event) => handleRetry(task),
																	title: "Retry task"
																}, {
																	default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
																	_: 1
																}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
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
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Status")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Type")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Name")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("User")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("Progress")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Start Time")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
														default: withCtx(() => [createTextVNode("Duration")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredTasks.value, (task) => {
												return openBlock(), createBlock("tr", { key: task.id }, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(StatusBadge_default, { status: statusColor(task.status) }, null, 8, ["status"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-mono text-xs uppercase" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(task.type), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(task.name), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(task.user || "-"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [task.progress ? (openBlock(), createBlock("div", {
															key: 0,
															class: "flex items-center gap-2"
														}, [createVNode("div", { class: "h-2 w-20 rounded-full bg-secondary" }, [createVNode("div", {
															class: "h-2 rounded-full bg-primary transition-all",
															style: { width: `${task.progress}%` }
														}, null, 4)]), createVNode("span", { class: "text-xs tabular-nums" }, toDisplayString(task.progress) + "%", 1)])) : (openBlock(), createBlock("span", {
															key: 1,
															class: "text-sm text-muted-foreground"
														}, "-"))]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(new Date(task.startedAt).toLocaleString()), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(task.duration ? `${task.duration}` : "-"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [task.status === "running" ? (openBlock(), createBlock(Button_default, {
															key: 0,
															variant: "ghost",
															size: "icon-sm",
															disabled: task.canceling,
															onClick: ($event) => handleCancel(task),
															title: "Cancel task"
														}, {
															default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["disabled", "onClick"])) : createCommentVNode("", true), task.status === "failed" ? (openBlock(), createBlock(Button_default, {
															key: 1,
															variant: "ghost",
															size: "icon-sm",
															disabled: task.retrying,
															onClick: ($event) => handleRetry(task),
															title: "Retry task"
														}, {
															default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
															_: 1
														}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 2
										}, 1024)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Table_default, null, {
									default: withCtx(() => [createVNode(TableHeader_default, null, {
										default: withCtx(() => [createVNode(TableRow_default, null, {
											default: withCtx(() => [
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Status")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Type")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Name")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("User")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("Progress")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Start Time")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
													default: withCtx(() => [createTextVNode("Duration")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredTasks.value, (task) => {
											return openBlock(), createBlock("tr", { key: task.id }, [
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(StatusBadge_default, { status: statusColor(task.status) }, null, 8, ["status"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "font-mono text-xs uppercase" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(task.type), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(task.name), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(task.user || "-"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [task.progress ? (openBlock(), createBlock("div", {
														key: 0,
														class: "flex items-center gap-2"
													}, [createVNode("div", { class: "h-2 w-20 rounded-full bg-secondary" }, [createVNode("div", {
														class: "h-2 rounded-full bg-primary transition-all",
														style: { width: `${task.progress}%` }
													}, null, 4)]), createVNode("span", { class: "text-xs tabular-nums" }, toDisplayString(task.progress) + "%", 1)])) : (openBlock(), createBlock("span", {
														key: 1,
														class: "text-sm text-muted-foreground"
													}, "-"))]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(new Date(task.startedAt).toLocaleString()), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(task.duration ? `${task.duration}` : "-"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [task.status === "running" ? (openBlock(), createBlock(Button_default, {
														key: 0,
														variant: "ghost",
														size: "icon-sm",
														disabled: task.canceling,
														onClick: ($event) => handleCancel(task),
														title: "Cancel task"
													}, {
														default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
														_: 1
													}, 8, ["disabled", "onClick"])) : createCommentVNode("", true), task.status === "failed" ? (openBlock(), createBlock(Button_default, {
														key: 1,
														variant: "ghost",
														size: "icon-sm",
														disabled: task.retrying,
														onClick: ($event) => handleRetry(task),
														title: "Retry task"
													}, {
														default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
														_: 1
													}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
													_: 2
												}, 1024)
											]);
										}), 128))]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(ssrRenderComponent(CardContent_default, { class: "p-6 text-center" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(EmptyState_default, {
									title: "No tasks found",
									description: "Background jobs will appear here."
								}, null, _parent, _scopeId));
								else return [createVNode(EmptyState_default, {
									title: "No tasks found",
									description: "Background jobs will appear here."
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode(TabsList_default, null, {
						default: withCtx(() => [
							createVNode(TabsTrigger_default, { value: "all" }, {
								default: withCtx(() => [createTextVNode("All")]),
								_: 1
							}),
							createVNode(TabsTrigger_default, { value: "running" }, {
								default: withCtx(() => [createTextVNode("Running")]),
								_: 1
							}),
							createVNode(TabsTrigger_default, { value: "queued" }, {
								default: withCtx(() => [createTextVNode("Queued")]),
								_: 1
							}),
							createVNode(TabsTrigger_default, { value: "completed" }, {
								default: withCtx(() => [createTextVNode("Completed")]),
								_: 1
							}),
							createVNode(TabsTrigger_default, { value: "failed" }, {
								default: withCtx(() => [createTextVNode("Failed")]),
								_: 1
							})
						]),
						_: 1
					})]), filteredTasks.value.length > 0 ? (openBlock(), createBlock(CardContent_default, {
						key: 0,
						class: "overflow-x-auto p-0 mt-4"
					}, {
						default: withCtx(() => [createVNode(Table_default, null, {
							default: withCtx(() => [createVNode(TableHeader_default, null, {
								default: withCtx(() => [createVNode(TableRow_default, null, {
									default: withCtx(() => [
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Status")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Type")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Name")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("User")]),
											_: 1
										}),
										createVNode(TableHead_default, null, {
											default: withCtx(() => [createTextVNode("Progress")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
											default: withCtx(() => [createTextVNode("Start Time")]),
											_: 1
										}),
										createVNode(TableHead_default, { class: "hidden lg:table-cell" }, {
											default: withCtx(() => [createTextVNode("Duration")]),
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
								default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredTasks.value, (task) => {
									return openBlock(), createBlock("tr", { key: task.id }, [
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createVNode(StatusBadge_default, { status: statusColor(task.status) }, null, 8, ["status"])]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "font-mono text-xs uppercase" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(task.type), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "font-medium" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(task.name), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(task.user || "-"), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, null, {
											default: withCtx(() => [task.progress ? (openBlock(), createBlock("div", {
												key: 0,
												class: "flex items-center gap-2"
											}, [createVNode("div", { class: "h-2 w-20 rounded-full bg-secondary" }, [createVNode("div", {
												class: "h-2 rounded-full bg-primary transition-all",
												style: { width: `${task.progress}%` }
											}, null, 4)]), createVNode("span", { class: "text-xs tabular-nums" }, toDisplayString(task.progress) + "%", 1)])) : (openBlock(), createBlock("span", {
												key: 1,
												class: "text-sm text-muted-foreground"
											}, "-"))]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden text-sm md:table-cell" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(new Date(task.startedAt).toLocaleString()), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "hidden text-sm lg:table-cell" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(task.duration ? `${task.duration}` : "-"), 1)]),
											_: 2
										}, 1024),
										createVNode(TableCell_default, { class: "text-right" }, {
											default: withCtx(() => [task.status === "running" ? (openBlock(), createBlock(Button_default, {
												key: 0,
												variant: "ghost",
												size: "icon-sm",
												disabled: task.canceling,
												onClick: ($event) => handleCancel(task),
												title: "Cancel task"
											}, {
												default: withCtx(() => [createVNode(unref(PauseCircle), { class: "h-4 w-4 text-destructive" })]),
												_: 1
											}, 8, ["disabled", "onClick"])) : createCommentVNode("", true), task.status === "failed" ? (openBlock(), createBlock(Button_default, {
												key: 1,
												variant: "ghost",
												size: "icon-sm",
												disabled: task.retrying,
												onClick: ($event) => handleRetry(task),
												title: "Retry task"
											}, {
												default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-4 w-4 text-success" })]),
												_: 1
											}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
											_: 2
										}, 1024)
									]);
								}), 128))]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1024)) : (openBlock(), createBlock(CardContent_default, {
						key: 1,
						class: "p-6 text-center"
					}, {
						default: withCtx(() => [createVNode(EmptyState_default, {
							title: "No tasks found",
							description: "Background jobs will appear here."
						})]),
						_: 1
					}))];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<div class="space-y-2"><!--[-->`);
				ssrRenderList(6, (n) => {
					_push(ssrRenderComponent(Skeleton_default, {
						key: n,
						class: "h-12 w-full"
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/tasks.vue
var _sfc_setup = tasks_vue_vue_type_script_setup_true_lang_default.setup;
tasks_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/tasks.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var tasks_default = tasks_vue_vue_type_script_setup_true_lang_default;

export { tasks_default as default };
//# sourceMappingURL=tasks-52LiuV8N.mjs.map
