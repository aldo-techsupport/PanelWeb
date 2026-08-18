import { clone, mockMutation, mockResult } from './api'
import { hostingPlans as initialPlans, hostingUsers as initialUsers } from '~/mocks/modules'
import type { HostingPlan, HostingUser } from '~/types/modules'

/**
 * Users & Hosting Plans service.
 *
 * API CONTRACT (future backend):
 *   GET/POST        /api/plans
 *   PUT/DELETE      /api/plans/:id
 *   GET/POST        /api/users
 *   PUT/DELETE      /api/users/:id
 *   POST            /api/users/:id/suspend
 *   POST            /api/users/:id/activate
 */

const state = {
  plans: clone(initialPlans),
  users: clone(initialUsers),
}

export const plansService = {
  listPlans(): Promise<HostingPlan[]> {
    return mockResult(() => clone(state.plans))
  },

  createPlan(plan: Omit<HostingPlan, 'id'>): Promise<HostingPlan> {
    return mockMutation(() => {
      const created: HostingPlan = { ...plan, id: `plan-${Date.now()}` }
      state.plans.push(created)
      return clone(created)
    }, 700)
  },

  updatePlan(id: string, patch: Partial<HostingPlan>): Promise<HostingPlan> {
    return mockMutation(() => {
      const plan = state.plans.find(p => p.id === id)
      if (!plan) throw new Error('Plan not found')
      Object.assign(plan, patch)
      return clone(plan)
    }, 600)
  },

  deletePlan(id: string): Promise<void> {
    return mockMutation(() => {
      const inUse = state.users.some(u => u.planId === id)
      if (inUse) throw new Error('Plan is in use by one or more users')
      state.plans = state.plans.filter(p => p.id !== id)
    }, 500)
  },

  listUsers(): Promise<HostingUser[]> {
    return mockResult(() => clone(state.users))
  },

  createUser(user: Omit<HostingUser, 'id' | 'createdAt'>): Promise<HostingUser> {
    return mockMutation(() => {
      const created: HostingUser = { ...user, id: `usr-${Date.now()}`, createdAt: new Date().toISOString() }
      state.users.unshift(created)
      return clone(created)
    }, 800)
  },

  updateUser(id: string, patch: Partial<HostingUser>): Promise<HostingUser> {
    return mockMutation(() => {
      const user = state.users.find(u => u.id === id)
      if (!user) throw new Error('User not found')
      Object.assign(user, patch)
      return clone(user)
    }, 600)
  },

  deleteUser(id: string): Promise<void> {
    return mockMutation(() => {
      state.users = state.users.filter(u => u.id !== id)
    }, 600)
  },

  suspendUser(id: string): Promise<HostingUser> {
    return mockMutation(() => {
      const user = state.users.find(u => u.id === id)
      if (!user) throw new Error('User not found')
      user.status = 'suspended'
      return clone(user)
    }, 600)
  },

  activateUser(id: string): Promise<HostingUser> {
    return mockMutation(() => {
      const user = state.users.find(u => u.id === id)
      if (!user) throw new Error('User not found')
      user.status = 'active'
      return clone(user)
    }, 600)
  },
}
