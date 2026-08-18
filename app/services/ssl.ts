import { clone, mockMutation, mockResult } from './api'
import { certificates as initialCertificates } from '~/mocks/ssl'
import type { CreateCertificateInput, SslCertificate } from '~/types'

const state = {
  certificates: clone(initialCertificates),
}

function daysFromNow(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString()
}

/**
 * SSL certificates service.
 * Flask mapping later: GET/POST /api/ssl, POST /api/ssl/:id/renew,
 * PATCH /api/ssl/:id/auto-renew, DELETE /api/ssl/:id
 */
export const sslService = {
  list(): Promise<SslCertificate[]> {
    return mockResult(() => clone(state.certificates))
  },

  create(input: CreateCertificateInput): Promise<SslCertificate> {
    return mockMutation(() => {
      const cert: SslCertificate = {
        id: `ssl-${Math.random().toString(36).slice(2, 8)}`,
        domain: input.domain,
        certificate: input.provider === 'lets-encrypt' ? 'Let\'s Encrypt R11' : input.provider === 'zerossl' ? 'ZeroSSL RSA Domain Secure' : 'Custom certificate',
        issuer: input.provider === 'lets-encrypt' ? 'Let\'s Encrypt' : input.provider === 'zerossl' ? 'ZeroSSL' : 'Custom CA',
        expiresAt: daysFromNow(90),
        status: 'active',
        autoRenew: input.autoRenew,
      }
      const existing = state.certificates.findIndex(c => c.domain === input.domain)
      if (existing >= 0) state.certificates.splice(existing, 1)
      state.certificates.unshift(cert)
      return clone(cert)
    }, 1800)
  },

  renew(id: string): Promise<SslCertificate> {
    return mockMutation(() => {
      const cert = state.certificates.find(c => c.id === id)
      if (!cert) throw new Error('Certificate not found')
      cert.expiresAt = daysFromNow(90)
      cert.status = 'active'
      return clone(cert)
    }, 1500)
  },

  setAutoRenew(id: string, enabled: boolean): Promise<SslCertificate> {
    return mockMutation(() => {
      const cert = state.certificates.find(c => c.id === id)
      if (!cert) throw new Error('Certificate not found')
      cert.autoRenew = enabled
      return clone(cert)
    }, 300)
  },

  remove(id: string): Promise<void> {
    return mockMutation(() => {
      state.certificates = state.certificates.filter(c => c.id !== id)
    }, 700)
  },
}
