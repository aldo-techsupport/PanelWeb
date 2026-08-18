import { clone, mockMutation, mockResult } from './api'
import { sslCertificates as initialCerts } from '~/mocks/ssl'
import type { SslCertificate, IssueCertificateInput, RenewCertificateInput, RevokeCertificateInput } from '~/types'

const state = {
  certificates: clone(initialCerts),
}

/**
 * SSL Certificate service.
 * Flask mapping later: GET /api/certificates, POST /api/certificates, DELETE /api/certificates/:id
 */
export const certificateService = {
  list(): Promise<SslCertificate[]> {
    return mockResult(() => clone(state.certificates))
  },

  get(id: string): Promise<SslCertificate> {
    return mockResult(() => {
      const cert = state.certificates.find(c => c.id === id)
      if (!cert) throw new Error('Certificate not found')
      return clone(cert)
    })
  },

  issue(input: IssueCertificateInput): Promise<SslCertificate> {
    return mockMutation(() => {
      const now = new Date()
      const expires = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000) // 90 days
      
      const cert: SslCertificate = {
        id: `cert-${Date.now()}`,
        commonName: input.domains[0],
        domains: input.domains,
        issuer: 'Let\'s Encrypt R11',
        serialNumber: generateSerial(),
        validFrom: now.toISOString(),
        validUntil: expires.toISOString(),
        signatureAlgorithm: 'SHA256withRSA',
        keyType: 'RSA',
        keySize: 2048,
        fingerprint: generateFingerprint(),
        status: 'active',
        provider: 'letsencrypt',
        email: input.email,
        challengeType: input.challengeType,
        autoRenew: input.autoRenew,
        renewalDaysBeforeExpiration: input.renewalDaysBeforeExpiration,
        nextRenewalAt: input.autoRenew 
          ? new Date(expires.getTime() - input.renewalDaysBeforeExpiration * 24 * 60 * 60 * 1000).toISOString()
          : undefined,
        httpsRedirect: input.httpToHttpsRedirect,
        createdAt: now.toISOString(),
        installedAt: now.toISOString(),
      }
      
      state.certificates.unshift(cert)
      return clone(cert)
    }, 2500)
  },

  renew(id: string): Promise<SslCertificate> {
    return mockMutation(() => {
      const cert = state.certificates.find(c => c.id === id)
      if (!cert) throw new Error('Certificate not found')
      
      const now = new Date()
      cert.validUntil = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString()
      cert.status = 'active'
      cert.installedAt = now.toISOString()
      
      if (cert.autoRenew) {
        cert.nextRenewalAt = new Date(now.getTime() + (90 - cert.renewalDaysBeforeExpiration) * 24 * 60 * 60 * 1000).toISOString()
      }
      
      return clone(cert)
    }, 1800)
  },

  revoke(id: string): Promise<void> {
    return mockMutation(() => {
      const idx = state.certificates.findIndex(c => c.id === id)
      if (idx === -1) throw new Error('Certificate not found')
      state.certificates.splice(idx, 1)
    }, 800)
  },
}

function generateSerial(): string {
  const hex = '0123456789abcdef'
  let serial = ''
  for (let i = 0; i < 16; i++) {
    if (i > 0) serial += ':'
    serial += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)]
  }
  return serial
}

function generateFingerprint(): string {
  const hex = '0123456789ABCDEF'
  let fp = ''
  for (let i = 0; i < 20; i++) {
    if (i > 0) fp += ':'
    fp += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)]
  }
  return fp
}
