/* --------------------------------- Firewall -------------------------------- */

/**
 * Firewall backend types.
 * The server agent detects which backend is available on the host.
 * Frontend never executes privileged commands directly.
 */
export type FirewallBackend = 'ufw' | 'firewalld' | 'nftables' | 'iptables'

export type FirewallDefaultPolicy = 'allow' | 'deny'

export interface FirewallStatus {
  enabled: boolean
  backend: FirewallBackend
  defaultInboundPolicy: FirewallDefaultPolicy
  defaultOutboundPolicy: FirewallDefaultPolicy
  ruleCount: number
  lastReloadAt?: string
}

export type FirewallProtocol = 'tcp' | 'udp'
export type FirewallAction = 'allow' | 'block'
export type FirewallRuleType = 'port' | 'ip' | 'cidr'

export interface FirewallRule {
  id: string
  type: FirewallRuleType
  /** Source IP/CIDR or 'any' */
  source: string
  /** Destination IP/CIDR or 'any' */
  destination: string
  /** Port number or port range; null for IP rules */
  port: number | null
  portEnd: number | null
  protocol: FirewallProtocol | null
  action: FirewallAction
  /** Whether the rule is currently active in the firewall */
  active: boolean
  /** Marks rules that protect management access (SSH/panel/web) */
  protected?: boolean
  comment?: string
  createdAt: string
}

export interface ListeningPort {
  port: number
  protocol: FirewallProtocol
  process: string
  pid: number
  address: string
}

/**
 * Management ports that must never be locked out.
 * Detected by the server agent before applying changes.
 */
export interface ManagementPorts {
  sshPort: number
  panelPort: number
  httpPort: number
  httpsPort: number
}

export interface AddPortRuleInput {
  action: FirewallAction
  protocol: FirewallProtocol
  port: number
  portEnd?: number
  source: string
  comment?: string
}

export interface AddIpRuleInput {
  action: FirewallAction
  /** IP address or CIDR notation */
  address: string
  comment?: string
}

export interface FirewallOperationResult {
  success: boolean
  message: string
  /** Set when the operation requires explicit confirmation (e.g., removing a management port) */
  requiresConfirmation?: boolean
  warning?: string
}
