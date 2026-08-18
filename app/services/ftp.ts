import { clone, mockMutation, mockResult } from './api'
import { ftpAccounts as initialAccounts } from '~/mocks/modules'
import type { FtpAccount, CreateFtpAccountInput } from '~/types/modules'

/**
 * FTP Accounts service.
 *
 * API CONTRACT (future backend):
 *   GET    /api/ftp                    -> list()
 *   POST   /api/ftp                    -> create()
 *   PUT    /api/ftp/:id                -> update()
 *   DELETE /api/ftp/:id                -> remove()
 *   POST   /api/ftp/:id/reset-password -> resetPassword()
 *   PUT    /api/ftp/:id/status         -> setStatus()
 */

const state = { accounts: clone(initialAccounts) }

export const ftpService = {
  list(): Promise<FtpAccount[]> {
    return mockResult(() => clone(state.accounts))
  },

  create(input: CreateFtpAccountInput): Promise<FtpAccount> {
    return mockMutation(() => {
      const account: FtpAccount = {
        id: `ftp-${Date.now()}`,
        username: input.username,
        rootPath: input.rootPath,
        quotaMB: input.quotaMB,
        usedMB: 0,
        status: 'active',
        websiteId: input.websiteId,
        createdAt: new Date().toISOString(),
      }
      state.accounts.unshift(account)
      return clone(account)
    }, 800)
  },

  update(id: string, patch: Partial<Pick<FtpAccount, 'rootPath' | 'quotaMB'>>): Promise<FtpAccount> {
    return mockMutation(() => {
      const account = state.accounts.find(a => a.id === id)
      if (!account) throw new Error('FTP account not found')
      Object.assign(account, patch)
      return clone(account)
    }, 500)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.accounts = state.accounts.filter(a => a.id !== id)
    }, 600)
  },

  resetPassword(id: string, newPassword: string): Promise<void> {
    return mockMutation(() => {
      const account = state.accounts.find(a => a.id === id)
      if (!account) throw new Error('FTP account not found')
      // Password is never stored client-side; backend handles hashing.
    }, 700)
  },

  setStatus(id: string, status: FtpAccount['status']): Promise<FtpAccount> {
    return mockMutation(() => {
      const account = state.accounts.find(a => a.id === id)
      if (!account) throw new Error('FTP account not found')
      account.status = status
      return clone(account)
    }, 500)
  },
}
