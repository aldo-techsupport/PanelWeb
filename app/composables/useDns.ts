import { ref, computed } from 'vue'
import { dnsService } from '~/services/dns'
import type { DnsZone, DnsRecord, CreateDnsRecordInput } from '~/types/modules'

export function useDns() {
  const zones = ref<DnsZone[]>([])
  const records = ref<DnsRecord[]>([])
  const loading = ref(true)
  const recordsLoading = ref(false)
  const error = ref<string | null>(null)
  const activeZone = ref<DnsZone | null>(null)

  async function loadZones() {
    loading.value = true
    error.value = null
    try {
      zones.value = await dnsService.listZones()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load DNS zones'
    }
    finally {
      loading.value = false
    }
  }

  async function loadRecords(zoneId: string) {
    recordsLoading.value = true
    error.value = null
    try {
      activeZone.value = zones.value.find(z => z.id === zoneId) ?? await dnsService.getZone(zoneId)
      records.value = await dnsService.listRecords(zoneId)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load records'
    }
    finally {
      recordsLoading.value = false
    }
  }

  async function createRecord(input: CreateDnsRecordInput): Promise<boolean> {
    try {
      await dnsService.createRecord(input)
      await loadRecords(input.zoneId)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create record'
      return false
    }
  }

  async function updateRecord(id: string, patch: Partial<Pick<DnsRecord, 'name' | 'content' | 'ttl' | 'priority' | 'type'>>, zoneId: string): Promise<boolean> {
    try {
      await dnsService.updateRecord(id, patch)
      await loadRecords(zoneId)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update record'
      return false
    }
  }

  async function deleteRecord(id: string, zoneId: string): Promise<boolean> {
    try {
      await dnsService.deleteRecord(id)
      await loadRecords(zoneId)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete record'
      return false
    }
  }

  async function bulkDelete(ids: string[], zoneId: string): Promise<boolean> {
    try {
      await dnsService.bulkDelete(ids)
      await loadRecords(zoneId)
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Bulk delete failed'
      return false
    }
  }

  async function checkPropagation(zoneId: string): Promise<void> {
    await dnsService.checkPropagation(zoneId)
    await loadZones()
  }

  if (import.meta.client) loadZones()

  return {
    zones,
    records,
    activeZone,
    loading,
    recordsLoading,
    error,
    loadZones,
    loadRecords,
    createRecord,
    updateRecord,
    deleteRecord,
    bulkDelete,
    checkPropagation,
  }
}
