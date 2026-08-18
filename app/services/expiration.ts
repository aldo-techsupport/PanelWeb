import { clone, mockMutation, mockResult } from './api'
import { websiteExpirations as initialExpirations, defaultSuspensionPage } from '~/mocks/modules'
import type { WebsiteExpiration, SuspensionPageConfig, WebsiteLifecycleStatus } from '~/types/modules'

/**
 * Website Expiration & Suspension service.
 *
 * API CONTRACT (future backend):
 *   GET    /api/websites/:id/expiration     -> getExpiration()
 *   PUT    /api/websites/:id/expiration     -> setExpiration()
 *   POST   /api/websites/:id/extend         -> extend()
 *   POST   /api/websites/:id/suspend        -> suspend()
 *   POST   /api/websites/:id/reactivate     -> reactivate()
 *   GET    /api/expirations                 -> listAll()
 *   GET/PUT /api/suspension-page            -> suspension page config
 *   POST   /api/suspension-page/preview     -> render preview
 *
 * Automatic suspension is enforced by the server agent via a scheduled
 * timer (systemd timer / cron). The agent NEVER deletes website files
 * or databases on expiration — it only swaps the web server config to
 * serve the suspension page. Files and databases remain intact.
 */

const state = {
  expirations: clone(initialExpirations),
  suspensionPage: clone(defaultSuspensionPage),
}

function computeStatus(exp: WebsiteExpiration): WebsiteLifecycleStatus {
  if (exp.status === 'suspended') return 'suspended'
  if (!exp.expirationDate) return 'active'
  const daysLeft = Math.ceil((new Date(exp.expirationDate).getTime() - Date.now()) / 86_400_000)
  if (daysLeft < 0) {
    const graceEnd = new Date(exp.expirationDate).getTime() + exp.gracePeriodDays * 86_400_000
    return Date.now() <= graceEnd ? 'grace-period' : 'expired'
  }
  if (daysLeft <= 30) return 'expiring-soon'
  return 'active'
}

export function daysUntilExpiration(exp: WebsiteExpiration): number | null {
  if (!exp.expirationDate) return null
  return Math.ceil((new Date(exp.expirationDate).getTime() - Date.now()) / 86_400_000)
}

