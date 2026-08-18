import { clone, mockMutation, mockResult } from './api'
import { websites as initialWebsites } from '~/mocks/websites'
import type { CreateWebsiteInput, Website, SiteDatabaseConfig, SiteFTPConfig } from '~/types'

const state = {
  websites: clone(initialWebsites),
}

/**
 * Websites service.
 * Flask mapping later: GET/POST /api/websites, GET/PATCH/DELETE /api/websites/:id
 */
export const websitesService = {
  list(): Promise<Website[]> {
    return mockResult(() => clone(state.websites))
  },

  get(id: string): Promise<Website> {
    return mockResult(() => {
      const site = state.websites.find(w => w.id === id)
      if (!site) throw new Error('Website not found')
      return clone(site)
    })
  },

  create(input: CreateWebsiteInput): Promise<Website> {
    return mockMutation(() => {
      const databaseName = input.database.create 
        ? (input.database.name || input.domains[0].replace(/\./g, '_'))
        : null
      
      const site: Website = {
        id: `site-${Math.random().toString(36).slice(2, 8)}`,
        domain: input.domains[0],
        subdomains: [],
        aliases: [],
        rootPath: input.rootPath,
        status: 'running',
        webServer: input.webServer,
        phpVersion: input.phpVersion,
        ssl: input.ssl.enabled ? 'active' : 'none',
        sslDomains: input.ssl.enabled ? input.domains : [],
        sslExpireAt: input.ssl.enabled 
          ? new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString()
          : undefined,
        databaseId: input.database.create ? `db-${Date.now()}` : undefined,
        ftpAccount: input.ftp.create ? `ftp_${input.domains[0].replace(/\./g, '_')}` : null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastBackupAt: undefined,
        monthlyTraffic: 0,
        diskUsage: 42 * 1024 ** 2,
        category: input.category,
        ip: '103.28.54.17',
      }
      
      state.websites.unshift(site)
      return clone(site)
    }, 1400)
  },

  update(id: string, patch: Partial<Website>): Promise<Website> {
    return mockMutation(() => {
      const site = state.websites.find(w => w.id === id)
      if (!site) throw new Error('Website not found')
      Object.assign(site, patch)
      return clone(site)
    }, 600)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.websites = state.websites.filter(w => w.id !== id)
    }, 900)
  },

  setStatus(id: string, status: Website['status']): Promise<Website> {
    return mockMutation(() => {
      const site = state.websites.find(w => w.id === id)
      if (!site) throw new Error('Website not found')
      site.status = status
      return clone(site)
    }, 800)
  },

  restart(id: string): Promise<void> {
    return mockMutation(() => null, 1200)
  },
}
