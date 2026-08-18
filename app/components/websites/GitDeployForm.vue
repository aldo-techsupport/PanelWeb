<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import { Loader2, GitBranch, GitCommit, CheckCircle2, XCircle } from '@lucide/vue'
import { deploymentService } from '~/services/deployments'
import type { GitDeployConfig } from '~/types'

const emit = defineEmits<{ created: [] }>()

const repository = ref('')
const branch = ref('main')
const deployPath = ref('')
const runtime = ref<'node' | 'php'>('node')
const nodeVersion = ref('20')
const phpVersion = ref('8.3')
const installCommand = ref('npm install')
const buildCommand = ref('npm run build')
const startCommand = ref('npm start')
const autoDeploy = ref(true)
const deployOnPush = ref(false)

const envVars = ref<Record<string, string>>({})
const envKey = ref('')
const envValue = ref('')

const deploying = ref(false)
const webhookStatus = ref<'connected' | 'disconnected'>('disconnected')

function addEnvVar() {
  if (!envKey.value.trim()) return
  envVars.value[envKey.value] = envValue.value
  envKey.value = ''
  envValue.value = ''
}

function removeEnvVar(key: string) {
  delete envVars.value[key]
}

async function deploy() {
  if (!repository.value || !deployPath.value) {
    toast.error('Repository URL and Deploy Path are required')
    return
  }

  deploying.value = true
  try {
    const config: GitDeployConfig = {
      repository: repository.value,
      branch: branch.value,
      deployPath: deployPath.value,
      runtime: runtime.value,
      nodeVersion: runtime.value === 'node' ? nodeVersion.value : '',
      phpVersion: runtime.value === 'php' ? phpVersion.value : '',
      installCommand: installCommand.value,
      buildCommand: buildCommand.value,
      startCommand: startCommand.value,
      environmentVariables: envVars.value,
      autoDeploy: autoDeploy.value,
      deployOnPush: deployOnPush.value,
    }

    await deploymentService.deployGit(config)
    toast.success('Git deployment started')
    emit('created')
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
  <form class="space-y-6" @submit.prevent="deploy">
    <div>
      <Label class="flex items-center gap-2">
        <GitBranch class="h-4 w-4" />
        Repository URL *
      </Label>
      <Input v-model="repository" placeholder="https://github.com/user/repo.git" required />
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <Label>Branch</Label>
        <Input v-model="branch" placeholder="main" />
      </div>
      <div>
        <Label>Deploy Path *</Label>
        <Input v-model="deployPath" placeholder="/www/wwwroot/example.com" required />
      </div>
    </div>

    <Separator />

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <Label>Runtime</Label>
        <Select v-model="runtime">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="node">Node.js</SelectItem>
            <SelectItem value="php">PHP</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div v-if="runtime === 'node'">
        <Label>Node.js Version</Label>
        <Select v-model="nodeVersion">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="20">Node.js 20</SelectItem>
            <SelectItem value="18">Node.js 18</SelectItem>
            <SelectItem value="16">Node.js 16</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div v-else>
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

    <div v-if="runtime === 'node'" class="space-y-4">
      <div>
        <Label>Install Command</Label>
        <Input v-model="installCommand" placeholder="npm install" class="font-mono" />
      </div>

      <div>
        <Label>Build Command</Label>
        <Input v-model="buildCommand" placeholder="npm run build" class="font-mono" />
      </div>

      <div>
        <Label>Start Command</Label>
        <Input v-model="startCommand" placeholder="npm start" class="font-mono" />
      </div>
    </div>

    <Separator />

    <!-- Environment Variables -->
    <div>
      <Label>Environment Variables</Label>
      <div class="flex gap-2">
        <Input v-model="envKey" placeholder="KEY" class="font-mono" />
        <Input v-model="envValue" placeholder="value" class="font-mono" />
        <Button type="button" variant="outline" size="sm" @click="addEnvVar">Add</Button>
      </div>

      <div v-if="Object.keys(envVars).length > 0" class="mt-3 space-y-2">
        <div
          v-for="(value, key) in envVars"
          :key="key"
          class="flex items-center justify-between rounded-md border p-2"
        >
          <code class="text-sm">{{ key }}={{ value }}</code>
          <Button type="button" variant="ghost" size="sm" @click="removeEnvVar(key)">
            <XCircle class="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
    </div>

    <Separator />

    <div class="space-y-3">
      <div class="flex items-center gap-2">
        <Switch v-model="autoDeploy" />
        <Label>Auto Deploy</Label>
      </div>

      <div class="flex items-center gap-2">
        <Switch v-model="deployOnPush" />
        <Label>Deploy on Push</Label>
      </div>

      <div class="flex items-center gap-2 rounded-md border p-3">
        <GitCommit class="h-4 w-4 text-muted-foreground" />
        <span class="flex-1 text-sm">Webhook Status</span>
        <Badge :variant="webhookStatus === 'connected' ? 'success' : 'secondary'">
          <CheckCircle2 v-if="webhookStatus === 'connected'" class="mr-1 h-3 w-3" />
          {{ webhookStatus === 'connected' ? 'Connected' : 'Disconnected' }}
        </Badge>
      </div>
    </div>

    <div class="flex justify-end gap-2 border-t pt-4">
      <Button type="button" variant="outline" @click="$emit('close')">
        Cancel
      </Button>
      <Button type="submit" :disabled="deploying || !repository || !deployPath">
        <Loader2 v-if="deploying" class="mr-2 h-4 w-4 animate-spin" />
        <GitBranch v-else class="mr-2 h-4 w-4" />
        Deploy from Git
      </Button>
    </div>
  </form>
</template>
