import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { c as cn } from './utils-BfrtGQwS.mjs';
import { B as Button_default } from './Button-Bs3xmb0D.mjs';
import { C as Card_default } from './Card-Tmx_E6dP.mjs';
import { C as CardHeader_default } from './CardHeader-DI1Cs_s9.mjs';
import { C as CardContent_default } from './CardContent-Dk54aXE0.mjs';
import { I as Input_default } from './Input-Dj9AJNlU.mjs';
import { B as Badge_default } from './Badge-C7cG3MYn.mjs';
import { S as StatusBadge_default } from './StatusBadge-D4FQd6Wn.mjs';
import { S as Skeleton_default } from './Skeleton-Czv2bi3U.mjs';
import { E as ErrorState_default } from './ErrorState-Dlo7g1Or.mjs';
import { t as timeAgo } from './format-CIbp2GHy.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createVNode, createTextVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { Bot, Trash2, PlayCircle, X, Loader2, ArrowUp, CheckCircle, XCircle } from '@lucide/vue';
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
import 'clsx';
import 'tailwind-merge';
import 'reka-ui';
import 'class-variance-authority';
import '@vueuse/core';

//#region app/services/agent.ts
function step(id, title, command, output) {
	return {
		title,
		command,
		output
	};
}
var LARAVEL_PLAN = {
	title: "Install Laravel dengan PHP 8.3",
	steps: [
		step("s1", "Verify PHP 8.3 is installed", "php8.3 -v", ["PHP 8.3.14 (fpm-fcgi) (built: Dec 20 2025 14:11:22)", "Zend Engine v4.3.14"]),
		step("s2", "Install Composer", "curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer", ["Composer (version 2.8.4) successfully installed to: /usr/local/bin/composer"]),
		step("s3", "Create Laravel project", "composer create-project laravel/laravel /www/wwwroot/app", [
			"Creating a \"laravel/laravel\" project...",
			"Installing laravel/laravel (v11.6.1)",
			"> Application ready! Build something amazing."
		]),
		step("s4", "Create MySQL database", "mysql -e \"CREATE DATABASE app CHARACTER SET utf8mb4\"", ["Query OK, 1 row affected (0.01 sec)"]),
		step("s5", "Configure Nginx virtual host", "systemctl reload nginx", ["server_name app.example.com; root /www/wwwroot/app/public;", "nginx: configuration test successful — reloaded"]),
		step("s6", "Register website in MyPanel", "mypanel site create --domain app.example.com --php 8.3", ["Website app.example.com created and linked to PHP 8.3-FPM"])
	]
};
var WORDPRESS_PLAN = {
	title: "Deploy WordPress site",
	steps: [
		step("s1", "Download WordPress core", "wp core download --path=/www/wwwroot/blog --locale=en_US", ["Downloading WordPress 6.7.1 (en_US)...", "Success: WordPress downloaded."]),
		step("s2", "Create database and user", "wp db create", ["Query OK, 1 row affected", "Success: Database 'blog_wp' created."]),
		step("s3", "Generate wp-config.php", "wp config create", ["Success: Generated wp-config.php."]),
		step("s4", "Run installer", "wp core install --url=blog.example.com", ["Success: WordPress installed successfully."]),
		step("s5", "Enable SSL and reload Nginx", "certbot --nginx -d blog.example.com && systemctl reload nginx", ["Successfully received certificate.", "nginx reloaded."])
	]
};
var SSL_PLAN = {
	title: "Issue & install SSL certificate",
	steps: [
		step("s1", "Validate domain DNS", "dig +short example.com A", ["103.28.54.17", "DNS points to this server — OK"]),
		step("s2", "Request certificate from Let's Encrypt", "certbot certonly --nginx -d example.com", ["Challenge passed (http-01).", "Certificate issued, valid 90 days."]),
		step("s3", "Install certificate into Nginx vhost", "systemctl reload nginx", ["ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem", "nginx reloaded."]),
		step("s4", "Schedule auto-renewal", "certbot renew --dry-run", ["The dry run was successful."])
	]
};
var BACKUP_PLAN = {
	title: "Create full server backup",
	steps: [
		step("s1", "Snapshot databases", "mysqldump --all-databases | gzip > /www/backup/all-db.sql.gz", ["Dumped 6 databases (4.1 GB → 610 MB compressed)"]),
		step("s2", "Archive website files", "tar -czf /www/backup/wwwroot.tar.gz /www/wwwroot", ["Archived 4 sites (6.2 GB → 2.9 GB)"]),
		step("s3", "Verify archive integrity", "gzip -t /www/backup/wwwroot.tar.gz", ["Integrity check passed."])
	]
};
var DIAGNOSTIC_REPLIES = [`I checked the live metrics. CPU is currently around 24% across 4 cores and memory usage is 40% (3.2 GB / 8 GB), so the server is healthy.\n\nThe top consumers are:\n• mysqld — 612 MB RAM\n• docker — 214 MB RAM\n• php8.3-fpm — 132 MB RAM\n\nNo action is required right now. Want me to set up an alert for when CPU stays above 80% for 5 minutes?`, `I inspected the recent logs and found nothing critical. There were 3 slow queries in the MySQL slow log (> 2s) coming from the acme_blog database.\n\nSuggestions:\n1. Add indexes on wp_postmeta.meta_key\n2. Enable the query cache in Redis for hot endpoints\n\nShall I prepare a plan to apply these optimizations?`];
function buildAgentReply(input) {
	const text = input.toLowerCase();
	if (/(laravel|composer)/.test(text) && /(install|pasang|setup|deploy)/.test(text)) return {
		content: "Here is the plan I will execute. Nothing runs until you approve it.",
		plan: LARAVEL_PLAN
	};
	if (/(wordpress|wp)/.test(text) && /(install|pasang|setup|deploy|create)/.test(text)) return {
		content: "I can deploy WordPress for you. Review the plan below.",
		plan: WORDPRESS_PLAN
	};
	if (/(ssl|certificate|https|certbot)/.test(text)) return {
		content: "I will issue a Let's Encrypt certificate and install it. Here is the plan:",
		plan: SSL_PLAN
	};
	if (/(backup|snapshot|restore point)/.test(text)) return {
		content: "Here is how I would create a full backup of this server:",
		plan: BACKUP_PLAN
	};
	if (/(cpu|slow|high load|memory|ram|performance|lag)/.test(text)) return { content: DIAGNOSTIC_REPLIES[Math.floor(Math.random() * DIAGNOSTIC_REPLIES.length)] };
	if (/(help|what can|bisa apa|kemampuan)/.test(text)) return { content: "I am the MyPanel server agent. I can help you with:\n\n• Installing and configuring software (try \"Install Laravel dengan PHP 8.3\")\n• Deploying websites and WordPress\n• Issuing SSL certificates\n• Creating backups\n• Diagnosing performance problems\n\nEvery action is shown as a plan first — nothing runs without your approval." };
	return { content: "I understand your request. Based on the current server state (Ubuntu 24.04, Nginx 1.27, PHP 8.3, 4 websites online), I can help you implement that.\n\nCould you confirm the target domain or service name? If you prefer, ask me to prepare a step-by-step plan — for example: \"Install WordPress for blog.example.com\"." };
}
//#endregion
//#region app/composables/useAgent.ts
var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var counter = 0;
function uid(prefix) {
	counter += 1;
	return `${prefix}-${Date.now().toString(36)}-${counter}`;
}
/**
* AI agent conversation state machine.
* All execution is simulated with mock state — no real commands are run.
* Later, `send` / `approve` will talk to the Flask backend + LLM provider.
*/
function useAgent() {
	const messages = ref([]);
	const tasks = ref([{
		id: uid("task"),
		title: "Renew SSL for example.com",
		status: "completed",
		summary: "Certificate renewed via Let's Encrypt, valid for 90 days.",
		createdAt: Date.now() - 396e5
	}, {
		id: uid("task"),
		title: "Diagnose high memory usage",
		status: "completed",
		summary: "Found MySQL buffer pool oversized; reduced innodb_buffer_pool_size.",
		createdAt: Date.now() - 1728e5
	}]);
	const thinking = ref(false);
	const executing = ref(false);
	/** Planned outputs are streamed into steps during execution. */
	const plannedOutputs = /* @__PURE__ */ new Map();
	async function send(content) {
		const trimmed = content.trim();
		if (!trimmed || thinking.value || executing.value) return;
		messages.value.push({
			id: uid("msg"),
			role: "user",
			content: trimmed,
			createdAt: Date.now()
		});
		thinking.value = true;
		await sleep(900 + Math.random() * 700);
		thinking.value = false;
		const reply = buildAgentReply(trimmed);
		if (reply.plan) {
			const steps = reply.plan.steps.map((s) => {
				const stepId = uid("step");
				plannedOutputs.set(stepId, s.output);
				return {
					id: stepId,
					title: s.title,
					command: s.command,
					status: "pending",
					output: []
				};
			});
			messages.value.push({
				id: uid("msg"),
				role: "agent",
				content: reply.content,
				createdAt: Date.now(),
				plan: {
					title: reply.plan.title,
					status: "awaiting-approval",
					steps
				}
			});
		} else messages.value.push({
			id: uid("msg"),
			role: "agent",
			content: reply.content,
			createdAt: Date.now()
		});
	}
	async function approve(messageId) {
		const message = messages.value.find((m) => m.id === messageId);
		if (!message?.plan || message.plan.status !== "awaiting-approval" || executing.value) return;
		message.plan.status = "running";
		executing.value = true;
		const task = {
			id: uid("task"),
			title: message.plan.title,
			status: "running",
			summary: "Task in progress…",
			createdAt: Date.now()
		};
		tasks.value.unshift(task);
		for (const step of message.plan.steps) {
			step.status = "running";
			await sleep(500);
			const lines = plannedOutputs.get(step.id) ?? [];
			for (const line of lines) {
				step.output.push(line);
				await sleep(260);
			}
			step.status = "done";
			await sleep(320);
		}
		message.plan.status = "completed";
		task.status = "completed";
		task.summary = `Completed ${message.plan.steps.length} steps successfully.`;
		messages.value.push({
			id: uid("msg"),
			role: "agent",
			content: `✅ **${message.plan.title}** finished successfully.\n\nAll ${message.plan.steps.length} steps completed without errors. You can verify the result in the related panel section, or ask me to run a health check.`,
			createdAt: Date.now()
		});
		executing.value = false;
	}
	function cancel(messageId) {
		const message = messages.value.find((m) => m.id === messageId);
		if (!message?.plan || message.plan.status !== "awaiting-approval") return;
		message.plan.status = "cancelled";
		messages.value.push({
			id: uid("msg"),
			role: "agent",
			content: "Understood — the plan was cancelled and no changes were made to the server.",
			createdAt: Date.now()
		});
	}
	function clearConversation() {
		messages.value = [];
		thinking.value = false;
	}
	return {
		messages,
		tasks,
		thinking,
		executing,
		send,
		approve,
		cancel,
		clearConversation
	};
}
//#endregion
//#region app/pages/agent.vue?vue&type=script&setup=true&lang.ts
var agent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "agent",
	__ssrInlineRender: true,
	setup(__props) {
		const agent = useAgent();
		const input = ref("");
		const tasks = computed(() => agent.tasks);
		function approvePlan(id) {
			agent.approve(id);
		}
		function cancelPlan(id) {
			agent.cancel(id);
		}
		function reloadConversation() {}
		function clearChat() {
			agent.clearConversation();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid h-[calc(100vh-8rem)] gap-6 md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_420px]" }, _attrs))} data-v-610c3763><div class="flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm" data-v-610c3763>`);
			_push(ssrRenderComponent(CardHeader_default, { class: "flex-row items-center justify-between gap-3 border-b p-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex items-center gap-2" data-v-610c3763${_scopeId}><div class="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" data-v-610c3763${_scopeId}>`);
						_push(ssrRenderComponent(unref(Bot), { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(`</div><div data-v-610c3763${_scopeId}><h3 class="text-base font-semibold" data-v-610c3763${_scopeId}>AI Assistant</h3><p class="text-xs text-muted-foreground" data-v-610c3763${_scopeId}>Automated server management agent</p></div></div>`);
						_push(ssrRenderComponent(Button_default, {
							variant: "ghost",
							size: "sm",
							onClick: clearChat
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Trash2), { class: "h-4 w-4" }, null, _parent, _scopeId));
									_push(` Clear `);
								} else return [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Clear ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode("div", { class: "flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground" }, [createVNode(unref(Bot), { class: "h-4 w-4" })]), createVNode("div", null, [createVNode("h3", { class: "text-base font-semibold" }, "AI Assistant"), createVNode("p", { class: "text-xs text-muted-foreground" }, "Automated server management agent")])]), createVNode(Button_default, {
						variant: "ghost",
						size: "sm",
						onClick: clearChat
					}, {
						default: withCtx(() => [createVNode(unref(Trash2), { class: "h-4 w-4" }), createTextVNode(" Clear ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (!unref(agent).error && !unref(agent).loading) _push(ssrRenderComponent(CardContent_default, { class: "flex-1 overflow-y-auto p-4" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(agent).messages.length === 0) {
							_push(`<div class="flex min-h-48 flex-col items-center justify-center gap-3 text-center" data-v-610c3763${_scopeId}>`);
							_push(ssrRenderComponent(Skeleton_default, { class: "h-10 w-10 rounded-full" }, null, _parent, _scopeId));
							_push(`<div data-v-610c3763${_scopeId}><p class="font-medium" data-v-610c3763${_scopeId}>Welcome to your AI assistant</p><p class="text-sm text-muted-foreground" data-v-610c3763${_scopeId}>Ask me to install software, deploy sites or diagnose issues.</p></div></div>`);
						} else {
							_push(`<div class="space-y-4" data-v-610c3763${_scopeId}><!--[-->`);
							ssrRenderList(unref(agent).messages, (message) => {
								_push(`<div class="${ssrRenderClass(unref(cn)("rounded-lg px-4 py-3", message.role === "user" ? "bg-primary text-primary-foreground ml-auto max-w-[75%]" : "bg-muted mr-auto max-w-[85%]"))}" data-v-610c3763${_scopeId}><div class="whitespace-pre-wrap text-sm" data-v-610c3763${_scopeId}>${ssrInterpolate(message.content)}</div><div class="${ssrRenderClass(unref(cn)("mt-1 text-xs opacity-80", message.role === "user" ? "text-right" : "text-left"))}" data-v-610c3763${_scopeId}>${ssrInterpolate(unref(timeAgo)(new Date(message.createdAt).toISOString()))}</div>`);
								if (message.plan) {
									_push(`<div class="mt-3 overflow-hidden rounded-lg border bg-background" data-v-610c3763${_scopeId}><div class="flex items-center justify-between border-b px-4 py-3" data-v-610c3763${_scopeId}><div class="font-medium text-sm" data-v-610c3763${_scopeId}>${ssrInterpolate(message.plan.title)}</div><div class="flex items-center gap-2" data-v-610c3763${_scopeId}>`);
									_push(ssrRenderComponent(StatusBadge_default, { status: message.plan.status }, null, _parent, _scopeId));
									if (message.plan.status === "awaiting-approval") {
										_push(`<span class="flex gap-2" data-v-610c3763${_scopeId}>`);
										_push(ssrRenderComponent(Button_default, {
											variant: "destructive",
											size: "icon-sm",
											class: "h-7 w-7",
											onClick: ($event) => approvePlan(message.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(PlayCircle), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
												else return [createVNode(unref(PlayCircle), { class: "h-3.5 w-3.5" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(ssrRenderComponent(Button_default, {
											variant: "outline",
											size: "icon-sm",
											class: "h-7 w-7",
											onClick: ($event) => cancelPlan(message.id)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(ssrRenderComponent(unref(X), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
												else return [createVNode(unref(X), { class: "h-3.5 w-3.5" })];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</span>`);
									} else _push(`<!---->`);
									_push(`</div></div><ul class="px-3 py-2 text-xs" data-v-610c3763${_scopeId}><!--[-->`);
									ssrRenderList(message.plan.steps, (step) => {
										_push(`<li class="mb-1 flex items-start gap-2 rounded-md px-2 py-1 hover:bg-muted" data-v-610c3763${_scopeId}><span class="${ssrRenderClass([{
											"bg-muted-foreground": step.status === "pending",
											"bg-warning animate-pulse": step.status === "running",
											"bg-success": step.status === "done",
											"bg-destructive": step.status === "cancelled"
										}, "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full"])}" data-v-610c3763${_scopeId}></span><div class="flex-1" data-v-610c3763${_scopeId}><div class="font-medium text-[13px]" data-v-610c3763${_scopeId}>${ssrInterpolate(step.title)}</div>`);
										if (step.output?.length) _push(`<pre class="mt-1 whitespace-pre-wrap overflow-x-auto rounded bg-black/[0.06] px-2 py-1 text-[12px] leading-relaxed" data-v-610c3763${_scopeId}>${ssrInterpolate(step.output.join("\n"))}</pre>`);
										else _push(`<!---->`);
										_push(`</div></li>`);
									});
									_push(`<!--]--></ul></div>`);
								} else _push(`<!---->`);
								_push(`</div>`);
							});
							_push(`<!--]--></div>`);
						}
					} else return [unref(agent).messages.length === 0 ? (openBlock(), createBlock("div", {
						key: 0,
						class: "flex min-h-48 flex-col items-center justify-center gap-3 text-center"
					}, [createVNode(Skeleton_default, { class: "h-10 w-10 rounded-full" }), createVNode("div", null, [createVNode("p", { class: "font-medium" }, "Welcome to your AI assistant"), createVNode("p", { class: "text-sm text-muted-foreground" }, "Ask me to install software, deploy sites or diagnose issues.")])])) : (openBlock(), createBlock("div", {
						key: 1,
						class: "space-y-4"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(agent).messages, (message) => {
						return openBlock(), createBlock("div", {
							key: message.id,
							class: unref(cn)("rounded-lg px-4 py-3", message.role === "user" ? "bg-primary text-primary-foreground ml-auto max-w-[75%]" : "bg-muted mr-auto max-w-[85%]")
						}, [
							createVNode("div", { class: "whitespace-pre-wrap text-sm" }, toDisplayString(message.content), 1),
							createVNode("div", { class: unref(cn)("mt-1 text-xs opacity-80", message.role === "user" ? "text-right" : "text-left") }, toDisplayString(unref(timeAgo)(new Date(message.createdAt).toISOString())), 3),
							message.plan ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-3 overflow-hidden rounded-lg border bg-background"
							}, [createVNode("div", { class: "flex items-center justify-between border-b px-4 py-3" }, [createVNode("div", { class: "font-medium text-sm" }, toDisplayString(message.plan.title), 1), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(StatusBadge_default, { status: message.plan.status }, null, 8, ["status"]), message.plan.status === "awaiting-approval" ? (openBlock(), createBlock("span", {
								key: 0,
								class: "flex gap-2"
							}, [createVNode(Button_default, {
								variant: "destructive",
								size: "icon-sm",
								class: "h-7 w-7",
								onClick: ($event) => approvePlan(message.id)
							}, {
								default: withCtx(() => [createVNode(unref(PlayCircle), { class: "h-3.5 w-3.5" })]),
								_: 1
							}, 8, ["onClick"]), createVNode(Button_default, {
								variant: "outline",
								size: "icon-sm",
								class: "h-7 w-7",
								onClick: ($event) => cancelPlan(message.id)
							}, {
								default: withCtx(() => [createVNode(unref(X), { class: "h-3.5 w-3.5" })]),
								_: 1
							}, 8, ["onClick"])])) : createCommentVNode("", true)])]), createVNode("ul", { class: "px-3 py-2 text-xs" }, [(openBlock(true), createBlock(Fragment, null, renderList(message.plan.steps, (step) => {
								return openBlock(), createBlock("li", {
									key: step.id,
									class: "mb-1 flex items-start gap-2 rounded-md px-2 py-1 hover:bg-muted"
								}, [createVNode("span", { class: ["mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full", {
									"bg-muted-foreground": step.status === "pending",
									"bg-warning animate-pulse": step.status === "running",
									"bg-success": step.status === "done",
									"bg-destructive": step.status === "cancelled"
								}] }, null, 2), createVNode("div", { class: "flex-1" }, [createVNode("div", { class: "font-medium text-[13px]" }, toDisplayString(step.title), 1), step.output?.length ? (openBlock(), createBlock("pre", {
									key: 0,
									class: "mt-1 whitespace-pre-wrap overflow-x-auto rounded bg-black/[0.06] px-2 py-1 text-[12px] leading-relaxed"
								}, toDisplayString(step.output.join("\n")), 1)) : createCommentVNode("", true)])]);
							}), 128))])])) : createCommentVNode("", true)
						], 2);
					}), 128))]))];
				}),
				_: 1
			}, _parent));
			else if (unref(agent).error) _push(ssrRenderComponent(ErrorState_default, {
				message: unref(agent).error,
				onRetry: reloadConversation
			}, null, _parent));
			else _push(ssrRenderComponent(Skeleton_default, { class: "h-full w-full" }, null, _parent));
			_push(`<div class="border-t p-4" data-v-610c3763>`);
			if (!unref(agent).error && !unref(agent).loading) {
				_push(`<form class="flex items-end gap-2" data-v-610c3763>`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: input.value,
					"onUpdate:modelValue": ($event) => input.value = $event,
					placeholder: "Ask the AI agent to do something...",
					autocomplete: "off",
					class: "min-h-9",
					disabled: unref(agent).thinking || unref(agent).executing
				}, null, _parent));
				_push(ssrRenderComponent(Button_default, {
					type: "submit",
					disabled: !input.value.trim() || unref(agent).thinking || unref(agent).executing
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							if (unref(agent).thinking) _push(ssrRenderComponent(unref(Loader2), { class: "h-4 w-4 animate-spin" }, null, _parent, _scopeId));
							else _push(ssrRenderComponent(unref(ArrowUp), { class: "h-4 w-4" }, null, _parent, _scopeId));
							_push(` Send `);
						} else return [unref(agent).thinking ? (openBlock(), createBlock(unref(Loader2), {
							key: 0,
							class: "h-4 w-4 animate-spin"
						})) : (openBlock(), createBlock(unref(ArrowUp), {
							key: 1,
							class: "h-4 w-4"
						})), createTextVNode(" Send ")];
					}),
					_: 1
				}, _parent));
				_push(`</form>`);
			} else _push(`<div class="text-center text-xs text-destructive" data-v-610c3763>Connection error. Please refresh.</div>`);
			_push(`</div></div>`);
			_push(ssrRenderComponent(Card_default, { class: "shrink-0" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "pb-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center justify-between" data-v-610c3763${_scopeId}><div class="text-base font-semibold" data-v-610c3763${_scopeId}>Recent Tasks</div>`);
									_push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(tasks.value.length)}`);
											else return [createTextVNode(toDisplayString(tasks.value.length), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-base font-semibold" }, "Recent Tasks"), createVNode(Badge_default, { variant: "secondary" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(tasks.value.length), 1)]),
									_: 1
								})])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(tasks.value, (task) => {
										_push(`<div class="flex items-start gap-3 rounded-lg border p-3" data-v-610c3763${_scopeId}><div class="${ssrRenderClass([{
											"bg-success/10 text-success": task.status === "completed",
											"bg-warning/10 text-warning": task.status === "running",
											"bg-destructive/10 text-destructive": task.status === "failed"
										}, "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"])}" data-v-610c3763${_scopeId}>`);
										if (task.status === "completed") _push(ssrRenderComponent(unref(CheckCircle), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
										else if (task.status === "running") _push(ssrRenderComponent(unref(Loader2), { class: "h-3.5 w-3.5 animate-spin" }, null, _parent, _scopeId));
										else _push(ssrRenderComponent(unref(XCircle), { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
										_push(`</div><div class="min-w-0 flex-1" data-v-610c3763${_scopeId}><div class="text-sm font-medium truncate" data-v-610c3763${_scopeId}>${ssrInterpolate(task.title)}</div><div class="mt-0.5 text-xs text-muted-foreground line-clamp-2" data-v-610c3763${_scopeId}>${ssrInterpolate(task.summary)}</div><div class="mt-1 text-[11px] text-muted-foreground" data-v-610c3763${_scopeId}>${ssrInterpolate(unref(timeAgo)(task.createdAt))}</div></div></div>`);
									});
									_push(`<!--]-->`);
									if (tasks.value.length === 0) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground" data-v-610c3763${_scopeId}> No recent tasks </div>`);
									else _push(`<!---->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(tasks.value, (task) => {
									return openBlock(), createBlock("div", {
										key: task.id,
										class: "flex items-start gap-3 rounded-lg border p-3"
									}, [createVNode("div", { class: ["mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full", {
										"bg-success/10 text-success": task.status === "completed",
										"bg-warning/10 text-warning": task.status === "running",
										"bg-destructive/10 text-destructive": task.status === "failed"
									}] }, [task.status === "completed" ? (openBlock(), createBlock(unref(CheckCircle), {
										key: 0,
										class: "h-3.5 w-3.5"
									})) : task.status === "running" ? (openBlock(), createBlock(unref(Loader2), {
										key: 1,
										class: "h-3.5 w-3.5 animate-spin"
									})) : (openBlock(), createBlock(unref(XCircle), {
										key: 2,
										class: "h-3.5 w-3.5"
									}))], 2), createVNode("div", { class: "min-w-0 flex-1" }, [
										createVNode("div", { class: "text-sm font-medium truncate" }, toDisplayString(task.title), 1),
										createVNode("div", { class: "mt-0.5 text-xs text-muted-foreground line-clamp-2" }, toDisplayString(task.summary), 1),
										createVNode("div", { class: "mt-1 text-[11px] text-muted-foreground" }, toDisplayString(unref(timeAgo)(task.createdAt)), 1)
									])]);
								}), 128)), tasks.value.length === 0 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
								}, " No recent tasks ")) : createCommentVNode("", true)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "pb-3" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-between" }, [createVNode("div", { class: "text-base font-semibold" }, "Recent Tasks"), createVNode(Badge_default, { variant: "secondary" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(tasks.value.length), 1)]),
							_: 1
						})])]),
						_: 1
					}), createVNode(CardContent_default, { class: "space-y-3" }, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(tasks.value, (task) => {
							return openBlock(), createBlock("div", {
								key: task.id,
								class: "flex items-start gap-3 rounded-lg border p-3"
							}, [createVNode("div", { class: ["mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full", {
								"bg-success/10 text-success": task.status === "completed",
								"bg-warning/10 text-warning": task.status === "running",
								"bg-destructive/10 text-destructive": task.status === "failed"
							}] }, [task.status === "completed" ? (openBlock(), createBlock(unref(CheckCircle), {
								key: 0,
								class: "h-3.5 w-3.5"
							})) : task.status === "running" ? (openBlock(), createBlock(unref(Loader2), {
								key: 1,
								class: "h-3.5 w-3.5 animate-spin"
							})) : (openBlock(), createBlock(unref(XCircle), {
								key: 2,
								class: "h-3.5 w-3.5"
							}))], 2), createVNode("div", { class: "min-w-0 flex-1" }, [
								createVNode("div", { class: "text-sm font-medium truncate" }, toDisplayString(task.title), 1),
								createVNode("div", { class: "mt-0.5 text-xs text-muted-foreground line-clamp-2" }, toDisplayString(task.summary), 1),
								createVNode("div", { class: "mt-1 text-[11px] text-muted-foreground" }, toDisplayString(unref(timeAgo)(task.createdAt)), 1)
							])]);
						}), 128)), tasks.value.length === 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
						}, " No recent tasks ")) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/agent.vue
var _sfc_setup = agent_vue_vue_type_script_setup_true_lang_default.setup;
agent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/agent.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var agent_default = /*#__PURE__*/ _plugin_vue_export_helper_default(agent_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-610c3763"]]);

export { agent_default as default };
//# sourceMappingURL=agent-CNo_cC9n.mjs.map
