import { ref } from 'vue'
import { firewallService } from '~/services/firewall'
import type {
  FirewallStatus,
  FirewallRule,
  ListeningPort,
  ManagementPorts,
  AddPortRuleInput,
  AddIpRuleInput,
} from '~/types/firewall'

export function useFirewall() {
  const status = ref<FirewallStatus | null>(null)
  const rules = ref<FirewallRule[]>([])
  const listeningPorts = ref<ListeningPort[]>([])
  const managementPorts = ref<ManagementPorts | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const [s, r, p, m] = await Promise.all([
        firewallService.getStatus(),
        firewallService.listRules(),
        firewallService.listListeningPorts(),
        firewallService.getManagementPorts(),
      ])
      status.value = s
      rules.value = r
      listeningPorts.value = p
      managementPorts.value = m
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load firewall data'
    }
    finally {
      loading.value = false
    }
  }

  async function setEnabled(enabled: boolean): Promise<boolean> {
    try {
      status.value = await firewallService.setEnabled(enabled)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update firewall'
      return false
    }
  }

  async function addPortRule(input: AddPortRuleInput): Promise<string | null> {
    try {
      const result = await firewallService.addPortRule(input)
      if (result.success) {
        await load()
        return result.message
      }
      return null
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to add rule'
      return null
    }
  }

  async function addIpRule(input: AddIpRuleInput): Promise<string | null> {
    try {
      const result = await firewallService.addIpRule(input)
      if (result.success) {
        await load()
        return result.message
      }
      return null
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to add rule'
      return null
    }
  }

  /**
   * Remove a rule with management-port protection.
   * Returns { removed } or { warning } if confirmation is required.
   */
  async function removeRule(id: string, confirmed = false): Promise<{ removed: boolean; warning?: string }> {
    try {
      const result = await firewallService.removeRule(id, confirmed)
      if (result.requiresConfirmation) {
        return { removed: false, warning: result.warning }
      }
      if (result.success) {
        await load()
        return { removed: true }
      }
      return { removed: false, warning: result.message }
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to remove rule'
      return { removed: false }
    }
  }

  async function toggleRule(id: string): Promise<boolean> {
    try {
      const result = await firewallService.toggleRule(id)
      if (result.success) {
        await load()
        return true
      }
      return false
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to toggle rule'
      return false
    }
  }

  async function reload(): Promise<string | null> {
    try {
      const result = await firewallService.reload()
      if (result.success) {
        await load()
        return result.message
      }
      return null
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reload firewall'
      return null
    }
  }

  if (import.meta.client) load()

  return {
    status,
    rules,
    listeningPorts,
    managementPorts,
    loading,
    error,
    reload,
    setEnabled,
    addPortRule,
    addIpRule,
    removeRule,
    toggleRule,
    refresh: load,
  }
}
