<script setup lang="ts">
import { ref } from 'vue'
import type { Website } from '~/types'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import { Save, Trash2, Loader2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { useConfirm } from '@/composables/useConfirm'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { useRouter } from 'vue-router'
import { useWebsites } from '@/composables/useWebsites'

const props = defineProps<{ site: Website }>()
const emit = defineEmits<{ reload: [] }>()

const router = useRouter()
const { remove } = useWebsites()
const confirmDelete = useConfirm()

const domain = ref(props.site.domain)
const webServer = ref(props.site.webServer)
const saving = ref(false)
const deleting = ref(false)

async function save() {
  saving.value = true
  await new Promise(r => setTimeout(r, 900))
  saving.value = false
  toast.success('Website settings saved')
  emit('reload')
}

async function deleteSite() {
  deleting.value = true
  await remove(props.site.id)
  deleting.value = false
  toast.success('Website deleted')
  router.push('/websites')
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <!-- General settings -->
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="grid gap-4" @submit.prevent="save">
          <div class="grid gap-2">
            <Label for="domain">Domain</Label>
            <Input id="domain" v-model="domain" />
          </div>
          <div class="grid gap-2">
            <Label>Web Server</Label>
            <Select v-model="webServer">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nginx">Nginx</SelectItem>
                <SelectItem value="apache">Apache</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" :disabled="saving">
            <Loader2 v-if="saving" class="h-4 w-4 animate-spin" />
            <Save v-else class="h-4 w-4" />
            {{ saving ? 'Saving…' : 'Save Changes' }}
          </Button>
        </form>
      </CardContent>
    </Card>

    <!-- Danger zone -->
    <Card class="border-destructive/40">
      <CardHeader>
        <CardTitle class="text-destructive">Danger Zone</CardTitle>
      </CardHeader>
      <CardContent class="space-y-3">
        <p class="text-sm text-muted-foreground">
          Deleting a website permanently removes its files, database, and configuration.
          This action cannot be undone.
        </p>
        <Button
          variant="destructive"
          :disabled="deleting"
          @click="confirmDelete.open({ title: 'Delete website', description: `Permanently delete ${site.domain} and all its data?`, confirmText: 'Delete', onConfirm: deleteSite })"
        >
          <Loader2 v-if="deleting" class="h-4 w-4 animate-spin" />
          <Trash2 v-else class="h-4 w-4" />
          Delete Website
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
    :disabled="deleting"
    @cancel="confirmDelete.close"
    @confirm="confirmDelete.handleConfirm"
  />
</template>