export const expirationService = {
  listAll(): Promise<WebsiteExpiration[]> {
    return mockResult(() => {
      for (const exp of state.expirations) {
        if (exp.status !== 'suspended') exp.status = computeStatus(exp)
      }
      return clone(state.expirations)
    })
  },

  getExpiration(websiteId: string): Promise<WebsiteExpiration | null> {
    return mockResult(() => {
      const exp = state.expirations.find(e => e.websiteId === websiteId)
      return exp ? clone(exp) : null
    })
  },

  /**
   * Set expiration config. durationDays = null means unlimited.
   */
  setExpiration(websiteId: string, config: {
    durationDays: number | null
    startDate?: string
    gracePeriodDays: number
    autoSuspend: boolean
    autoDelete: boolean
  }): Promise<WebsiteExpiration> {
    return mockMutation(() => {
      let exp = state.expirations.find(e => e.websiteId === websiteId)
      const startDate = config.startDate ?? new Date().toISOString()
      const expirationDate = config.durationDays === null
        ? null
        : new Date(new Date(startDate).getTime() + config.durationDays * 86_400_000).toISOString()

      if (!exp) {
        exp = {
          websiteId,
          startDate,
          expirationDate,
          durationDays: config.durationDays,
          gracePeriodDays: config.gracePeriodDays,
          autoSuspend: config.autoSuspend,
          autoDelete: config.autoDelete,
          status: 'active',
        }
        state.expirations.push(exp)
      }
      else {
        Object.assign(exp, {
          startDate,
          expirationDate,
          durationDays: config.durationDays,
          gracePeriodDays: config.gracePeriodDays,
          autoSuspend: config.autoSuspend,
          autoDelete: config.autoDelete,
        })
      }
      exp.status = computeStatus(exp)
      return clone(exp)
    }, 700)
  },

  /** Extend a website by N days from now (or from current expiration if future). */
  extend(websiteId: string, days: number): Promise<WebsiteExpiration> {
    return mockMutation(() => {
      const exp = state.expirations.find(e => e.websiteId === websiteId)
      if (!exp) throw new Error('Expiration record not found')
      const base = exp.expirationDate && new Date(exp.expirationDate).getTime() > Date.now()
        ? new Date(exp.expirationDate).getTime()
        : Date.now()
      exp.expirationDate = new Date(base + days * 86_400_000).toISOString()
      exp.durationDays = (exp.durationDays ?? 0) + days
      exp.status = computeStatus(exp)
      return clone(exp)
    }, 700)
  },

  /**
   * Manual suspension. The agent will:
   * 1. Mark website SUSPENDED
   * 2. Update web server config to serve the suspension page
   * 3. Keep files and databases intact
   * 4. Log the operation to Tasks/Activity
   */
  suspend(websiteId: string): Promise<WebsiteExpiration> {
    return mockMutation(() => {
      const exp = state.expirations.find(e => e.websiteId === websiteId)
      if (!exp) throw new Error('Expiration record not found')
      exp.status = 'suspended'
      return clone(exp)
    }, 1000)
  },

  /** Reactivate a suspended website — restores original web server config. */
  reactivate(websiteId: string): Promise<WebsiteExpiration> {
    return mockMutation(() => {
      const exp = state.expirations.find(e => e.websiteId === websiteId)
      if (!exp) throw new Error('Expiration record not found')
      // If expired, extend by grace period on reactivation so it doesn't immediately re-suspend
      if (exp.expirationDate && new Date(exp.expirationDate).getTime() < Date.now()) {
        exp.expirationDate = new Date(Date.now() + exp.gracePeriodDays * 86_400_000).toISOString()
      }
      exp.status = computeStatus(exp)
      return clone(exp)
    }, 1000)
  },

  /* Suspension page */
  getSuspensionPage(): Promise<SuspensionPageConfig> {
    return mockResult(() => clone(state.suspensionPage))
  },

  updateSuspensionPage(config: Partial<SuspensionPageConfig>): Promise<SuspensionPageConfig> {
    return mockMutation(() => {
      Object.assign(state.suspensionPage, config, { updatedAt: new Date().toISOString() })
      return clone(state.suspensionPage)
    }, 700)
  },

  resetSuspensionPage(): Promise<SuspensionPageConfig> {
    return mockMutation(() => {
      state.suspensionPage = { ...clone(defaultSuspensionPage), updatedAt: new Date().toISOString() }
      return clone(state.suspensionPage)
    }, 500)
  },

  /**
   * Render preview HTML for the suspension page.
   * In production this endpoint renders via the backend so the preview
   * matches exactly what the web server will serve.
   */
  renderPreview(config: SuspensionPageConfig): Promise<string> {
    return mockResult(() => buildSuspensionHtml(config), 300)
  },
}

/** Shared renderer used by preview UI (production: backend renders this). */
export function buildSuspensionHtml(config: SuspensionPageConfig): string {
  const customCss = config.customCss ? `<style>${config.customCss}</style>` : ''
  const logo = config.logoUrl ? `<img src="${config.logoUrl}" alt="logo" class="logo" />` : ''
  const contact = [
    config.contactEmail ? `<a href="mailto:${config.contactEmail}">${config.contactEmail}</a>` : '',
    config.contactPhone ? `<span>${config.contactPhone}</span>` : '',
  ].filter(Boolean).join(' &middot; ')

  if (config.customHtml) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(config.title)}</title>${config.faviconUrl ? `<link rel="icon" href="${config.faviconUrl}">` : ''}${customCss}</head><body>${config.customHtml}</body></html>`
  }

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(config.title)}</title>
${config.faviconUrl ? `<link rel="icon" href="${config.faviconUrl}">` : ''}
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
         background: ${config.backgroundColor}; color: #e2e8f0; min-height: 100vh;
         display: flex; align-items: center; justify-content: center; padding: 24px; }
  .card { max-width: 520px; text-align: center; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 48px 40px; }
  .logo { max-height: 48px; margin-bottom: 24px; }
  .icon { font-size: 48px; margin-bottom: 16px; }
  h1 { font-size: 24px; font-weight: 600; margin-bottom: 12px; color: #f8fafc; }
  p { font-size: 15px; line-height: 1.6; color: #94a3b8; margin-bottom: 24px; }
  .contact { font-size: 13px; color: #64748b; }
  .contact a { color: #60a5fa; text-decoration: none; }
</style>
${customCss}
</head>
<body>
  <div class="card">
    ${logo || '<div class="icon">&#128274;</div>'}
    <h1>${escapeHtml(config.title)}</h1>
    <p>${escapeHtml(config.message)}</p>
    ${contact ? `<div class="contact">${contact}</div>` : ''}
  </div>
</body>
</html>`
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
