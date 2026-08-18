import { ref, computed } from 'vue'
import { taskManager } from '~/services/taskManager'
import type { Task, TaskStatus } from '~/types'

export function useTasks() {
  const tasks = ref<Task[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  const runningTasks = computed(() => tasks.value.filter(t => t.status === 'running'))
  const queuedTasks = computed(() => tasks.value.filter(t => t.status === 'queued'))
  const completedTasks = computed(() => tasks.value.filter(t => t.status === 'completed'))
  const failedTasks = computed(() => tasks.value.filter(t => t.status === 'failed'))

  async function load() {
    loading.value = true
    error.value = null
    try {
      tasks.value = await taskManager.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load tasks'
    }
    finally {
      loading.value = false
    }
  }

  async function cancel(id: string) {
    try {
      await taskManager.cancel(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to cancel task'
      return false
    }
  }

  async function retry(id: string) {
    try {
      await taskManager.retry(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to retry task'
      return false
    }
  }

  if (import.meta.client) load()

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
    retry,
  }
}
