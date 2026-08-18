import { clone, mockMutation, mockResult } from './api'
import { sshConfig as initialSshConfig, fail2banStatus as initialFail2Ban } from '~/mocks/core'
import type { SshConfig, Fail2BanStatus } from '~/types'

const state = {
  ssh: clone(initialSshConfig()),
  fail2ban: clone(initialFail2Ban()),
}

/**
 * Security manager service.
 *
 * API CONTRACT (future backend):
 *   GET  /api/security/ssh              -> getSshConfig()
 *   PUT  /api/security/ssh              -> updateSshConfig()
 *   POST /api/security/ssh/restart      -> restartSsh()
 *   GET  /api/security/fail2ban         -> getFail2Ban()
 *   PUT  /api/security/fail2ban/jails/:id -> toggleJail()
 *   POST /api/security/fail2ban/ban     -> banIp()
 *   POST /api/security/fail2ban/unban   -> unbanIp()
 */
export const securityManager = {
  getSshConfig(): Promise<SshConfig> {
    return mockResult(() => clone(state.ssh))
  },

  updateSshConfig(patch: Partial<SshConfig>): Promise<SshConfig> {
    return mockMutation(() => {
      Object.assign(state.ssh, patch)
      return clone(state.ssh)
    }, 700)
  },

  restartSsh(): Promise<void> {
    return mockMutation(() => null, 1400)
  },

  getFail2Ban(): Promise<Fail2BanStatus> {
    return mockResult(() => clone(state.fail2ban))
  },

  toggleJail(jailId: string): Promise<void> {
    return mockMutation(() => {
      const jail = state.fail2ban.jails.find(j => j.id === jailId)
      if (jail) {
        jail.enabled = !jail.enabled
      }
      return null
    }, 300)
  },

  banIp(ip: string, jailId?: string): Promise<void> {
    return mockMutation(() => {
      const jail = jailId
        ? state.fail2ban.jails.find(j => j.id === jailId)
        : state.fail2ban.jails[0]
      if (jail) {
        jail.banned += 1
        state.fail2ban.bannedIPs += 1
      }
      return null
    }, 500)
  },

  unbanIp(ip: string, jailId?: string): Promise<void> {
    return mockMutation(() => {
      const jail = jailId
        ? state.fail2ban.jails.find(j => j.id === jailId)
        : state.fail2ban.jails[0]
      if (jail && jail.banned > 0) {
        jail.banned -= 1
        state.fail2ban.bannedIPs = Math.max(0, state.fail2ban.bannedIPs - 1)
      }
      return null
    }, 500)
  },
}
