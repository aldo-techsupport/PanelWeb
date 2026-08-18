/* ---------------------------- Service Ports -------------------------------- */

/**
 * Represents any network-exposed service on the server.
 * The server agent detects available services and their configurations.
 */
export type ServiceType =
  | 'postgresql'
  | 'mysql'
  | 'mariadb'
  | 'redis'
  | 'mongodb'
  | 'ftp'
  | 'ssh'
  | 'nginx'
  | 'apache'
  | 'panel'
  | string // extensible for third-party services

export interface ServicePortConfig {
  id: string
  serviceName: string
  serviceType: ServiceType
  description: string
  category: 'database' | 'webserver' | 'mail' | 'storage' | 'management' | 'other'
  defaultPort: number
  currentConfiguredPort: number
  currentListeningPort: number | null
  protocol: 'tcp' | 'udp' | 'tcp_udp'
  isDefaultPort: boolean
  isActive: boolean
  supportsCustomPort: boolean
}

export interface ServicePortHistory {
  id: string
  serviceId: string
  oldPort: number
  newPort: number
  changedAt: string
  changedBy: string
  rollbackPoint: boolean
}

export interface ValidatePortRequest {
  port: number
  excludeService?: string // service ID to exclude from conflict check
}

export interface ValidatePortResponse {
  valid: boolean
  conflictsWith?: {
    serviceId: string
    serviceName: string
    port: number
  }
  alreadyInUse: boolean
}

export interface UpdatePortRequest {
  port: number
  updateFirewall?: boolean
  restartService?: boolean
  verifyAfterRestart?: boolean
}

export interface UpdatePortResponse {
  success: boolean
  message: string
  oldPort: number
  newPort: number
  firewallUpdated: boolean
  serviceRestarted: boolean
  verificationPassed: boolean
  historyId: string
}

export interface RestartServiceRequest {
  serviceId: string
  waitMs?: number
  timeoutMs?: number
}

export interface RestartServiceResponse {
  success: boolean
  message: string
  serviceId: string
  wasRestarted: boolean
  nowListening: boolean
}

export interface DetectServiceResponse {
  id: string
  name: string
  type: ServiceType
  detectedPorts: number[]
  primaryPort: number
  pid: number | null
  processName: string
  configPath: string
  reloadable: boolean
  restartable: boolean
}
