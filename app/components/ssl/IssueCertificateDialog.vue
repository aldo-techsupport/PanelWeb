<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertTitle from '@/components/ui/alert/AlertTitle.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import { Loader2, ShieldCheck } from '@lucide/vue'
import { certificateService } from '~/services/certificates'
import type { IssueCertificateInput } from '~/types'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean]; issued: [] }>()

const domains = ref('')
const email = ref('')
const provider = ref<'letsencrypt'>('letsencrypt')
const challengeType = ref<'http-01' | 'dns-01'>('http-01')
const autoRenew = ref(true)
const httpToHttpsRedirect = ref(true)

const issuing = ref(false)

const domainList = () => domains.value.split('\n').map(d => d.trim()).filter(d => d.length > 0)

async function issue() {
  const domainsArray = domainList()
  if (domainsArray.length === 0 || !email.value.includes('@')) {
    toast.error('Please provide valid domains and email')
    return
  }

  issuing.value = true
  try {
    const input: IssueCertificateInput = {
      domains: domainsArray,
      email: email.value,
      provider: provider.value,
      challengeType: challengeType.value,
      autoRenew: autoRenew.value,
      renewalDaysBeforeExpiration: 30,
      httpToHttpsRedirect: httpToHttpsRedirect.value,
    }

    await certificateService.issue(input)
    toast.success('SSL certificate issued successfully')
    emit('issued')
    emit('update:open', false)
    resetForm()
  }
  catch (e) {
    toast.error('Failed to issue certificate', {
      description: e instanceof Error ? e.message : 'Unknown error',
    })
  }
  finally {
    issuing.value = false
  }
}

function resetForm() {
  domains.value = ''
  email.value = ''
  provider.value = 'letsencrypt'
  challengeType.value = 'http-01'
  autoRenew.value = true
  httpToHttpsRedirect.value = true
}
</script>

<template>
  <Dialog :open="props.open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-h-[85vh] max-w-2xl overflow-y-auto">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <ShieldCheck class="h-5 w-5 text-primary" />
          Request SSL Certificate
        </DialogTitle>
        <DialogDescription>
          Issue a new SSL certificate for your domains
        </DialogDescription>
      </DialogHeader>

      <form class="space-y-4" @submit.prevent="issue">
        <Alert>
          <AlertTitle>Let's Encrypt</AlertTitle>
          <AlertDescription>
            Let's Encrypt certificates are free and automatically renewable every 90 days
          </AlertDescription>
        </Alert>

        <div>
          <Label>Domains *</Label>
          <Textarea
            v-model="domains"
            placeholder="example.com&#10;www.example.com"
            rows="3"
            class="font-mono"
          />
          <p class="mt-1 text-xs text-muted-foreground">
            Enter one domain per line
          </p>
        </div>

        <div>
          <Label>Email Address *</Label>
          <Input v-model="email" type="email" placeholder="admin@example.com" required />
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Provider</Label>
            <Select v-model="provider">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="letsencrypt">Let's Encrypt</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Challenge Type</Label>
            <Select v-model="challengeType">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="http-01">HTTP-01</SelectItem>
                <SelectItem value="dns-01">DNS-01</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <Checkbox v-model="autoRenew" />
            <Label class="text-sm">Enable automatic renewal</Label>
          </div>

          <div class="flex items-center gap-2">
            <Checkbox v-model="httpToHttpsRedirect" />
            <Label class="text-sm">Redirect HTTP → HTTPS</Label>
          </div>
        </div>

        <div class="flex justify-end gap-2 border-t pt-4">
          <Button type="button" variant="outline" @click="emit('update:open', false)">
            Cancel
          </Button>
          <Button type="submit" :disabled="issuing || !domains || !email">
            <Loader2 v-if="issuing" class="mr-2 h-4 w-4 animate-spin" />
            <ShieldCheck v-else class="mr-2 h-4 w-4" />
            Issue Certificate
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
