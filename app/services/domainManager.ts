import { clone, mockMutation, mockResult } from './api'
import { domains as initialDomains } from '~/mocks/core'
import type { Domain, CreateDomainInput } from '~/types'

const state = {
  domains: clone(initialDomains()),
}

/**
 * Domain manager service.
 * Flask mapping later: GET/POST /api/domains, DELETE /api/domains/:id
 */
export const domainManager = {
  list(): Promise<Domain[]> {
    return mockResult(() => clone(state.domains))
  },

  create(input: Omit<CreateDomainInput, 'type'> & { type?: 'domain' | 'subdomain' | 'alias' }): Promise<Domain> {
    return mockMutation(() => {
      const newDomain: Domain = {
        id: `dom_${Date.now()}`,
        type: (input.type || 'domain') as any,
        name: input.name,
        aliasOf: input.aliasOf,
        ssl: 'none',
        createdAt: new Date().toISOString(),
      }
      state.domains.unshift(newDomain)
      return clone(newDomain)
    }, 500)
  },

  delete(id: string): Promise<void> {
    return mockMutation(() => {
      const idx = state.domains.findIndex(d => d.id === id)
      if (idx !== -1) {
        state.domains.splice(idx, 1)
      }
      return null
    }, 400)
  },
}
