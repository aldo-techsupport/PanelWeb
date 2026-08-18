<script setup lang="ts">
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertTitle from '@/components/ui/alert/AlertTitle.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Label from '@/components/ui/label/Label.vue'
import type { SslCertificate } from '~/types'

interface Props {
  open?: boolean
  certificate?: SslCertificate | null
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean]; revoked: [] }>()

const reason = ref('')
</script>

<template>
  <Dialog :open="props.open && !!certificate" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-md">
      <DialogHeader v-if="certificate">
        <DialogTitle>Revoke Certificate</DialogTitle>
        <DialogDescription>
          This will revoke your SSL certificate for {{ certificate.commonName }}
        </DialogDescription>
      </DialogHeader>

      <div v-if="certificate">
        <Alert variant="destructive">
          <AlertTitle>Danger Zone</AlertTitle>
          <AlertDescription>
            Revoking this certificate will disable HTTPS for all associated domains. Traffic will fall back to HTTP or fail completely if clients enforce HTTPS.
          </AlertDescription>
        </Alert>

        <div class="my-4 space-y-2">
          <Label>Revocation Reason *</Label>
          <Textarea
            v-model="reason"
            placeholder="Enter a reason for revocation..."
            rows="3"
          />
        </div>

        <Separator class="my-4" />

        <!-- Confirmation -->
        <p class="mb-3 text-sm font-medium">Confirmation:</p>
        <div class="rounded-md border bg-destructive/10 p-3">
          <p class="text-sm font-medium">{{ certificate.commonName }}</p>
          <p class="text-xs text-muted-foreground">
            Serial: {{ certificate.serialNumber }}
          </p>
        </div>

        <div class="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="button" variant="destructive" @click="$emit('revoked')">
            Revoke Certificate
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
