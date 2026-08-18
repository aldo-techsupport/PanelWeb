<script setup lang="ts">
import { ref } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertTitle from '@/components/ui/alert/AlertTitle.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import type { SslCertificate } from '~/types'

interface Props {
  open?: boolean
  certificate?: SslCertificate | null
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean]; renewed: [] }>()

function getDaysRemaining(cert: SslCertificate): number {
  const expires = new Date(cert.validUntil).getTime()
  const now = Date.now()
  return Math.ceil((expires - now) / (1000 * 60 * 60 * 24))
}
</script>

<template>
  <Dialog :open="props.open && !!certificate" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-md">
      <DialogHeader v-if="certificate">
        <DialogTitle>Rewnew Certificate</DialogTitle>
        <DialogDescription>
          Renew your SSL certificate for {{ certificate.commonName }}
        </DialogDescription>
      </DialogHeader>

      <div v-if="certificate">
        <Alert variant="warning">
          <AlertTitle>Warning</AlertTitle>
          <p class="text-sm">
            Renewing will invalidate the current certificate and request a new one from the CA.
          </p>
        </Alert>

        <Separator class="my-4" />

        <!-- Current Expiration -->
        <div>
          <p class="mb-1 text-sm text-muted-foreground">Current expiration</p>
          <Badge variant="secondary">
            {{ new Date(certificate.validUntil).toLocaleDateString() }}
          </Badge>
        </div>

        <div class="flex items-center justify-center my-3">
          <span class="rounded-full bg-primary p-1 text-white">→</span>
        </div>

        <!-- New Expiration -->
        <div>
          <p class="mb-1 text-sm text-muted-foreground">New expiration (estimated)</p>
          <Badge variant="success">
            {{ new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString() }}
          </Badge>
          <p class="mt-1 text-xs text-muted-foreground">
            ~90 days from Let's Encrypt
          </p>
        </div>

        <div class="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="button" @click="$emit('renewed')">
            Renew Now
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
