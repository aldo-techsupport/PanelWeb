import { clone, mockMutation, mockResult } from './api'
import { cronJobs as initialJobs } from '~/mocks/cron'
import type { CreateCronInput, CronJob } from '~/types'

const state = {
  jobs: clone(initialJobs),
}

/**
 * Cron jobs service.
 * Flask mapping later: GET/POST /api/cron, PATCH/DELETE /api/cron/:id,
 * POST /api/cron/:id/run
 */
export const cronService = {
  list(): Promise<CronJob[]> {
    return mockResult(() => clone(state.jobs))
  },

  create(input: CreateCronInput): Promise<CronJob> {
    return mockMutation(() => {
      const job: CronJob = {
        id: `cron-${Math.random().toString(36).slice(2, 8)}`,
        name: input.name,
        schedule: input.schedule,
        scheduleLabel: input.scheduleLabel,
        command: input.command,
        user: input.user,
        enabled: input.enabled,
        lastRun: null,
        nextRun: new Date(Date.now() + 60_000).toISOString(),
        lastStatus: null,
      }
      state.jobs.unshift(job)
      return clone(job)
    }, 700)
  },

  update(id: string, patch: Partial<CronJob>): Promise<CronJob> {
    return mockMutation(() => {
      const job = state.jobs.find(j => j.id === id)
      if (!job) throw new Error('Cron job not found')
      Object.assign(job, patch)
      return clone(job)
    }, 500)
  },

  setEnabled(id: string, enabled: boolean): Promise<CronJob> {
    return mockMutation(() => {
      const job = state.jobs.find(j => j.id === id)
      if (!job) throw new Error('Cron job not found')
      job.enabled = enabled
      if (!enabled) job.nextRun = '—'
      else job.nextRun = new Date(Date.now() + 60_000).toISOString()
      return clone(job)
    }, 350)
  },

  runNow(id: string): Promise<CronJob> {
    return mockMutation(() => {
      const job = state.jobs.find(j => j.id === id)
      if (!job) throw new Error('Cron job not found')
      job.lastRun = new Date().toISOString()
      job.lastStatus = 'success'
      return clone(job)
    }, 1400)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.jobs = state.jobs.filter(j => j.id !== id)
    }, 600)
  },
}
