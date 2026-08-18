import { clone, mockMutation, mockResult } from './api'
import {
  dnsZones as initialZones,
  dnsRecords as initialRecords,
} from '~/mocks/modules'
import type { DnsZone, DnsRecord, CreateDnsRecordInput, DnsRecordType } from '~/types/modules'

/**
 * DNS Manager service.
 *
 * API CONTRACT (future backend):
 *   GET    /api/dns/zones                 -> listZones()
 *   GET    /api/dns/zones/:id             -> getZone()
 *   GET    /api/dns/zones/:id/records     -> listRecords()
 *   POST   /api/dns/zones/:id/records     -> createRecord()
 *   PUT    /api/dns/records/:id           -> updateRecord()
 *   DELETE /api/dns/records/:id           -> deleteRecord()
 *   POST   /api/dns/records/bulk-delete   -> bulkDelete()
 *   GET    /api/dns/zones/:id/propagation -> propagationStatus()
 *
 * Provider-agnostic: the backend/server agent maps these operations to
 * PowerDNS, Cloudflare, BIND or any external DNS provider.
 */

const state = {
  zones: clone(initialZones),
  records: clone(initialRecords),
}

export const dnsService = {
  listZones(): Promise<DnsZone[]> {
    return mockResult(() => clone(state.zones))
  },

  getZone(id: string): Promise<DnsZone | null> {
    return mockResult(() => {
      const zone = state.zones.find(z => z.id === id || z.domain === id)
      return zone ? clone(zone) : null
    })
  },

  listRecords(zoneId: string): Promise<DnsRecord[]> {
    return mockResult(() => clone(state.records.filter(r => r.zoneId === zoneId)))
  },

  createRecord(input: CreateDnsRecordInput): Promise<DnsRecord> {
    return mockMutation(() => {
      const record: DnsRecord = {
        id: `rec-${Date.now()}`,
        zoneId: input.zoneId,
        type: input.type,
        name: input.name || '@',
        content: input.content,
        ttl: input.ttl,
        priority: input.priority ?? (input.type === 'MX' ? 10 : null),
        updatedAt: new Date().toISOString(),
      }
      state.records.push(record)
      const zone = state.zones.find(z => z.id === input.zoneId)
      if (zone) {
        zone.recordCount += 1
        zone.serial += 1
        zone.updatedAt = record.updatedAt
        zone.propagationStatus = 'propagating'
      }
      return clone(record)
    }, 700)
  },

  updateRecord(id: string, patch: Partial<Pick<DnsRecord, 'name' | 'content' | 'ttl' | 'priority' | 'type'>>): Promise<DnsRecord> {
    return mockMutation(() => {
      const record = state.records.find(r => r.id === id)
      if (!record) throw new Error('DNS record not found')
      Object.assign(record, patch, { updatedAt: new Date().toISOString() })
      const zone = state.zones.find(z => z.id === record.zoneId)
      if (zone) {
        zone.serial += 1
        zone.updatedAt = record.updatedAt
        zone.propagationStatus = 'propagating'
      }
      return clone(record)
    }, 600)
  },

  deleteRecord(id: string): Promise<void> {
    return mockMutation(() => {
      const record = state.records.find(r => r.id === id)
      if (record) {
        const zone = state.zones.find(z => z.id === record.zoneId)
        if (zone) zone.recordCount = Math.max(0, zone.recordCount - 1)
      }
      state.records = state.records.filter(r => r.id !== id)
    }, 500)
  },

  bulkDelete(ids: string[]): Promise<number> {
    return mockMutation(() => {
      const before = state.records.length
      state.records = state.records.filter(r => !ids.includes(r.id))
      return before - state.records.length
    }, 700)
  },

  /** Simulated propagation check — real implementation queries nameservers via agent. */
  checkPropagation(zoneId: string): Promise<{ status: DnsZone['propagationStatus']; checkedAt: string }> {
    return mockMutation(() => {
      const zone = state.zones.find(z => z.id === zoneId)
      if (zone) zone.propagationStatus = 'propagated'
      return { status: 'propagated' as const, checkedAt: new Date().toISOString() }
    }, 1400)
  },

  exportZone(zoneId: string): Promise<string> {
    return mockResult(() => {
      const zone = state.zones.find(z => z.id === zoneId)
      const records = state.records.filter(r => r.zoneId === zoneId)
      if (!zone) throw new Error('Zone not found')
      const lines = [
        `; Zone file for ${zone.domain}`,
        `; Serial: ${zone.serial}`,
        `$TTL 3600`,
        ...records.map(r => `${r.name === '@' ? zone.domain + '.' : r.name + '.' + zone.domain + '.'} ${r.ttl} IN ${r.type} ${r.priority !== null ? r.priority + ' ' : ''}${r.content}`),
      ]
      return lines.join('\n')
    })
  },
}

export type { DnsRecordType }
