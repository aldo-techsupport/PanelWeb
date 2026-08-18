import { ref } from 'vue'
import { buildAgentReply } from '~/services/agent'
import type { AgentMessage, AgentStep, AgentTask } from '~/types'

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

let counter = 0
function uid(prefix: string): string {
  counter += 1
  return `${prefix}-${Date.now().toString(36)}-${counter}`
}

/**
 * AI agent conversation state machine.
 * All execution is simulated with mock state — no real commands are run.
 * Later, `send` / `approve` will talk to the Flask backend + LLM provider.
 */
export function useAgent() {
  const messages = ref<AgentMessage[]>([])
  const tasks = ref<AgentTask[]>([
    {
      id: uid('task'),
      title: 'Renew SSL for example.com',
      status: 'completed',
      summary: 'Certificate renewed via Let\'s Encrypt, valid for 90 days.',
      createdAt: Date.now() - 11 * 3_600_000,
    },
    {
      id: uid('task'),
      title: 'Diagnose high memory usage',
      status: 'completed',
      summary: 'Found MySQL buffer pool oversized; reduced innodb_buffer_pool_size.',
      createdAt: Date.now() - 2 * 86_400_000,
    },
  ])
  const thinking = ref(false)
  const executing = ref(false)

  /** Planned outputs are streamed into steps during execution. */
  const plannedOutputs = new Map<string, string[]>()

  async function send(content: string) {
    const trimmed = content.trim()
    if (!trimmed || thinking.value || executing.value) return

    messages.value.push({
      id: uid('msg'),
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    })

    thinking.value = true
    await sleep(900 + Math.random() * 700)
    thinking.value = false

    const reply = buildAgentReply(trimmed)

    if (reply.plan) {
      const steps: AgentStep[] = reply.plan.steps.map((s) => {
        const stepId = uid('step')
        plannedOutputs.set(stepId, s.output)
        return {
          id: stepId,
          title: s.title,
          command: s.command,
          status: 'pending',
          output: [],
        }
      })
      messages.value.push({
        id: uid('msg'),
        role: 'agent',
        content: reply.content,
        createdAt: Date.now(),
        plan: {
          title: reply.plan.title,
          status: 'awaiting-approval',
          steps,
        },
      })
    }
    else {
      messages.value.push({
        id: uid('msg'),
        role: 'agent',
        content: reply.content,
        createdAt: Date.now(),
      })
    }
  }

  async function approve(messageId: string) {
    const message = messages.value.find(m => m.id === messageId)
    if (!message?.plan || message.plan.status !== 'awaiting-approval' || executing.value) return

    message.plan.status = 'running'
    executing.value = true

    const task: AgentTask = {
      id: uid('task'),
      title: message.plan.title,
      status: 'running',
      summary: 'Task in progress…',
      createdAt: Date.now(),
    }
    tasks.value.unshift(task)

    let failed = false
    for (const step of message.plan.steps) {
      step.status = 'running'
      await sleep(500)
      const lines = plannedOutputs.get(step.id) ?? []
      for (const line of lines) {
        step.output.push(line)
        await sleep(260)
      }
      step.status = 'done'
      await sleep(320)
    }

    if (failed) {
      message.plan.status = 'cancelled'
      task.status = 'failed'
      task.summary = 'Task aborted.'
    }
    else {
      message.plan.status = 'completed'
      task.status = 'completed'
      task.summary = `Completed ${message.plan.steps.length} steps successfully.`
      messages.value.push({
        id: uid('msg'),
        role: 'agent',
        content: `✅ **${message.plan.title}** finished successfully.\n\nAll ${message.plan.steps.length} steps completed without errors. You can verify the result in the related panel section, or ask me to run a health check.`,
        createdAt: Date.now(),
      })
    }

    executing.value = false
  }

  function cancel(messageId: string) {
    const message = messages.value.find(m => m.id === messageId)
    if (!message?.plan || message.plan.status !== 'awaiting-approval') return
    message.plan.status = 'cancelled'
    messages.value.push({
      id: uid('msg'),
      role: 'agent',
      content: 'Understood — the plan was cancelled and no changes were made to the server.',
      createdAt: Date.now(),
    })
  }

  function clearConversation() {
    messages.value = []
    thinking.value = false
  }

  return { messages, tasks, thinking, executing, send, approve, cancel, clearConversation }
}
