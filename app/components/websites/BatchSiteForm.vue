<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import Button from '@/components/ui/button/Button.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Input from '@/components/ui/input/Input.vue'
import { Loader2, Layers } from '@lucide/vue'
import { websitesService } from '~/services/websites'
import type { WebServerKind } from '~/types'

const emit = defineEmits<{ created: [] }>()

const domainsText = ref('')
const webServer = ref<WebServerKind>('nginx')
const phpVersion = ref('8.3')
const enableSSL = ref(true)
const createDatabase = ref(true)
const pathTemplate = ref('/www/wwwroot/{domain}')

const creating = ref(false)

const domainList = computed(() =>
  domainsText.value.split('\n').map(d => d.trim()).filter(d => d.length > 0)
)

const preview = computed(() => {
  if (domainList.value.length === 0) return null
  return domainList.value.map(domain => ({
    domain,
    path: pathTemplate.value.replace('{domain}', domain.replace(/[^a-z0-9]/gi, '-')),
  }))
})

async function createBatch() {
  if (domainList.value.length === 0) {
    toast.error('Please enter at least one domain')
    return
  }

  creating.value = true
  try {
    for (const domain of domainList.value) {
      await websitesService.create({
        domains: [domain],
        rootPath: pathTemplate.value.replace('{domain}', domain.replace(/[^a-z0-9]/gi, '-')),
        webServer: webServer.value,
        phpVersion: phpVersion.value,
        category: 'default',
        ssl: {
          enabled: enableSSL.value,
          provider: 'letsencrypt',
          email: `admin@${domain}`,
          autoRenew: true,
          httpToHttpsRedirect: true,
          h2: true,
          hsts: false,
          ocspStapling: true,
        },
        database: {
          create: createDatabase.value,
          engine: 'mysql',
          name: domain.replace(/\./g, '_'),
          user: domain.split('.')[0] + '_usr',
          password: '',
          host: 'localhost',
          port: 3306,
          createAutoUser: true,
        },
        ftp: { create: false },
      })
    }

    toast.success(`${domainList.value.length} website(s) created successfully`)
    emit('created')
  }
  catch (e) {
    toast.error('Batch creation failed', {
      description: e instanceof Error ? e.message : 'Unknown error',
    })
  }
  finally {
    creating.value = false
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="createBatch">
    <div>
      <Label class="flex items-center gap-2">
        <Layers class="h-4 w-4" />
        Domain List
      </Label>
      <Textarea
        v-model="domainsText"
        placeholder="example1.com&#10;example2.com&#10;example3.com"
        rows="6"
        class="font-mono"
      />
      <p class="mt-1 text-xs text-muted-foreground">
        Enter one domain per line. Each domain will create a separate website.
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <Label>Web Server</Label>
        <Select v-model="webServer">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nginx">Nginx</SelectItem>
            <SelectItem value="apache">Apache</SelectItem>
            <SelectItem value="openlitespeed">OpenLiteSpeed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>PHP Version</Label>
        <Select v-model="phpVersion">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="8.3">PHP 8.3</SelectItem>
            <SelectItem value="8.2">PHP 8.2</SelectItem>
            <SelectItem value="8.1">PHP 8.1</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div>
      <Label>Website Path Template</Label>
      <Input v-model="pathTemplate" placeholder="/www/wwwroot/{domain}" class="font-mono" />
      <p class="mt-1 text-xs text-muted-foreground">
        Use {domain} as placeholder for the domain name
      </p>
    </div>

    <div class="space-y-3">
      <div class="flex items-center gap-2">
        <Switch v-model="enableSSL" />
        <Label>Enable SSL (Let's Encrypt)</Label>
      </div>
      <div class="flex items-center gap-2">
        <Switch v-model="createDatabase" />
        <Label>Create Database for each site</Label>
      </div>
    </div>

    <!-- Preview -->
    <div v-if="preview" class="rounded-md border bg-muted/50 p-4">
      <p class="mb-2 text-sm font-semibold">
        {{ preview.length }} website(s) will be created:
      </p>
      <ul class="space-y-1 text-sm">
        <li v-for="item in preview" :key="item.domain" class="flex items-center gap-2">
          <span class="font-mono">{{ item.domain }}</span>
          <span class="text-muted-foreground">→</span>
          <span class="font-mono text-xs text-muted-foreground">{{ item.path }}</span>
        </li>
      </ul>
    </div>

    <div class="flex justify-end gap-2 border-t pt-4">
      <Button type="button" variant="outline" @click="$emit('close')">
        Cancel
      </Button>
      <Button type="submit" :disabled="creating || domainList.length === 0">
        <Loader2 v-if="creating" class="mr-2 h-4 w-4 animate-spin" />
        <Layers v-else class="mr-2 h-4 w-4" />
        Create {{ domainList.length }} Site(s)
      </Button>
    </div>
  </form>
</template>
