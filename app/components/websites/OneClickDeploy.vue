<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import { Loader2, Package, Database, Globe, CheckCircle2 } from '@lucide/vue'
import { ONE_CLICK_TEMPLATES } from '~/types/website'
import { deploymentService } from '~/services/deployments'
import type { OneClickTemplate } from '~/types'

const emit = defineEmits<{ created: [] }>()

const selectedTemplate = ref<OneClickTemplate | null>(null)
const showDeployDialog = ref(false)

// Form fields
const domain = ref('')
const phpVersion = ref('8.3')
const dbEngine = ref('mysql')
const dbName = ref('')
const dbUser = ref('')
const dbPassword = ref('')
const adminUsername = ref('admin')
const adminPassword = ref('')
const siteTitle = ref('')
const sslEnabled = ref(true)

const deploying = ref(false)

function openDeploy(template: OneClickTemplate) {
  selectedTemplate.value = template
  showDeployDialog.value = true
  resetForm()
}

function resetForm() {
  domain.value = ''
  phpVersion.value = '8.3'
  dbEngine.value = 'mysql'
  dbName.value = ''
  dbUser.value = ''
  dbPassword.value = ''
  adminUsername.value = 'admin'
  adminPassword.value = ''
  siteTitle.value = ''
  sslEnabled.value = true
}

async function deploy() {
  if (!domain.value || !selectedTemplate.value) return

  deploying.value = true
  try {
    await deploymentService.deployOneClick({
      type: selectedTemplate.value.id as any,
      config: {
        domain: domain.value,
        phpVersion: phpVersion.value,
        database: {
          engine: dbEngine.value,
          name: dbName.value || domain.value.replace(/\./g, '_'),
          user: dbUser.value || domain.value.split('.')[0] + '_usr',
          password: dbPassword.value,
        },
        adminUsername: adminUsername.value,
        adminPassword: adminPassword.value,
        siteTitle: siteTitle.value,
        ssl: sslEnabled.value,
      },
    })

    toast.success('Deployment started', {
      description: `Deploying ${selectedTemplate.value.name} for ${domain.value}`,
    })
    emit('created')
    showDeployDialog.value = false
  }
  catch (e) {
    toast.error('Deployment failed', {
      description: e instanceof Error ? e.message : 'Unknown error',
    })
  }
  finally {
    deploying.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="template in ONE_CLICK_TEMPLATES"
        :key="template.id"
        class="flex flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary/50"
      >
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
          {{ template.icon }}
        </div>

        <h3 class="mb-1 text-base font-semibold">{{ template.name }}</h3>
        <p class="mb-3 flex-1 text-sm text-muted-foreground">{{ template.description }}</p>

        <div class="mb-4">
          <p class="mb-2 text-xs font-semibold uppercase text-muted-foreground">Requirements</p>
          <div class="flex flex-wrap gap-1">
            <Badge v-for="req in template.requirements" :key="req" variant="secondary" class="text-xs">
              {{ req }}
            </Badge>
          </div>
        </div>

        <Button class="w-full" @click="openDeploy(template)">
          <Package class="mr-2 h-4 w-4" />
          Deploy
        </Button>
      </div>
    </div>

    <!-- Deploy Dialog -->
    <Dialog v-model:open="showDeployDialog">
      <DialogContent class="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle class="flex items-center gap-2">
            <Package class="h-5 w-5 text-primary" />
            Deploy {{ selectedTemplate?.name }}
          </DialogTitle>
          <DialogDescription>
            Configure your {{ selectedTemplate?.name }} deployment
          </DialogDescription>
        </DialogHeader>

        <form class="space-y-4" @submit.prevent="deploy">
          <!-- Domain -->
          <div>
            <Label>Domain Name *</Label>
            <Input v-model="domain" placeholder="example.com" required />
          </div>

          <!-- PHP Version (for PHP apps) -->
          <div v-if="selectedTemplate?.id === 'wordpress' || selectedTemplate?.id === 'laravel'">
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

          <!-- Database (for WordPress/Laravel) -->
          <template v-if="selectedTemplate?.id === 'wordpress' || selectedTemplate?.id === 'laravel'">
            <div class="grid gap-4 md:grid-cols-2">
              <div>
                <Label>Database Engine</Label>
                <Select v-model="dbEngine">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mysql">MySQL</SelectItem>
                    <SelectItem value="mariadb">MariaDB</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Database Name</Label>
                <Input v-model="dbName" placeholder="Auto-generated if empty" />
              </div>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <div>
                <Label>Database User</Label>
                <Input v-model="dbUser" placeholder="Auto-generated if empty" />
              </div>
              <div>
                <Label>Database Password</Label>
                <Input v-model="dbPassword" type="password" placeholder="••••••••" />
              </div>
            </div>
          </template>

          <!-- WordPress specific -->
          <template v-if="selectedTemplate?.id === 'wordpress'">
            <div class="grid gap-4 md:grid-cols-2">
              <div>
                <Label>Admin Username</Label>
                <Input v-model="adminUsername" />
              </div>
              <div>
                <Label>Admin Password</Label>
                <Input v-model="adminPassword" type="password" />
              </div>
            </div>
            <div>
              <Label>Site Title</Label>
              <Input v-model="siteTitle" placeholder="My WordPress Site" />
            </div>
          </template>

          <!-- SSL -->
          <div class="flex items-center gap-2">
            <Switch v-model="sslEnabled" />
            <Label class="flex items-center gap-2">
              <CheckCircle2 class="h-4 w-4" />
              Enable SSL Certificate (Let's Encrypt)
            </Label>
          </div>

          <div class="flex justify-end gap-2 border-t pt-4">
            <Button type="button" variant="outline" @click="showDeployDialog = false">
              Cancel
            </Button>
            <Button type="submit" :disabled="deploying || !domain">
              <Loader2 v-if="deploying" class="mr-2 h-4 w-4 animate-spin" />
              <Package v-else class="mr-2 h-4 w-4" />
              Deploy {{ selectedTemplate?.name }}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  </div>
</template>
