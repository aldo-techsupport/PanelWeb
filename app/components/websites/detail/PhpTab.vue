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
import { toast } from 'vue-sonner'
import { Loader2 } from '@lucide/vue'

const props = defineProps<{ site: Website }>()

const phpVersion = ref(props.site.phpVersion ?? '8.3')
const settings = ref({
  upload_max_filesize: '64M',
  post_max_size: '64M',
  max_execution_time: '300',
  memory_limit: '256M',
})
const saving = ref(false)

async function save() {
  saving.value = true
  await new Promise(r => setTimeout(r, 900))
  saving.value = false
  toast.success('PHP settings saved and FPM reloaded')
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2">
    <Card>
      <CardHeader>
        <CardTitle>PHP Version</CardTitle>
      </CardHeader>
      <CardContent class="space-y-3">
        <Label>Select the PHP runtime for this website</Label>
        <Select v-model="phpVersion">
          <SelectTrigger>
            <SelectValue placeholder="Select PHP version" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="8.4">PHP 8.4</SelectItem>
            <SelectItem value="8.3">PHP 8.3</SelectItem>
            <SelectItem value="8.2">PHP 8.2</SelectItem>
            <SelectItem value="8.1">PHP 8.1</SelectItem>
          </SelectContent>
        </Select>
        <p class="text-xs text-muted-foreground">
          Changing the PHP version restarts the site's FPM pool automatically.
        </p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Runtime Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="grid gap-4" @submit.prevent="save">
          <div class="grid gap-2">
            <Label for="upload">upload_max_filesize</Label>
            <Input id="upload" v-model="settings.upload_max_filesize" />
          </div>
          <div class="grid gap-2">
            <Label for="post">post_max_size</Label>
            <Input id="post" v-model="settings.post_max_size" />
          </div>
          <div class="grid gap-2">
            <Label for="exec">max_execution_time (seconds)</Label>
            <Input id="exec" v-model="settings.max_execution_time" />
          </div>
          <div class="grid gap-2">
            <Label for="mem">memory_limit</Label>
            <Input id="mem" v-model="settings.memory_limit" />
          </div>
          <Button type="submit" :disabled="saving">
            <Loader2 v-if="saving" class="h-4 w-4 animate-spin" />
            {{ saving ? 'Saving…' : 'Save Settings' }}
          </Button>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
