import { clone, mockMutation, mockResult } from './api'
import {
  firewallStatus as initialStatus,
  firewallRules as initialRules,
  listeningPorts as initialPorts,
  managementPorts,
} from '~/mocks/firewall'
import type {
  FirewallStatus,
  FirewallRule,
  ListeningPort,
  ManagementPorts,
  AddPortRuleInput,
  AddIpRuleInput,
  FirewallOperationResult,
} from '~/types/firewall'

/**
 * Firewall service.
 *
 * API CONTRACT (future backend):
 *   GET    /api/firewall                 -> getStatus()
 *   GET    /api/firewall/rules           -> listRules()
 *   POST   /api/firewall/rules           -> addPortRule() / addIpRule()
 *   DELETE /api/firewall/rules/:id       -> removeRule()
 *   POST   /api/firewall/reload          -> reload()
 *   PUT    /api/firewall/toggle          -> setEnabled()
 *   GET    /api/firewall/ports           -> listListeningPorts()
 *   GET    /api/firewall/management-ports -> getManagementPorts()
 *
 * SECURITY: The backend/server agent must validate SSH + panel ports
 * before applying changes. The frontend sends intent; the agent enforces safety.
 */

const state = {
  status: clone(initialStatus),
  rules: clone(initialRules),
  ports: clone(initialPorts),
}

function isManagementPort(port: number): boolean {
  return [managementPorts.sshPort, managementPorts.panelPort, managementPorts.httpPort, managementPorts.httpsPort].includes(port)
}

export const firewallService = {
  getStatus(): Promise<FirewallStatus> {
    return mockResult(() => clone(state.status))
  },

  getManagementPorts(): Promise<ManagementPorts> {
    return mockResult(() => clone(managementPorts))
  },

  listRules(): Promise<FirewallRule[]> {
    return mockResult(() => clone(state.rules))
  },

  listListeningPorts(): Promise<ListeningPort[]> {
    return mockResult(() => clone(state.ports))
  },

  setEnabled(enabled: boolean): Promise<FirewallStatus> {
    return mockMutation(() => {
      state.status.enabled = enabled
      return clone(state.status)
    }, 700)
  },

  addPortRule(input: AddPortRuleInput): Promise<FirewallOperationResult> {
    return mockMutation(() => {
      const rule: FirewallRule = {
        id: `fw-${Date.now()}`,
        type: 'port',
        source: input.source || 'any',
        destination: 'any',
        port: input.port,
        portEnd: input.portEnd ?? null,
        protocol: input.protocol,
        action: input.action,
        active: true,
        protected: isManagementPort(input.port),
        comment: input.comment,
        createdAt: new Date().toISOString(),
      }
      state.rules.unshift(rule)
      state.status.ruleCount = state.rules.length
      return {
        success: true,
        message: `Port ${input.port}/${input.protocol} ${input.action} rule added`,
      }
    }, 900)
  },

  addIpRule(input: AddIpRuleInput): Promise<FirewallOperationResult> {
    return mockMutation(() => {
      const isCidr = input.address.includes('/')
      const rule: FirewallRule = {
        id: `fw-${Date.now()}`,
        type: isCidr ? 'cidr' : 'ip',
        source: input.address,
        destination: 'any',
        port: null,
        portEnd: null,
        protocol: null,
        action: input.action,
        active: true,
        comment: input.comment,
        createdAt: new Date().toISOString(),
      }
      state.rules.unshift(rule)
      state.status.ruleCount = state.rules.length
      return {
        success: true,
        message: `IP ${input.address} ${input.action} rule added`,
      }
    }, 900)
  },

  /**
   * Remove a rule. If the rule protects management access (SSH/panel/web),
   * the first call returns requiresConfirmation=true without removing it.
   * Only an explicit confirmed second call removes it.
   */
  removeRule(id: string, confirmed = false): Promise<FirewallOperationResult> {
    return mockMutation(() => {
      const rule = state.rules.find(r => r.id === id)
      if (!rule) return { success: false, message: 'Rule not found' }

      if (rule.protected && !confirmed) {
        return {
          success: false,
          requiresConfirmation: true,
          warning: `This rule protects management access (${rule.comment || `port ${rule.port}`}). Removing it may lock you out of the server.`,
          message: 'Confirmation required',
        }
      }

      state.rules = state.rules.filter(r => r.id !== id)
      state.status.ruleCount = state.rules.length
      return { success: true, message: 'Rule removed' }
    }, 700)
  },

  toggleRule(id: string): Promise<FirewallOperationResult> {
    return mockMutation(() => {
      const rule = state.rules.find(r => r.id === id)
      if (!rule) return { success: false, message: 'Rule not found' }
      rule.active = !rule.active
      return { success: true, message: rule.active ? 'Rule enabled' : 'Rule disabled' }
    }, 500)
  },

  reload(): Promise<FirewallOperationResult> {
    return mockMutation(() => {
      state.status.lastReloadAt = new Date().toISOString()
      return { success: true, message: `Firewall reloaded (${state.status.backend})` }
    }, 1200)
  },
}
