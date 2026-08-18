import { ref, computed } from 'vue'
import { ftpService } from '~/services/ftp'
import { mailService } from '~/services/mail'
import { plansService } from '~/services/plans'
import { panelSettingsService } from '~/services/panelSettings'
import { expirationService, daysUntilExpiration } from '~/services/expiration'
import type {
  FtpAccount,
  CreateFtpAccountInput,
  MailDomain,
  MailAccount,
  MailAlias,
  MailQueueItem,
  MailSettings,
  HostingPlan,
  HostingUser,
  PanelSettings,
  UpdateInfo,
  WebsiteExpiration,
  SuspensionPageConfig,
} from '~/types/modules'

/* ------------------------------------ FTP ----------------------------------- */

export function useFtp() {
  const accounts = ref<FtpAccount[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      accounts.value = await ftpService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load FTP accounts'
    }
    finally {
      loading.value = false
    }
  }

  async function create(input: CreateFtpAccountInput): Promise<boolean> {
    try {
      await ftpService.create(input)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create FTP account'
      return false
    }
  }

  async function remove(id: string): Promise<boolean> {
    try {
      await ftpService.remove(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete FTP account'
      return false
    }
  }

  async function setStatus(id: string, status: FtpAccount['status']): Promise<boolean> {
    try {
      await ftpService.setStatus(id, status)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update FTP account'
      return false
    }
  }

  async function resetPassword(id: string, password: string): Promise<boolean> {
    try {
      await ftpService.resetPassword(id, password)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reset password'
      return false
    }
  }

  if (import.meta.client) load()

  return { accounts, loading, error, reload: load, create, remove, setStatus, resetPassword }
}

/* ------------------------------------ MAIL ---------------------------------- */

export function useMail() {
  const domains = ref<MailDomain[]>([])
  const accounts = ref<MailAccount[]>([])
  const aliases = ref<MailAlias[]>([])
  const queue = ref<MailQueueItem[]>([])
  const settings = ref<MailSettings | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function loadDomains() {
    loading.value = true
    error.value = null
    try {
      domains.value = await mailService.listDomains()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load mail domains'
    }
    finally {
      loading.value = false
    }
  }

  async function loadAccounts(domainId?: string) {
    try {
      accounts.value = await mailService.listAccounts(domainId)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load mail accounts'
    }
  }

  async function loadAliases(domainId?: string) {
    try {
      aliases.value = await mailService.listAliases(domainId)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load aliases'
    }
  }

  async function loadQueue() {
    try {
      queue.value = await mailService.listQueue()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load mail queue'
    }
  }

  async function loadSettings() {
    try {
      settings.value = await mailService.getSettings()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load mail settings'
    }
  }

  if (import.meta.client) {
    loadDomains()
    loadAccounts()
    loadQueue()
    loadSettings()
  }

  return {
    domains,
    accounts,
    aliases,
    queue,
    settings,
    loading,
    error,
    loadDomains,
    loadAccounts,
    loadAliases,
    loadQueue,
    loadSettings,
  }
}

/* ------------------------------- PLANS & USERS ------------------------------ */

export function usePlans() {
  const plans = ref<HostingPlan[]>([])
  const users = ref<HostingUser[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const [p, u] = await Promise.all([plansService.listPlans(), plansService.listUsers()])
      plans.value = p
      users.value = u
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load plans'
    }
    finally {
      loading.value = false
    }
  }

  if (import.meta.client) load()

  return { plans, users, loading, error, reload: load }
}

/* ------------------------------ PANEL SETTINGS ------------------------------ */

export function usePanelSettings() {
  const settings = ref<PanelSettings | null>(null)
  const updates = ref<UpdateInfo | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      settings.value = await panelSettingsService.getSettings()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load panel settings'
    }
    finally {
      loading.value = false
    }
  }

  async function loadUpdates() {
    try {
      updates.value = await panelSettingsService.getUpdateInfo()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load update info'
    }
  }

  async function update(patch: Partial<PanelSettings>): Promise<boolean> {
    try {
      settings.value = await panelSettingsService.updateSettings(patch)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update settings'
      return false
    }
  }

  async function changePort(port: number): Promise<boolean> {
    try {
      settings.value = await panelSettingsService.changePort(port)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to change port'
      return false
    }
  }

  async function regeneratePath(): Promise<boolean> {
    try {
      settings.value = await panelSettingsService.regenerateAccessPath()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to regenerate path'
      return false
    }
  }

  async function setAccessPath(path: string): Promise<{ valid: boolean; reason?: string }> {
    try {
      const result = await panelSettingsService.setAccessPath(path)
      if (result.valid && result.settings) settings.value = result.settings
      return { valid: result.valid, reason: result.reason }
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to set access path'
      return { valid: false }
    }
  }

  if (import.meta.client) {
    load()
    loadUpdates()
  }

  return {
    settings,
    updates,
    loading,
    error,
    reload: load,
    update,
    changePort,
    regeneratePath,
    setAccessPath,
  }
}

/* -------------------------------- EXPIRATION -------------------------------- */

export function useExpiration() {
  const expirations = ref<WebsiteExpiration[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  const summary = computed(() => ({
    total: expirations.value.length,
    active: expirations.value.filter(e => e.status === 'active').length,
    expiringSoon: expirations.value.filter(e => e.status === 'expiring-soon').length,
    gracePeriod: expirations.value.filter(e => e.status === 'grace-period').length,
    expired: expirations.value.filter(e => e.status === 'expired').length,
    suspended: expirations.value.filter(e => e.status === 'suspended').length,
  }))

  async function load() {
    loading.value = true
    error.value = null
    try {
      expirations.value = await expirationService.listAll()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load expirations'
    }
    finally {
      loading.value = false
    }
  }

  async function extend(websiteId: string, days: number): Promise<boolean> {
    try {
      await expirationService.extend(websiteId, days)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to extend'
      return false
    }
  }

  async function suspend(websiteId: string): Promise<boolean> {
    try {
      await expirationService.suspend(websiteId)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to suspend'
      return false
    }
  }

  async function reactivate(websiteId: string): Promise<boolean> {
    try {
      await expirationService.reactivate(websiteId)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reactivate'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    expirations,
    summary,
    loading,
    error,
    reload: load,
    extend,
    suspend,
    reactivate,
    daysUntil: daysUntilExpiration,
  }
}
