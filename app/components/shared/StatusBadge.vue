<script setup lang="ts">
import { computed } from 'vue'
import Badge from '@/components/ui/badge/Badge.vue'

interface Props {
  status: string
}

const props = defineProps<Props>()

const normalized = computed(() => props.status.toLowerCase())

const config = computed<{ label: string; variant: 'success' | 'destructive' | 'warning' | 'info' | 'muted' | 'secondary'; pulse?: boolean }>(() => {
  switch (normalized.value) {
    case 'running':
    case 'active':
    case 'online':
    case 'completed':
    case 'success':
    case 'installed':
    case 'enabled':
      return { label: labelFor(normalized.value), variant: 'success', pulse: normalized.value === 'running' }
    case 'stopped':
    case 'offline':
    case 'disabled':
      return { label: labelFor(normalized.value), variant: 'secondary' }
    case 'error':
    case 'failed':
    case 'expired':
    case 'exited':
      return { label: labelFor(normalized.value), variant: 'destructive' }
    case 'expiring':
    case 'warning':
    case 'restarting':
    case 'installing':
    case 'running-backup':
      return { label: labelFor(normalized.value), variant: 'warning' }
    case 'pending':
    case 'not-installed':
    case 'none':
    case 'not installed':
      return { label: labelFor(normalized.value), variant: 'muted' }
    case 'paused':
      return { label: 'Paused', variant: 'info' }
    default:
      return { label: props.status, variant: 'info' }
  }
})

function labelFor(status: string): string {
  const map: Record<string, string> = {
    running: 'Running',
    stopped: 'Stopped',
    error: 'Error',
    active: 'Active',
    expiring: 'Expiring Soon',
    expired: 'Expired',
    'not-installed': 'Not Installed',
    none: 'Not Installed',
    online: 'Online',
    offline: 'Offline',
    completed: 'Completed',
    failed: 'Failed',
    restarting: 'Restarting',
    installing: 'Installing',
    enabled: 'Enabled',
    disabled: 'Disabled',
    success: 'Success',
    pending: 'Pending',
    exited: 'Exited',
    paused: 'Paused',
  }
  return map[status] ?? status
}
</script>

<template>
  <Badge :variant="config.variant">
    <span
      class="inline-block h-1.5 w-1.5 rounded-full"
      :class="{
        'bg-success': config.variant === 'success',
        'bg-destructive': config.variant === 'destructive',
        'bg-warning': config.variant === 'warning',
        'bg-info': config.variant === 'info',
        'bg-muted-foreground': config.variant === 'muted' || config.variant === 'secondary',
        'animate-pulse': config.pulse,
      }"
    />
    {{ config.label }}
  </Badge>
</template>
