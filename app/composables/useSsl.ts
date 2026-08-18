import { ref, computed } from 'vue'
import { certificateService } from '~/services/certificates'
import type { SslCertificate, IssueCertificateInput } from '~/types'

export function useSSL() {
  const certificates = ref<SslCertificate[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  const stats = computed(() => ({
    total: certificates.value.length,
    active: certificates.value.filter(c => c.status === 'active').length,
    expiring: certificates.value.filter(c => c.status === 'expiring').length,
    expired: certificates.value.filter(c => c.status === 'expired').length,
    autoRenewalEnabled: certificates.value.filter(c => c.autoRenew).length,
  }))

  async function load() {
    loading.value = true
    error.value = null
    try {
      certificates.value = await certificateService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load certificates'
    }
    finally {
      loading.value = false
    }
  }

  async function issue(input: IssueCertificateInput) {
    try {
      await certificateService.issue(input)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to issue certificate'
      return false
    }
  }

  async function renew(id: string) {
    try {
      await certificateService.renew(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to renew certificate'
      return false
    }
  }

  async function revoke(id: string) {
    try {
      await certificateService.revoke(id)
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to revoke certificate'
      return false
    }
  }

  if (import.meta.client) load()

  return {
    certificates,
    stats,
    loading,
    error,
    reload: load,
    issue,
    renew,
    revoke,
  }
}
