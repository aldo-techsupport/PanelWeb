import { ref } from 'vue'
import { cronService } from '~/services/cron'
import type { CreateCronInput, CronJob } from '~/types'

export function useCron() {
  const jobs = ref<CronJob[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busyId = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      jobs.value = await cronService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load cron jobs'
    }
    finally {
      loading.value = false
    }
  }

  async function create(input: CreateCronInput): Promise<boolean> {
    try {
      await cronService.create(input)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create cron job'
      return false
    }
  }

  async function setEnabled(id: string, enabled: boolean): Promise<boolean> {
    try {
      await cronService.setEnabled(id, enabled)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update cron job'
      return false
    }
  }

  async function runNow(id: string): Promise<boolean> {
    busyId.value = id
    try {
      await cronService.runNow(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Run failed'
      return false
    }
    finally {
      busyId.value = null
    }
  }

  async function remove(id: string): Promise<boolean> {
    try {
      await cronService.remove(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete cron job'
      return false
    }
  }

  if (import.meta.client) load()

  return { jobs, loading, error, reload: load, busyId, create, setEnabled, runNow, remove }
}
