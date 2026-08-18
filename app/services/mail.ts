import { clone, mockMutation, mockResult } from './api'
import {
  mailDomains as initialDomains,
  mailAccounts as initialAccounts,
  mailAliases as initialAliases,
  mailQueue as initialQueue,
  mailSettings as initialSettings,
} from '~/mocks/modules'
import type { MailDomain, MailAccount, MailAlias, MailQueueItem, MailSettings } from '~/types/modules'

/**
 * Mail Server service.
 *
 * API CONTRACT (future backend):
 *   GET/POST        /api/mail/domains
 *   GET/POST        /api/mail/accounts
 *   GET/POST        /api/mail/aliases
 *   GET             /api/mail/queue
 *   DELETE          /api/mail/queue/:id
 *   GET/PUT         /api/mail/settings
 *
 * The server agent will map these operations to Postfix/Dovecot/Rspamd.
 */

const state = {
  domains: clone(initialDomains),
  accounts: clone(initialAccounts),
  aliases: clone(initialAliases),
  queue: clone(initialQueue),
  settings: clone(initialSettings),
}

export const mailService = {
  /* Domains */
  listDomains(): Promise<MailDomain[]> {
    return mockResult(() => clone(state.domains))
  },

  createDomain(domain: string, quotaMB: number): Promise<MailDomain> {
    return mockMutation(() => {
      const mailDomain: MailDomain = {
        id: `mdom-${Date.now()}`,
        domain,
        accountCount: 0,
        aliasCount: 0,
        quotaMB,
        dkimEnabled: true,
        spfEnabled: true,
        dmarcEnabled: false,
        status: 'active',
        createdAt: new Date().toISOString(),
      }
      state.domains.unshift(mailDomain)
      return clone(mailDomain)
    }, 900)
  },

  deleteDomain(id: string): Promise<void> {
    return mockMutation(() => {
      state.domains = state.domains.filter(d => d.id !== id)
      state.accounts = state.accounts.filter(a => a.domainId !== id)
      state.aliases = state.aliases.filter(a => a.domainId !== id)
    }, 800)
  },

  /* Accounts */
  listAccounts(domainId?: string): Promise<MailAccount[]> {
    return mockResult(() => {
      const accounts = domainId ? state.accounts.filter(a => a.domainId === domainId) : state.accounts
      return clone(accounts)
    })
  },

  createAccount(domainId: string, address: string, password: string, quotaMB: number): Promise<MailAccount> {
    return mockMutation(() => {
      const account: MailAccount = {
        id: `macc-${Date.now()}`,
        domainId,
        address,
        quotaMB,
        usedMB: 0,
        status: 'active',
        createdAt: new Date().toISOString(),
      }
      state.accounts.unshift(account)
      const domain = state.domains.find(d => d.id === domainId)
      if (domain) domain.accountCount += 1
      return clone(account)
    }, 800)
  },

  deleteAccount(id: string): Promise<void> {
    return mockMutation(() => {
      const account = state.accounts.find(a => a.id === id)
      if (account) {
        const domain = state.domains.find(d => d.id === account.domainId)
        if (domain) domain.accountCount = Math.max(0, domain.accountCount - 1)
      }
      state.accounts = state.accounts.filter(a => a.id !== id)
    }, 600)
  },

  setAccountStatus(id: string, status: MailAccount['status']): Promise<MailAccount> {
    return mockMutation(() => {
      const account = state.accounts.find(a => a.id === id)
      if (!account) throw new Error('Mail account not found')
      account.status = status
      return clone(account)
    }, 500)
  },

  /* Aliases */
  listAliases(domainId?: string): Promise<MailAlias[]> {
    return mockResult(() => {
      const aliases = domainId ? state.aliases.filter(a => a.domainId === domainId) : state.aliases
      return clone(aliases)
    })
  },

  createAlias(domainId: string, source: string, destination: string): Promise<MailAlias> {
    return mockMutation(() => {
      const alias: MailAlias = { id: `mal-${Date.now()}`, domainId, source, destination, active: true }
      state.aliases.unshift(alias)
      const domain = state.domains.find(d => d.id === domainId)
      if (domain) domain.aliasCount += 1
      return clone(alias)
    }, 600)
  },

  deleteAlias(id: string): Promise<void> {
    return mockMutation(() => {
      state.aliases = state.aliases.filter(a => a.id !== id)
    }, 500)
  },

  /* Queue */
  listQueue(): Promise<MailQueueItem[]> {
    return mockResult(() => clone(state.queue))
  },

  deleteQueueItem(id: string): Promise<void> {
    return mockMutation(() => {
      state.queue = state.queue.filter(q => q.id !== id)
    }, 400)
  },

  flushQueue(): Promise<number> {
    return mockMutation(() => {
      const count = state.queue.length
      state.queue = []
      return count
    }, 900)
  },

  /* Settings */
  getSettings(): Promise<MailSettings> {
    return mockResult(() => clone(state.settings))
  },

  updateSettings(patch: Partial<MailSettings>): Promise<MailSettings> {
    return mockMutation(() => {
      Object.assign(state.settings, patch)
      return clone(state.settings)
    }, 700)
  },
}
