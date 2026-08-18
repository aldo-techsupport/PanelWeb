<script setup lang="ts">
import { ref } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import type { SslCertificate } from '~/types'
import { formatBytes } from '~/lib/format'

interface Props {
  open?: boolean
  certificate?: SslCertificate | null
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

function getDaysRemaining(cert: SslCertificate): number {
  const expires = new Date(cert.validUntil).getTime()
  const now = Date.now()
  return Math.ceil((expires - now) / (1000 * 60 * 60 * 24))
}
</script>

<template>
  <Dialog :open="props.open && !!certificate" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-2xl max-h-[85vh] overflow-y-auto">
      <DialogHeader v-if="certificate">
        <DialogTitle>{{ certificate.commonName }}</DialogTitle>
      </DialogHeader>

      <div class="space-y-4" v-if="certificate">
        <!-- Overview -->
        <div class="grid gap-3 rounded-md border bg-muted/50 p-4">
          <div class="flex items-center justify-between">
            <span class="text-sm text-muted-foreground">Status</span>
            <StatusBadge :status="certificate.status" />
          </div>

          <Separator />

          <div class="grid gap-3 md:grid-cols-2">
            <div>
              <p class="text-sm text-muted-foreground">Provider</p>
              <Badge variant="secondary" class="mt-1">
                {{ certificate.provider === 'letsencrypt' ? "Let's Encrypt" : certificate.provider.toUpperCase() }}
              </Badge>
            </div>

            <div>
              <p class="text-sm text-muted-foreground">Email</p>
              <code class="mt-1 block truncate font-mono text-sm">{{ certificate.email }}</code>
            </div>

            <div>
              <p class="text-sm text-muted-foreground">Issued</p>
              <p class="mt-1 text-sm">{{ new Date(certificate.validFrom).toLocaleDateString() }}</p>
            </div>

            <div>
              <p class="text-sm text-muted-foreground">Expires</p>
              <p class="mt-1 text-sm">{{ new Date(certificate.validUntil).toLocaleDateString() }}</p>
            </div>

            <div>
              <p class="text-sm text-muted-foreground">Days Remaining</p>
              <p class="mt-1 text-sm">
                <span :class="{
                  'text-success': getDaysRemaining(certificate) > 30,
                  'text-warning': getDaysRemaining(certificate) <= 30 && getDaysRemaining(certificate) > 7,
                  'text-destructive': getDaysRemaining(certificate) <= 7,
                }">
                  {{ getDaysRemaining(certificate) }} days
                </span>
              </p>
            </div>

            <div>
              <p class="text-sm text-muted-foreground">Auto Renewal</p>
              <Badge :variant="certificate.autoRenew ? 'success' : 'secondary'" class="mt-1">
                {{ certificate.autoRenew ? 'Enabled' : 'Disabled' }}
              </Badge>
            </div>
          </div>
        </div>

        <!-- Domains -->
        <div>
          <p class="mb-2 text-sm font-medium">Domains</p>
          <div class="flex flex-wrap gap-2">
            <Badge v-for="domain in certificate.domains" :key="domain" variant="secondary" class="font-mono">
              {{ domain }}
            </Badge>
          </div>
        </div>

        <Separator />

        <!-- Technical Details -->
        <div>
          <p class="mb-2 text-sm font-medium">Technical Details</p>
          <div class="grid gap-2">
            <div class="grid gap-1 rounded-md border p-2">
              <p class="text-xs text-muted-foreground">Issuer</p>
              <p class="text-sm">{{ certificate.issuer }}</p>
            </div>

            <div class="grid gap-1 rounded-md border p-2">
              <p class="text-xs text-muted-foreground">Serial Number</p>
              <code class="text-sm">{{ certificate.serialNumber }}</code>
            </div>

            <div class="grid gap-1 rounded-md border p-2">
              <p class="text-xs text-muted-foreground">Signature Algorithm</p>
              <p class="text-sm">{{ certificate.signatureAlgorithm }}</p>
            </div>

            <div class="grid gap-1 rounded-md border p-2">
              <p class="text-xs text-muted-foreground">Key Type / Size</p>
              <p class="text-sm">{{ certificate.keyType }} / {{ certificate.keySize }} bits</p>
            </div>

            <div class="grid gap-1 rounded-md border p-2">
              <p class="text-xs text-muted-foreground">Fingerprint</p>
              <code class="text-xs break-all">{{ certificate.fingerprint }}</code>
            </div>
          </div>
        </div>

        <Separator />

        <!-- Certificate Preview -->
        <div>
          <p class="mb-2 text-sm font-medium">Certificate Preview (PEM)</p>
          <div class="rounded-md border bg-muted p-4 font-mono text-xs">
            -----BEGIN CERTIFICATE-----<br/>
            MIIF...[TRUNCATED]<br/>
            -----END CERTIFICATE-----
          </div>
        </div>

        <!-- Private Key Warning -->
        <Alert variant="destructive">
          Private key is not shown for security reasons. Do not share your private key.
        </Alert>
      </div>
    </DialogContent>
  </Dialog>
</template>
