<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import { ShieldCheck, RefreshCw, Loader2, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { useConfirm } from '@/composables/useConfirm'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'

const props = defineProps<{ site: Website }>()

const cert = ref({
  issuer: "Let's Encrypt",
  domain: props.site.domain,
  expiresAt: Date.now() + 74 * 86_400_000,
  autoRenew: true,
  status: props.site.ssl,
})

const renewing = ref(false)
const confirmDelete = useConfirm()

async function renew() {
  renewing.value = true
  await new Promise(r => setTimeout(r, 1500))
  cert.value.expiresAt = Date.now() + 90 * 86_400_000
  renewing.value = false
  toast.success('SSL certificate renewed for 90 days')
}

function daysUntilExpiry(): number {
  return Math.max(0, Math.floor((cert.value.expiresAt - Date.now()) / 86_400_000))
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <!-- Certificate status -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <ShieldCheck class="h-4 w-4 text-primary" />
          Certificate
        </CardTitle>
      </CardHeader>
      <CardContent class="space-y-3 text-sm">
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Domain</span>
          <span class="font-medium">{{ cert.domain }}</span>
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Issuer</span>
          <span>{{ cert.issuer }}</span>
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Status</span>
          <StatusBadge :status="cert.status" />
        </div>
        <div class="flex items-center justify-between border-b pb-2">
          <span class="text-muted-foreground">Expires in</span>
          <span :class="daysUntilExpiry() < 30 ? 'text-warning' : ''">
            {{ daysUntilExpiry() }} days
          </span>
        </div>

        <Button class="w-full" :disabled="renewing" @click="renew">
          <Loader2 v-if="renewing" class="h-4 w-4 animate-spin" />
          <RefreshCw v-else class="h-4 w-4" />
          {{ renewing ? 'Renewing…' : 'Renew Certificate' }}
        </Button>
      </CardContent>
    </Card>

    <!-- Auto renewal -->
    <Card>
      <CardHeader>
        <CardTitle>Auto Renewal</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex items-center justify-between rounded-md border p-3">
          <div>
            <p class="font-medium">Automatic renewal</p>
            <p class="text-xs text-muted-foreground">Renew this certificate before it expires</p>
          </div>
          <Switch v-model:checked="cert.autoRenew" @update:checked="toast.success('Auto renewal ' + ($event ? 'enabled' : 'disabled'))" />
        </div>

        <Button
          variant="destructive"
          class="w-full"
          @click="confirmDelete.open({ title: 'Delete SSL certificate', description: 'This will remove the certificate and disable HTTPS.', confirmText: 'Delete', onConfirm: () => toast.success('Certificate deleted') })"
        >
          <Trash2 class="h-4 w-4" />
          Delete Certificate
        </Button>
      </CardContent>
    </Card>
  </div>

  <ConfirmDialog
    :open="confirmDelete.isOpen"
    :title="confirmDelete.options?.title"
    :description="confirmDelete.options?.description"
    :confirm-text="confirmDelete.options?.confirmText"
    cancel-text="Cancel"
    @cancel="confirmDelete.close"
    @confirm="confirmDelete.handleConfirm"
  />
</template>
