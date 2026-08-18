<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAgent } from '@/composables/useAgent'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import { Bot, ArrowUp, Loader2, Plus, X, CheckCircle, XCircle, PlayCircle, Trash2 } from '@lucide/vue'
import { cn } from '@/lib/utils'
import { timeAgo } from '@/lib/format'
definePageMeta({ layout: 'default' })

const agent = useAgent()
const input = ref('')
const tasks = computed(() => agent.tasks)

async function onSubmit() {
  if (!input.value.trim()) return
  const message = input.value.trim()
  input.value = ''
  await agent.addMessage({ role: 'user', content: message, createdAt: Date.now(), id: Date.now().toString() })
}

function approvePlan(id: string) {
  agent.approve(id)
}

function cancelPlan(id: string) {
  agent.cancel(id)
}

function reloadConversation() {
  // Placeholder - no real backend yet
}

function clearChat() {
  agent.clearConversation()
}
</script>

<template>
  <div class="grid h-[calc(100vh-8rem)] gap-6 md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_420px]">
    <!-- Left chat area -->
    <div class="flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
      <CardHeader class="flex-row items-center justify-between gap-3 border-b p-4">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Bot class="h-4 w-4" />
          </div>
          <div>
            <h3 class="text-base font-semibold">AI Assistant</h3>
            <p class="text-xs text-muted-foreground">Automated server management agent</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" @click="clearChat">
          <Trash2 class="h-4 w-4" /> Clear
        </Button>
      </CardHeader>

      <!-- Messages list -->
      <CardContent v-if="!agent.error && !agent.loading" class="flex-1 overflow-y-auto p-4">
        <div v-if="agent.messages.length === 0" class="flex min-h-48 flex-col items-center justify-center gap-3 text-center">
          <Skeleton class="h-10 w-10 rounded-full" />
          <div>
            <p class="font-medium">Welcome to your AI assistant</p>
            <p class="text-sm text-muted-foreground">Ask me to install software, deploy sites or diagnose issues.</p>
          </div>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="message in agent.messages"
            :key="message.id"
            :class="cn(
              'rounded-lg px-4 py-3',
              message.role === 'user' ? 'bg-primary text-primary-foreground ml-auto max-w-[75%]' : 'bg-muted mr-auto max-w-[85%]',
            )"
          >
            <div class="whitespace-pre-wrap text-sm">{{ message.content }}</div>
            <div :class="cn('mt-1 text-xs opacity-80', message.role === 'user' ? 'text-right' : 'text-left')">
              {{ timeAgo(new Date(message.createdAt).toISOString()) }}
            </div>

            <!-- Plan card for agent with plan -->
            <div v-if="message.plan" class="mt-3 overflow-hidden rounded-lg border bg-background">
              <div class="flex items-center justify-between border-b px-4 py-3">
                <div class="font-medium text-sm">{{ message.plan.title }}</div>
                <div class="flex items-center gap-2">
                  <StatusBadge :status="message.plan.status" />
                  <span
                    v-if="message.plan.status === 'awaiting-approval'"
                    class="flex gap-2"
                  >
                    <Button variant="destructive" size="icon-sm" class="h-7 w-7" @click="approvePlan(message.id)">
                      <PlayCircle class="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="outline" size="icon-sm" class="h-7 w-7" @click="cancelPlan(message.id)">
                      <X class="h-3.5 w-3.5" />
                    </Button>
                  </span>
                </div>
              </div>
              <ul class="px-3 py-2 text-xs">
                <li
                  v-for="step in message.plan.steps"
                  :key="step.id"
                  class="mb-1 flex items-start gap-2 rounded-md px-2 py-1 hover:bg-muted"
                >
                  <span class="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full" :class="{
                    'bg-muted-foreground': step.status === 'pending',
                    'bg-warning animate-pulse': step.status === 'running',
                    'bg-success': step.status === 'done',
                    'bg-destructive': step.status === 'cancelled',
                  }" />
                  <div class="flex-1">
                    <div class="font-medium text-[13px]">{{ step.title }}</div>
                    <pre v-if="step.output?.length" class="mt-1 whitespace-pre-wrap overflow-x-auto rounded bg-black/[0.06] px-2 py-1 text-[12px] leading-relaxed">{{ step.output.join('\n') }}</pre>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
      <ErrorState v-else-if="agent.error" :message="agent.error" @retry="reloadConversation" />
      <Skeleton v-else class="h-full w-full" />

      <!-- Composer -->
      <div class="border-t p-4">
        <form
          v-if="!agent.error && !agent.loading"
          class="flex items-end gap-2"
          @submit.prevent="onSubmit"
        >
          <Input
            v-model="input"
            placeholder="Ask the AI agent to do something..."
            autocomplete="off"
            class="min-h-9"
            :disabled="agent.thinking || agent.executing"
          />
          <Button type="submit" :disabled="!input.trim() || agent.thinking || agent.executing">
            <Loader2 v-if="agent.thinking" class="h-4 w-4 animate-spin" />
            <ArrowUp v-else class="h-4 w-4" />
            Send
          </Button>
        </form>
        <div v-else class="text-center text-xs text-destructive">Connection error. Please refresh.</div>
      </div>
    </div>

    <!-- Right tasks panel -->
    <Card class="shrink-0">
      <CardHeader class="pb-3">
        <div class="flex items-center justify-between">
          <div class="text-base font-semibold">Recent Tasks</div>
          <Badge variant="secondary">{{ tasks.length }}</Badge>
        </div>
      </CardHeader>
      <CardContent class="space-y-3">
        <div v-for="task in tasks" :key="task.id" class="flex items-start gap-3 rounded-lg border p-3">
          <div class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full" :class="{
            'bg-success/10 text-success': task.status === 'completed',
            'bg-warning/10 text-warning': task.status === 'running',
            'bg-destructive/10 text-destructive': task.status === 'failed',
          }">
            <CheckCircle v-if="task.status === 'completed'" class="h-3.5 w-3.5" />
            <Loader2 v-else-if="task.status === 'running'" class="h-3.5 w-3.5 animate-spin" />
            <XCircle v-else class="h-3.5 w-3.5" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-medium truncate">{{ task.title }}</div>
            <div class="mt-0.5 text-xs text-muted-foreground line-clamp-2">{{ task.summary }}</div>
            <div class="mt-1 text-[11px] text-muted-foreground">{{ timeAgo(task.createdAt) }}</div>
          </div>
        </div>

        <div v-if="tasks.length === 0" class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
          No recent tasks
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<style scoped>
@keyframes spin-slow {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-180deg); }
}
.animate-spin-slow { animation: spin-slow 3s linear infinite; }
</style>
