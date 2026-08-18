import type { MetricPoint, MetricSeries, ResourceRange, ServerInfo, ServerStats } from '~/types'

export const serverInfo: ServerInfo = {
  hostname: 'mypanel-srv-01',
  os: 'Ubuntu 24.04.2 LTS',
  distribution: 'Ubuntu',
  version: '24.04.2 LTS (Noble Numbat)',
  kernel: '6.8.0-51-generic',
  arch: 'x86_64',
  ip: '103.28.54.17',
  ipv6: '2001:db8:85a3::8a2e:370:7334',
  gateway: '103.28.54.1',
  dns: ['1.1.1.1', '8.8.8.8'],
  panelVersion: '0.9.2',
  pythonVersion: '3.12.4',
  timezone: 'Asia/Jakarta (UTC+07:00)',
  bootTime: new Date(Date.now() - (12 * 86400 + 4 * 3600 + 32 * 60) * 1000).toISOString(),
}

export interface FilesystemInfo {
  filesystem: string
  mount: string
  type: string
  total: number
  used: number
  available: number
  percent: number
}

export const filesystems: FilesystemInfo[] = [
  { filesystem: '/dev/vda1', mount: '/', type: 'ext4', total: 100 * 1024 ** 3, used: 42 * 1024 ** 3, available: 58 * 1024 ** 3, percent: 42 },
  { filesystem: '/dev/vdb1', mount: '/www', type: 'ext4', total: 200 * 1024 ** 3, used: 118 * 1024 ** 3, available: 82 * 1024 ** 3, percent: 59 },
  { filesystem: 'tmpfs', mount: '/run', type: 'tmpfs', total: 800 * 1024 ** 2, used: 12 * 1024 ** 2, available: 788 * 1024 ** 2, percent: 2 },
]

export interface NetworkInterfaceInfo {
  name: string
  ip: string
  mac: string
  rxBytes: number
  txBytes: number
  state: 'up' | 'down'
}

export const networkInterfaces: NetworkInterfaceInfo[] = [
  { name: 'eth0', ip: '103.28.54.17', mac: '52:54:00:1a:2b:3c', rxBytes: 182.4 * 1024 ** 3, txBytes: 96.7 * 1024 ** 3, state: 'up' },
  { name: 'lo', ip: '127.0.0.1', mac: '00:00:00:00:00:00', rxBytes: 4.1 * 1024 ** 3, txBytes: 4.1 * 1024 ** 3, state: 'up' },
  { name: 'docker0', ip: '172.17.0.1', mac: '02:42:ac:11:00:01', rxBytes: 312 * 1024 ** 2, txBytes: 280 * 1024 ** 2, state: 'up' },
]

export const serverStats: ServerStats = {
  cpu: {
    usage: 24,
    cores: 4,
    model: 'Intel(R) Xeon(R) Platinum 8375C @ 2.90GHz',
    loadAverage: [0.52, 0.68, 0.74],
  },
  memory: { used: 3.2 * 1024 ** 3, total: 8 * 1024 ** 3 },
  swap: { used: 0.2 * 1024 ** 3, total: 2 * 1024 ** 3 },
  disk: { used: 42 * 1024 ** 3, total: 100 * 1024 ** 3, mount: '/' },
  network: {
    rxBytes: 182.4 * 1024 ** 3,
    txBytes: 96.7 * 1024 ** 3,
    rxRate: 1.24 * 1024 ** 2,
    txRate: 0.46 * 1024 ** 2,
  },
  uptime: 12 * 86400 + 4 * 3600 + 32 * 60,
}

const RANGE_CONFIG: Record<ResourceRange, { points: number; stepMs: number }> = {
  '1h': { points: 60, stepMs: 60_000 },
  '6h': { points: 72, stepMs: 5 * 60_000 },
  '24h': { points: 96, stepMs: 15 * 60_000 },
  '7d': { points: 84, stepMs: 2 * 3_600_000 },
}

type SeriesKind = 'cpu' | 'memory' | 'disk' | 'network-in' | 'network-out'

const BASELINES: Record<SeriesKind, { base: number; amplitude: number; noise: number; min: number; max: number }> = {
  cpu: { base: 26, amplitude: 16, noise: 7, min: 2, max: 96 },
  memory: { base: 41, amplitude: 8, noise: 3, min: 20, max: 88 },
  disk: { base: 42, amplitude: 1.2, noise: 0.2, min: 38, max: 46 },
  'network-in': { base: 1.4, amplitude: 1.1, noise: 0.9, min: 0.02, max: 12 },
  'network-out': { base: 0.5, amplitude: 0.45, noise: 0.35, min: 0.01, max: 6 },
}

/**
 * Deterministic pseudo-random generator so the chart shape is stable
 * between SSR and client hydration.
 */
function seeded(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function hashCode(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) | 0
  return Math.abs(hash) + 7
}

export function metricSeries(kind: SeriesKind, range: ResourceRange): MetricSeries {
  const { points, stepMs } = RANGE_CONFIG[range]
  const cfg = BASELINES[kind]
  const rand = seeded(hashCode(`${kind}:${range}`))
  const now = Date.now()
  const data: MetricPoint[] = []

  let drift = 0
  for (let i = points - 1; i >= 0; i--) {
    const time = now - i * stepMs
    const wave = Math.sin((points - i) / (points / 9)) * cfg.amplitude
    const daily = Math.cos((points - i) / (points / 2.5)) * (cfg.amplitude / 3)
    drift += (rand() - 0.5) * cfg.noise
    drift *= 0.92
    let value = cfg.base + wave + daily + drift + (rand() - 0.5) * cfg.noise
    value = Math.min(cfg.max, Math.max(cfg.min, value))
    data.push({ time, value: Math.round(value * 100) / 100 })
  }

  const units: Record<SeriesKind, string> = {
    cpu: '%',
    memory: '%',
    disk: '%',
    'network-in': 'MB/s',
    'network-out': 'MB/s',
  }
  const labels: Record<SeriesKind, string> = {
    cpu: 'CPU usage',
    memory: 'Memory usage',
    disk: 'Disk usage',
    'network-in': 'Inbound',
    'network-out': 'Outbound',
  }

  return { label: labels[kind], unit: units[kind], points: data }
}
