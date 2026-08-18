import { u as useRoute$2, N as NuxtLink } from '../virtual/entry.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { P as PageHeader_default } from './PageHeader--WF59PrG.mjs';
import { E as EmptyState_default } from './EmptyState-D3MDIOJL.mjs';
import { T as Table_default, a as TableHeader_default, b as TableRow_default, c as TableHead_default, d as TableBody_default, e as TableCell_default } from './TableRow-Dmxs-qOs.mjs';
import { u as useDns, d as dnsService } from './useDns-HaK7nZD1.mjs';
import { L as Label_default } from './Label-Cjy7Qlko.mjs';
import { S as Select_default, a as SelectTrigger_default, b as SelectContent_default, c as SelectItem_default } from './SelectItem-DiaoY-js.mjs';
import { S as SelectValue_default } from './SelectValue-ijPTefv3.mjs';
import { C as ConfirmDialog_default } from './ConfirmDialog-CiZbrOiy.mjs';
import { D as Dialog_default, a as DialogContent_default, b as DialogHeader_default, c as DialogTitle_default } from './DialogTitle-Kjlo0Cy0.mjs';
import { D as DialogFooter_default } from './DialogFooter-CFN14NNd.mjs';
import { defineComponent, computed, ref, watch, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { ArrowLeft, Download, Plus, Trash2, Pencil } from '@lucide/vue';
import { toast } from 'vue-sonner';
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
import './api-0DQVgFcn.mjs';
import './modules-zpi8hKhr.mjs';
import './helpers-DOEFHo2z.mjs';

//#region app/pages/dns/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute$2();
		const zoneId = computed(() => route.params.id);
		const { activeZone, records, recordsLoading, error, loadRecords, createRecord, updateRecord, deleteRecord, bulkDelete } = useDns();
		const search = ref("");
		const selectedIds = ref([]);
		const showAddDialog = ref(false);
		const editingRecord = ref(null);
		const recordToDelete = ref(null);
		const saving = ref(false);
		const form = ref({
			type: "A",
			name: "",
			content: "",
			ttl: 3600,
			priority: null
		});
		const filteredRecords = computed(() => {
			if (!search.value) return records.value;
			const q = search.value.toLowerCase();
			return records.value.filter((r) => r.name.toLowerCase().includes(q) || r.content.toLowerCase().includes(q) || r.type.toLowerCase().includes(q));
		});
		watch(zoneId, (id) => {
			if (id) loadRecords(id);
		}, { immediate: true });
		async function openAdd() {
			editingRecord.value = null;
			form.value = {
				type: "A",
				name: "",
				content: "",
				ttl: 3600,
				priority: null
			};
			showAddDialog.value = true;
		}
		async function openEdit(record) {
			editingRecord.value = record;
			form.value = {
				type: record.type,
				name: record.name,
				content: record.content,
				ttl: record.ttl,
				priority: record.priority
			};
			showAddDialog.value = true;
		}
		async function saveRecord() {
			if (!form.value.name || !form.value.content) {
				toast.error("Name and content are required");
				return;
			}
			saving.value = true;
			const ok = editingRecord.value ? await updateRecord(editingRecord.value.id, { ...form.value }, zoneId.value) : await createRecord({
				zoneId: zoneId.value,
				...form.value
			});
			saving.value = false;
			if (ok) {
				toast.success(editingRecord.value ? "Record updated" : "Record created");
				showAddDialog.value = false;
			} else toast.error("Operation failed");
		}
		async function confirmDelete() {
			if (!recordToDelete.value) return;
			const ok = await deleteRecord(recordToDelete.value.id, zoneId.value);
			recordToDelete.value = null;
			if (ok) toast.success("Record deleted");
		}
		async function handleBulkDelete() {
			if (selectedIds.value.length === 0) return;
			if (await bulkDelete(selectedIds.value, zoneId.value)) {
				toast.success(`${selectedIds.value.length} records deleted`);
				selectedIds.value = [];
			}
		}
		async function handleExport() {
			try {
				const zoneFile = await dnsService.exportZone(zoneId.value);
				const blob = new Blob([zoneFile], { type: "text/plain" });
				const url = URL.createObjectURL(blob);
				const a = (void 0).createElement("a");
				a.href = url;
				a.download = `${activeZone.value?.domain ?? "zone"}.zone.txt`;
				a.click();
				URL.revokeObjectURL(url);
				toast.success("Zone exported");
			} catch {
				toast.error("Export failed");
			}
		}
		function toggleSelect(id) {
			const idx = selectedIds.value.indexOf(id);
			if (idx >= 0) selectedIds.value.splice(idx, 1);
			else selectedIds.value.push(id);
		}
		function toggleSelectAll() {
			if (selectedIds.value.length === filteredRecords.value.length) selectedIds.value = [];
			else selectedIds.value = filteredRecords.value.map((r) => r.id);
		}
		const needsPriority = computed(() => form.value.type === "MX" || form.value.type === "SRV");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(PageHeader_default, {
				title: unref(activeZone) ? `DNS: ${unref(activeZone).domain}` : "DNS Zone",
				description: "Manage DNS records for this zone"
			}, {
				actions: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_NuxtLink, { to: "/dns" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, {
									variant: "outline",
									size: "sm"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(` All Zones `);
										} else return [createVNode(unref(ArrowLeft), { class: "h-4 w-4" }), createTextVNode(" All Zones ")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, {
									variant: "outline",
									size: "sm"
								}, {
									default: withCtx(() => [createVNode(unref(ArrowLeft), { class: "h-4 w-4" }), createTextVNode(" All Zones ")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							variant: "outline",
							size: "sm",
							onClick: handleExport
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Download), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Export `);
								} else return [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Export ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Button_default, {
							size: "sm",
							onClick: openAdd
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Add Record `);
								} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Record ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(_component_NuxtLink, { to: "/dns" }, {
							default: withCtx(() => [createVNode(Button_default, {
								variant: "outline",
								size: "sm"
							}, {
								default: withCtx(() => [createVNode(unref(ArrowLeft), { class: "h-4 w-4" }), createTextVNode(" All Zones ")]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(Button_default, {
							variant: "outline",
							size: "sm",
							onClick: handleExport
						}, {
							default: withCtx(() => [createVNode(unref(Download), { class: "h-4 w-4" }), createTextVNode(" Export ")]),
							_: 1
						}),
						createVNode(Button_default, {
							size: "sm",
							onClick: openAdd
						}, {
							default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Record ")]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			if (unref(activeZone)) _push(ssrRenderComponent(Card_default, { class: "mb-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(CardContent_default, { class: "flex flex-wrap items-center gap-x-8 gap-y-2 p-4 text-sm" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div${_scopeId}><span class="text-muted-foreground"${_scopeId}>Serial:</span> <span class="font-mono"${_scopeId}>${ssrInterpolate(unref(activeZone).serial)}</span></div><div${_scopeId}><span class="text-muted-foreground"${_scopeId}>Provider:</span> `);
								_push(ssrRenderComponent(Badge_default, {
									variant: "secondary",
									class: "capitalize"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(unref(activeZone).provider)}`);
										else return [createTextVNode(toDisplayString(unref(activeZone).provider), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div${_scopeId}><span class="text-muted-foreground"${_scopeId}>Nameservers:</span> <span class="font-mono text-xs"${_scopeId}>${ssrInterpolate(unref(activeZone).nameservers.join(", "))}</span></div><div${_scopeId}><span class="text-muted-foreground"${_scopeId}>Propagation:</span>`);
								_push(ssrRenderComponent(Badge_default, {
									variant: unref(activeZone).propagationStatus === "propagated" ? "success" : "warning",
									class: "ml-1"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(unref(activeZone).propagationStatus)}`);
										else return [createTextVNode(toDisplayString(unref(activeZone).propagationStatus), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div>`);
							} else return [
								createVNode("div", null, [
									createVNode("span", { class: "text-muted-foreground" }, "Serial:"),
									createTextVNode(),
									createVNode("span", { class: "font-mono" }, toDisplayString(unref(activeZone).serial), 1)
								]),
								createVNode("div", null, [
									createVNode("span", { class: "text-muted-foreground" }, "Provider:"),
									createTextVNode(),
									createVNode(Badge_default, {
										variant: "secondary",
										class: "capitalize"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(activeZone).provider), 1)]),
										_: 1
									})
								]),
								createVNode("div", null, [
									createVNode("span", { class: "text-muted-foreground" }, "Nameservers:"),
									createTextVNode(),
									createVNode("span", { class: "font-mono text-xs" }, toDisplayString(unref(activeZone).nameservers.join(", ")), 1)
								]),
								createVNode("div", null, [createVNode("span", { class: "text-muted-foreground" }, "Propagation:"), createVNode(Badge_default, {
									variant: unref(activeZone).propagationStatus === "propagated" ? "success" : "warning",
									class: "ml-1"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(activeZone).propagationStatus), 1)]),
									_: 1
								}, 8, ["variant"])])
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(CardContent_default, { class: "flex flex-wrap items-center gap-x-8 gap-y-2 p-4 text-sm" }, {
						default: withCtx(() => [
							createVNode("div", null, [
								createVNode("span", { class: "text-muted-foreground" }, "Serial:"),
								createTextVNode(),
								createVNode("span", { class: "font-mono" }, toDisplayString(unref(activeZone).serial), 1)
							]),
							createVNode("div", null, [
								createVNode("span", { class: "text-muted-foreground" }, "Provider:"),
								createTextVNode(),
								createVNode(Badge_default, {
									variant: "secondary",
									class: "capitalize"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(activeZone).provider), 1)]),
									_: 1
								})
							]),
							createVNode("div", null, [
								createVNode("span", { class: "text-muted-foreground" }, "Nameservers:"),
								createTextVNode(),
								createVNode("span", { class: "font-mono text-xs" }, toDisplayString(unref(activeZone).nameservers.join(", ")), 1)
							]),
							createVNode("div", null, [createVNode("span", { class: "text-muted-foreground" }, "Propagation:"), createVNode(Badge_default, {
								variant: unref(activeZone).propagationStatus === "propagated" ? "success" : "warning",
								class: "ml-1"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(activeZone).propagationStatus), 1)]),
								_: 1
							}, 8, ["variant"])])
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if (unref(error)) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(error),
				onRetry: ($event) => unref(loadRecords)(zoneId.value)
			}, null, _parent));
			else {
				_push(`<!--[--><div class="mb-4 flex items-center justify-between gap-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: search.value,
					"onUpdate:modelValue": ($event) => search.value = $event,
					placeholder: "Search records...",
					class: "max-w-sm"
				}, null, _parent));
				if (selectedIds.value.length > 0) _push(ssrRenderComponent(Button_default, {
					variant: "destructive",
					size: "sm",
					onClick: handleBulkDelete
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Delete ${ssrInterpolate(selectedIds.value.length)} selected `);
						} else return [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Delete " + toDisplayString(selectedIds.value.length) + " selected ", 1)];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
				if (unref(recordsLoading)) {
					_push(`<div class="space-y-2"><!--[-->`);
					ssrRenderList(5, (n) => {
						_push(ssrRenderComponent(Skeleton_default, {
							key: n,
							class: "h-12 w-full"
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else if (filteredRecords.value.length === 0) _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(EmptyState_default, {
							title: "No DNS records",
							description: "Add your first record to this zone."
						}, {
							action: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, { onClick: openAdd }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(Plus), { class: "h-4 w-4" }, null, _parent, _scopeId));
											_push(` Add Record`);
										} else return [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Record")];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, { onClick: openAdd }, {
									default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Record")]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(EmptyState_default, {
							title: "No DNS records",
							description: "Add your first record to this zone."
						}, {
							action: withCtx(() => [createVNode(Button_default, { onClick: openAdd }, {
								default: withCtx(() => [createVNode(unref(Plus), { class: "h-4 w-4" }), createTextVNode(" Add Record")]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(ssrRenderComponent(Card_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(CardContent_default, { class: "overflow-x-auto p-0" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Table_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(TableHeader_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(TableRow_default, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(TableHead_default, { class: "w-10" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`<input type="checkbox"${ssrIncludeBooleanAttr(selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0) ? " checked" : ""}${_scopeId}>`);
																		else return [createVNode("input", {
																			type: "checkbox",
																			checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
																			onChange: toggleSelectAll
																		}, null, 40, ["checked"])];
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
																		if (_push) _push(`Content`);
																		else return [createTextVNode("Content")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`TTL`);
																		else return [createTextVNode("TTL")];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`Priority`);
																		else return [createTextVNode("Priority")];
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
																createVNode(TableHead_default, { class: "w-10" }, {
																	default: withCtx(() => [createVNode("input", {
																		type: "checkbox",
																		checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
																		onChange: toggleSelectAll
																	}, null, 40, ["checked"])]),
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
																	default: withCtx(() => [createTextVNode("Content")]),
																	_: 1
																}),
																createVNode(TableHead_default, null, {
																	default: withCtx(() => [createTextVNode("TTL")]),
																	_: 1
																}),
																createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																	default: withCtx(() => [createTextVNode("Priority")]),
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
															createVNode(TableHead_default, { class: "w-10" }, {
																default: withCtx(() => [createVNode("input", {
																	type: "checkbox",
																	checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
																	onChange: toggleSelectAll
																}, null, 40, ["checked"])]),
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
																default: withCtx(() => [createTextVNode("Content")]),
																_: 1
															}),
															createVNode(TableHead_default, null, {
																default: withCtx(() => [createTextVNode("TTL")]),
																_: 1
															}),
															createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
																default: withCtx(() => [createTextVNode("Priority")]),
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
														ssrRenderList(filteredRecords.value, (record) => {
															_push(`<tr class="transition-colors hover:bg-muted/50"${_scopeId}>`);
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<input type="checkbox"${ssrIncludeBooleanAttr(selectedIds.value.includes(record.id)) ? " checked" : ""}${_scopeId}>`);
																	else return [createVNode("input", {
																		type: "checkbox",
																		checked: selectedIds.value.includes(record.id),
																		onChange: ($event) => toggleSelect(record.id)
																	}, null, 40, ["checked", "onChange"])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(record.type)}`);
																			else return [createTextVNode(toDisplayString(record.type), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(Badge_default, { variant: "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(record.type), 1)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(record.name)}`);
																	else return [createTextVNode(toDisplayString(record.name), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, {
																class: "max-w-xs truncate font-mono text-sm",
																title: record.content
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(record.content)}`);
																	else return [createTextVNode(toDisplayString(record.content), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(record.ttl)}`);
																	else return [createTextVNode(toDisplayString(record.ttl), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(record.priority ?? "—")}`);
																	else return [createTextVNode(toDisplayString(record.priority ?? "—"), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(ssrRenderComponent(TableCell_default, { class: "text-right" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) {
																		_push(`<div class="flex justify-end gap-1"${_scopeId}>`);
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => openEdit(record)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(Pencil), { class: "h-4 w-4" }, null, _parent, _scopeId));
																				else return [createVNode(unref(Pencil), { class: "h-4 w-4" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(ssrRenderComponent(Button_default, {
																			variant: "ghost",
																			size: "icon-sm",
																			onClick: ($event) => recordToDelete.value = record
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4 text-destructive" }, null, _parent, _scopeId));
																				else return [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		_push(`</div>`);
																	} else return [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => openEdit(record)
																	}, {
																		default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" })]),
																		_: 1
																	}, 8, ["onClick"]), createVNode(Button_default, {
																		variant: "ghost",
																		size: "icon-sm",
																		onClick: ($event) => recordToDelete.value = record
																	}, {
																		default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																		_: 1
																	}, 8, ["onClick"])])];
																}),
																_: 2
															}, _parent, _scopeId));
															_push(`</tr>`);
														});
														_push(`<!--]-->`);
													} else return [(openBlock(true), createBlock(Fragment, null, renderList(filteredRecords.value, (record) => {
														return openBlock(), createBlock("tr", {
															key: record.id,
															class: "transition-colors hover:bg-muted/50"
														}, [
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode("input", {
																	type: "checkbox",
																	checked: selectedIds.value.includes(record.id),
																	onChange: ($event) => toggleSelect(record.id)
																}, null, 40, ["checked", "onChange"])]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, null, {
																default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(record.type), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(record.name), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, {
																class: "max-w-xs truncate font-mono text-sm",
																title: record.content
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(record.content), 1)]),
																_: 2
															}, 1032, ["title"]),
															createVNode(TableCell_default, { class: "font-mono text-sm" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(record.ttl), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(record.priority ?? "—"), 1)]),
																_: 2
															}, 1024),
															createVNode(TableCell_default, { class: "text-right" }, {
																default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: ($event) => openEdit(record)
																}, {
																	default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" })]),
																	_: 1
																}, 8, ["onClick"]), createVNode(Button_default, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: ($event) => recordToDelete.value = record
																}, {
																	default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
																	_: 1
																}, 8, ["onClick"])])]),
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
													createVNode(TableHead_default, { class: "w-10" }, {
														default: withCtx(() => [createVNode("input", {
															type: "checkbox",
															checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
															onChange: toggleSelectAll
														}, null, 40, ["checked"])]),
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
														default: withCtx(() => [createTextVNode("Content")]),
														_: 1
													}),
													createVNode(TableHead_default, null, {
														default: withCtx(() => [createTextVNode("TTL")]),
														_: 1
													}),
													createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
														default: withCtx(() => [createTextVNode("Priority")]),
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
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredRecords.value, (record) => {
												return openBlock(), createBlock("tr", {
													key: record.id,
													class: "transition-colors hover:bg-muted/50"
												}, [
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode("input", {
															type: "checkbox",
															checked: selectedIds.value.includes(record.id),
															onChange: ($event) => toggleSelect(record.id)
														}, null, 40, ["checked", "onChange"])]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, null, {
														default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(record.type), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(record.name), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, {
														class: "max-w-xs truncate font-mono text-sm",
														title: record.content
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(record.content), 1)]),
														_: 2
													}, 1032, ["title"]),
													createVNode(TableCell_default, { class: "font-mono text-sm" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(record.ttl), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(record.priority ?? "—"), 1)]),
														_: 2
													}, 1024),
													createVNode(TableCell_default, { class: "text-right" }, {
														default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => openEdit(record)
														}, {
															default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" })]),
															_: 1
														}, 8, ["onClick"]), createVNode(Button_default, {
															variant: "ghost",
															size: "icon-sm",
															onClick: ($event) => recordToDelete.value = record
														}, {
															default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
															_: 1
														}, 8, ["onClick"])])]),
														_: 2
													}, 1024)
												]);
											}), 128))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Table_default, null, {
									default: withCtx(() => [createVNode(TableHeader_default, null, {
										default: withCtx(() => [createVNode(TableRow_default, null, {
											default: withCtx(() => [
												createVNode(TableHead_default, { class: "w-10" }, {
													default: withCtx(() => [createVNode("input", {
														type: "checkbox",
														checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
														onChange: toggleSelectAll
													}, null, 40, ["checked"])]),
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
													default: withCtx(() => [createTextVNode("Content")]),
													_: 1
												}),
												createVNode(TableHead_default, null, {
													default: withCtx(() => [createTextVNode("TTL")]),
													_: 1
												}),
												createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
													default: withCtx(() => [createTextVNode("Priority")]),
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
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredRecords.value, (record) => {
											return openBlock(), createBlock("tr", {
												key: record.id,
												class: "transition-colors hover:bg-muted/50"
											}, [
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode("input", {
														type: "checkbox",
														checked: selectedIds.value.includes(record.id),
														onChange: ($event) => toggleSelect(record.id)
													}, null, 40, ["checked", "onChange"])]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, null, {
													default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(record.type), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "font-mono text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(record.name), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, {
													class: "max-w-xs truncate font-mono text-sm",
													title: record.content
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(record.content), 1)]),
													_: 2
												}, 1032, ["title"]),
												createVNode(TableCell_default, { class: "font-mono text-sm" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(record.ttl), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(record.priority ?? "—"), 1)]),
													_: 2
												}, 1024),
												createVNode(TableCell_default, { class: "text-right" }, {
													default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														onClick: ($event) => openEdit(record)
													}, {
														default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" })]),
														_: 1
													}, 8, ["onClick"]), createVNode(Button_default, {
														variant: "ghost",
														size: "icon-sm",
														onClick: ($event) => recordToDelete.value = record
													}, {
														default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
														_: 1
													}, 8, ["onClick"])])]),
													_: 2
												}, 1024)
											]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(CardContent_default, { class: "overflow-x-auto p-0" }, {
							default: withCtx(() => [createVNode(Table_default, null, {
								default: withCtx(() => [createVNode(TableHeader_default, null, {
									default: withCtx(() => [createVNode(TableRow_default, null, {
										default: withCtx(() => [
											createVNode(TableHead_default, { class: "w-10" }, {
												default: withCtx(() => [createVNode("input", {
													type: "checkbox",
													checked: selectedIds.value.length === filteredRecords.value.length && filteredRecords.value.length > 0,
													onChange: toggleSelectAll
												}, null, 40, ["checked"])]),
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
												default: withCtx(() => [createTextVNode("Content")]),
												_: 1
											}),
											createVNode(TableHead_default, null, {
												default: withCtx(() => [createTextVNode("TTL")]),
												_: 1
											}),
											createVNode(TableHead_default, { class: "hidden md:table-cell" }, {
												default: withCtx(() => [createTextVNode("Priority")]),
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
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(filteredRecords.value, (record) => {
										return openBlock(), createBlock("tr", {
											key: record.id,
											class: "transition-colors hover:bg-muted/50"
										}, [
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode("input", {
													type: "checkbox",
													checked: selectedIds.value.includes(record.id),
													onChange: ($event) => toggleSelect(record.id)
												}, null, 40, ["checked", "onChange"])]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, null, {
												default: withCtx(() => [createVNode(Badge_default, { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(record.type), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "font-mono text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(record.name), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, {
												class: "max-w-xs truncate font-mono text-sm",
												title: record.content
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(record.content), 1)]),
												_: 2
											}, 1032, ["title"]),
											createVNode(TableCell_default, { class: "font-mono text-sm" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(record.ttl), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "hidden font-mono text-sm md:table-cell" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(record.priority ?? "—"), 1)]),
												_: 2
											}, 1024),
											createVNode(TableCell_default, { class: "text-right" }, {
												default: withCtx(() => [createVNode("div", { class: "flex justify-end gap-1" }, [createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													onClick: ($event) => openEdit(record)
												}, {
													default: withCtx(() => [createVNode(unref(Pencil), { class: "h-4 w-4" })]),
													_: 1
												}, 8, ["onClick"]), createVNode(Button_default, {
													variant: "ghost",
													size: "icon-sm",
													onClick: ($event) => recordToDelete.value = record
												}, {
													default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4 text-destructive" })]),
													_: 1
												}, 8, ["onClick"])])]),
												_: 2
											}, 1024)
										]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(Dialog_default, {
				open: showAddDialog.value,
				"onUpdate:open": ($event) => showAddDialog.value = $event
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(DialogHeader_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(DialogTitle_default, null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(editingRecord.value ? "Edit Record" : "Add DNS Record")}`);
												else return [createTextVNode(toDisplayString(editingRecord.value ? "Edit Record" : "Add DNS Record"), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(editingRecord.value ? "Edit Record" : "Add DNS Record"), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`<div class="space-y-4"${_scopeId}><div class="grid grid-cols-2 gap-4"${_scopeId}><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Type`);
										else return [createTextVNode("Type")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, {
									modelValue: form.value.type,
									"onUpdate:modelValue": ($event) => form.value.type = $event
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(SelectTrigger_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(SelectValue_default, null, null, _parent, _scopeId));
													else return [createVNode(SelectValue_default)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(SelectContent_default, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<!--[-->`);
														ssrRenderList([
															"A",
															"AAAA",
															"CNAME",
															"MX",
															"TXT",
															"NS",
															"SRV",
															"CAA"
														], (t) => {
															_push(ssrRenderComponent(SelectItem_default, {
																key: t,
																value: t
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(t)}`);
																	else return [createTextVNode(toDisplayString(t), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
														});
														_push(`<!--]-->`);
													} else return [(openBlock(), createBlock(Fragment, null, renderList([
														"A",
														"AAAA",
														"CNAME",
														"MX",
														"TXT",
														"NS",
														"SRV",
														"CAA"
													], (t) => {
														return createVNode(SelectItem_default, {
															key: t,
															value: t
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(t), 1)]),
															_: 2
														}, 1032, ["value"]);
													}), 64))];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList([
												"A",
												"AAAA",
												"CNAME",
												"MX",
												"TXT",
												"NS",
												"SRV",
												"CAA"
											], (t) => {
												return createVNode(SelectItem_default, {
													key: t,
													value: t
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(t), 1)]),
													_: 2
												}, 1032, ["value"]);
											}), 64))]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`TTL`);
										else return [createTextVNode("TTL")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.ttl,
									"onUpdate:modelValue": ($event) => form.value.ttl = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "60"
								}, null, _parent, _scopeId));
								_push(`</div></div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Name`);
										else return [createTextVNode("Name")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.name,
									"onUpdate:modelValue": ($event) => form.value.name = $event,
									placeholder: "@ or subdomain"
								}, null, _parent, _scopeId));
								_push(`</div><div${_scopeId}>`);
								_push(ssrRenderComponent(Label_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`Content`);
										else return [createTextVNode("Content")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Input_default, {
									modelValue: form.value.content,
									"onUpdate:modelValue": ($event) => form.value.content = $event,
									placeholder: "IP address, hostname, or text",
									class: "font-mono"
								}, null, _parent, _scopeId));
								_push(`</div>`);
								if (needsPriority.value) {
									_push(`<div${_scopeId}>`);
									_push(ssrRenderComponent(Label_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`Priority`);
											else return [createTextVNode("Priority")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Input_default, {
										modelValue: form.value.priority,
										"onUpdate:modelValue": ($event) => form.value.priority = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0"
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else _push(`<!---->`);
								_push(`</div>`);
								_push(ssrRenderComponent(DialogFooter_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(Button_default, {
												variant: "outline",
												onClick: ($event) => showAddDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`Cancel`);
													else return [createTextVNode("Cancel")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(Button_default, {
												disabled: saving.value,
												onClick: saveRecord
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(saving.value ? "Saving..." : editingRecord.value ? "Update" : "Create")}`);
													else return [createTextVNode(toDisplayString(saving.value ? "Saving..." : editingRecord.value ? "Update" : "Create"), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(Button_default, {
											variant: "outline",
											onClick: ($event) => showAddDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("Cancel")]),
											_: 1
										}, 8, ["onClick"]), createVNode(Button_default, {
											disabled: saving.value,
											onClick: saveRecord
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : editingRecord.value ? "Update" : "Create"), 1)]),
											_: 1
										}, 8, ["disabled"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(DialogHeader_default, null, {
									default: withCtx(() => [createVNode(DialogTitle_default, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(editingRecord.value ? "Edit Record" : "Add DNS Record"), 1)]),
										_: 1
									})]),
									_: 1
								}),
								createVNode("div", { class: "space-y-4" }, [
									createVNode("div", { class: "grid grid-cols-2 gap-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Type")]),
										_: 1
									}), createVNode(Select_default, {
										modelValue: form.value.type,
										"onUpdate:modelValue": ($event) => form.value.type = $event
									}, {
										default: withCtx(() => [createVNode(SelectTrigger_default, null, {
											default: withCtx(() => [createVNode(SelectValue_default)]),
											_: 1
										}), createVNode(SelectContent_default, null, {
											default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList([
												"A",
												"AAAA",
												"CNAME",
												"MX",
												"TXT",
												"NS",
												"SRV",
												"CAA"
											], (t) => {
												return createVNode(SelectItem_default, {
													key: t,
													value: t
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(t), 1)]),
													_: 2
												}, 1032, ["value"]);
											}), 64))]),
											_: 1
										})]),
										_: 1
									}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("TTL")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.ttl,
										"onUpdate:modelValue": ($event) => form.value.ttl = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "60"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Name")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.name,
										"onUpdate:modelValue": ($event) => form.value.name = $event,
										placeholder: "@ or subdomain"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									createVNode("div", null, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Content")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.content,
										"onUpdate:modelValue": ($event) => form.value.content = $event,
										placeholder: "IP address, hostname, or text",
										class: "font-mono"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
									needsPriority.value ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(Label_default, null, {
										default: withCtx(() => [createTextVNode("Priority")]),
										_: 1
									}), createVNode(Input_default, {
										modelValue: form.value.priority,
										"onUpdate:modelValue": ($event) => form.value.priority = $event,
										modelModifiers: { number: true },
										type: "number",
										min: "0"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true)
								]),
								createVNode(DialogFooter_default, null, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										onClick: ($event) => showAddDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("Cancel")]),
										_: 1
									}, 8, ["onClick"]), createVNode(Button_default, {
										disabled: saving.value,
										onClick: saveRecord
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : editingRecord.value ? "Update" : "Create"), 1)]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(DialogContent_default, { class: "max-w-md" }, {
						default: withCtx(() => [
							createVNode(DialogHeader_default, null, {
								default: withCtx(() => [createVNode(DialogTitle_default, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(editingRecord.value ? "Edit Record" : "Add DNS Record"), 1)]),
									_: 1
								})]),
								_: 1
							}),
							createVNode("div", { class: "space-y-4" }, [
								createVNode("div", { class: "grid grid-cols-2 gap-4" }, [createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Type")]),
									_: 1
								}), createVNode(Select_default, {
									modelValue: form.value.type,
									"onUpdate:modelValue": ($event) => form.value.type = $event
								}, {
									default: withCtx(() => [createVNode(SelectTrigger_default, null, {
										default: withCtx(() => [createVNode(SelectValue_default)]),
										_: 1
									}), createVNode(SelectContent_default, null, {
										default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList([
											"A",
											"AAAA",
											"CNAME",
											"MX",
											"TXT",
											"NS",
											"SRV",
											"CAA"
										], (t) => {
											return createVNode(SelectItem_default, {
												key: t,
												value: t
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(t), 1)]),
												_: 2
											}, 1032, ["value"]);
										}), 64))]),
										_: 1
									})]),
									_: 1
								}, 8, ["modelValue", "onUpdate:modelValue"])]), createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("TTL")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.ttl,
									"onUpdate:modelValue": ($event) => form.value.ttl = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "60"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Name")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.name,
									"onUpdate:modelValue": ($event) => form.value.name = $event,
									placeholder: "@ or subdomain"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								createVNode("div", null, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Content")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.content,
									"onUpdate:modelValue": ($event) => form.value.content = $event,
									placeholder: "IP address, hostname, or text",
									class: "font-mono"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
								needsPriority.value ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(Label_default, null, {
									default: withCtx(() => [createTextVNode("Priority")]),
									_: 1
								}), createVNode(Input_default, {
									modelValue: form.value.priority,
									"onUpdate:modelValue": ($event) => form.value.priority = $event,
									modelModifiers: { number: true },
									type: "number",
									min: "0"
								}, null, 8, ["modelValue", "onUpdate:modelValue"])])) : createCommentVNode("", true)
							]),
							createVNode(DialogFooter_default, null, {
								default: withCtx(() => [createVNode(Button_default, {
									variant: "outline",
									onClick: ($event) => showAddDialog.value = false
								}, {
									default: withCtx(() => [createTextVNode("Cancel")]),
									_: 1
								}, 8, ["onClick"]), createVNode(Button_default, {
									disabled: saving.value,
									onClick: saveRecord
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(saving.value ? "Saving..." : editingRecord.value ? "Update" : "Create"), 1)]),
									_: 1
								}, 8, ["disabled"])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(ConfirmDialog_default, {
				open: !!recordToDelete.value,
				title: "Delete DNS record?",
				description: `This will remove the ${recordToDelete.value?.type} record for ${recordToDelete.value?.name}. This action cannot be undone.`,
				"confirm-label": "Delete",
				"onUpdate:open": ($event) => recordToDelete.value = null,
				onConfirm: confirmDelete
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/dns/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dns/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-Vobcway5.mjs.map
