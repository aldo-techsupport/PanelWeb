<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import { Loader2 } from '@lucide/vue'
import { useWebsites } from '@/composables/useWebsites'

const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ created: [] }>()

const domain = ref('')
const webServer = ref<'nginx' | 'apache'>('nginx')
const phpVersion = ref('8.3')
const createDatabase = ref(true)
const ssl = ref(true)
const submitting = ref(false)

const isValid = computed(() => {
  return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i.test(domain.value.trim())
})

const { create } = useWebsites()

async function submit() {
  if (!isValid.value || submitting.value) return
  submitting.value = true
  try {
    const result = await create({
      domain: domain.value.trim(),
      webServer: webServer.value,
      phpVersion: phpVersion.value,
      createDatabase: createDatabase.value,
      ssl: ssl.value,
    })
    if (result) {
      toast.success(`Website ${domain.value} created`)
      emit('created')
      reset()
      open.value = false
    }
  }
  finally {
    submitting.value = false
  }
}

function reset() {
  domain.value = ''
  webServer.value = 'nginx'
  phpVersion.value = '8.3'
  createDatabase.value = true
  ssl.value = true
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="max-w-lg">
      <DialogHeader>
        <DialogTitle>Create New Website</DialogTitle>
        <DialogDescription>
          Set up a new website on this server. Configuration will be generated automatically.
        </DialogDescription>
      </DialogHeader>

      <form class="grid gap-4 py-2" @submit.prevent="submit">
        <div class="grid gap-2">
          <Label for="domain">Domain Name</Label>
          <Input
            id="domain"
            v-model="domain"
            placeholder="example.com"
            autocomplete="off"
          />
          <p v-if="domain && !isValid" class="text-xs text-destructive">
            Please enter a valid domain name.
          </p>
        </div>

        <div class="grid gap-2">
          <Label>Web Server</Label>
          <Select v-model="webServer">
            <SelectTrigger>
              <SelectValue placeholder="Select web server" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nginx">Nginx (recommended)</SelectItem>
              <SelectItem value="apache">Apache</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="grid gap-2">
          <Label>PHP Version</Label>
          <Select v-model="phpVersion">
            <SelectTrigger>
              <SelectValue placeholder="Select PHP version" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="8.4">PHP 8.4</SelectItem>
              <SelectItem value="8.3">PHP 8.3 (recommended)</SelectItem>
              <SelectItem value="8.2">PHP 8.2</SelectItem>
              <SelectItem value="8.1">PHP 8.1</SelectItem>
              <SelectItem value="none">No PHP (static)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="flex items-center justify-between rounded-md border p-3">
          <div class="space-y-0.5">
            <Label>Create Database</Label>
            <p class="text-xs text-muted-foreground">Provision a MySQL database for this site</p>
          </div>
          <Switch v-model:checked="createDatabase" />
        </div>

        <div class="flex items-center justify-between rounded-md border p-3">
          <div class="space-y-0.5">
            <Label>SSL Certificate</Label>
            <p class="text-xs text-muted-foreground">Issue a free Let's Encrypt certificate</p>
          </div>
          <Switch v-model:checked="ssl" />
        </div>

        <DialogFooter class="pt-2">
          <Button type="button" variant="outline" @click="open = false">
            Cancel
          </Button>
          <Button type="submit" :disabled="!isValid || submitting">
            <Loader2 v-if="submitting" class="h-4 w-4 animate-spin" />
            {{ submitting ? 'Creating…' : 'Create Website' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
