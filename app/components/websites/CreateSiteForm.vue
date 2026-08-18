<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Label from '@/components/ui/label/Label.vue'
import Select from '@/components/ui/select/Select.vue'
import SelectTrigger from '@/components/ui/select/SelectTrigger.vue'
import SelectContent from '@/components/ui/select/SelectContent.vue'
import SelectItem from '@/components/ui/select/SelectItem.vue'
import SelectValue from '@/components/ui/select/SelectValue.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Alert from '@/components/ui/alert/Alert.vue'
import AlertDescription from '@/components/ui/alert/AlertDescription.vue'
import AlertTitle from '@/components/ui/alert/AlertTitle.vue'
import { Loader2, ChevronDown, Globe, Database, Lock, FileCog, Gauge } from '@lucide/vue'
import { websitesService } from '~/services/websites'
import type { CreateWebsiteInput, SiteCategory, WebServerKind } from '~/types'

const emit = defineEmits<{ created: [] }>()

// Form state
const domains = ref('')
const description = ref('')
const rootPath = ref('')
const webServer = ref<WebServerKind>('nginx')
const phpVersion = ref('8.3')
const category = ref<SiteCategory>('default')

// FTP settings
const createFTP = ref(false)
const ftpUsername = ref('')
const ftpPassword = ref('')

// Database settings
const createDatabase = ref(true)
const dbEngine = ref<'mysql' | 'mariadb' | 'postgresql'>('mysql')
const dbName = ref('')
const dbUser = ref('')
const dbPassword = ref('')
const dbHost = ref('localhost')
const dbPort = ref(3306)
const createAutoUser = ref(true)

// SSL settings
const enableSSL = ref(true)
const sslEmail = ref('')
const sslAutoRenew = ref(true)
const sslRedirect = ref(true)
const sslH2 = ref(true)
const sslHSTS = ref(false)
const sslOCSP = ref(true)

// Advanced settings
const advancedOpen = ref(false)
const indexFile = ref('index.php index.html index.htm')
const directoryListing = ref(false)
const accessLog = ref(true)
const errorLog = ref(true)
const logRetentionDays = ref(30)
const gzipEnabled = ref(true)
const brotliEnabled = ref(false)
const websocketEnabled = ref(false)
const http2Enabled = ref(true)
const http3Enabled = ref(false)

// Resource limits
const resourceLimitsEnabled = ref(false)
const cpuLimit = ref(50)
const memoryLimit = ref(256)
const bandwidthLimit = ref(10)
const storageLimit = ref(5)

const submitting = ref(false)

const domainLines = computed(() => 
  domains.value.split('\n').map(d => d.trim()).filter(d => d.length > 0)
)

const validationErrors = computed(() => {
  const errors: string[] = []
  
  if (domainLines.value.length === 0) {
    errors.push('At least one domain is required')
  }
  
  for (const domain of domainLines.value) {
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)+(:\d+)?$/.test(domain)) {
      errors.push(`Invalid domain format: ${domain}`)
    }
  }
  
  if (!rootPath.value.trim()) {
    errors.push('Website path is required')
  }
  
  if (createDatabase.value && !dbName.value.trim()) {
    errors.push('Database name is required')
  }
  
  if (enableSSL.value && !sslEmail.value.includes('@')) {
    errors.push('Valid email is required for SSL certificate')
  }
  
  return errors
})

function generateRootPath() {
  const primaryDomain = domainLines.value[0] || 'example.com'
  rootPath.value = `/www/wwwroot/${primaryDomain.replace(/[^a-z0-9]/gi, '-')}`
}

function generateDbName() {
  const primaryDomain = domainLines.value[0] || 'example'
  dbName.value = primaryDomain.replace(/\./g, '_').replace(/[^a-zA-Z0-9_]/g, '')
}

function generateDbUser() {
  const primaryDomain = domainLines.value[0] || 'example'
  dbUser.value = `${primaryDomain.split('.')[0]}_usr`
}

function generatePassword(length = 16): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

function generateFtpPassword() {
  ftpPassword.value = generatePassword()
}

function generateDbPassword() {
  dbPassword.value = generatePassword()
}

async function submit() {
  if (validationErrors.value.length > 0) {
    toast.error('Please fix validation errors', {
      description: validationErrors.value.join('\n'),
    })
    return
  }

  submitting.value = true
  try {
    const input: CreateWebsiteInput = {
      domains: domainLines.value,
      description: description.value,
      rootPath: rootPath.value,
      webServer: webServer.value,
      phpVersion: phpVersion.value,
      category: category.value,
      ssl: {
        enabled: enableSSL.value,
        provider: 'letsencrypt',
        email: sslEmail.value,
        autoRenew: sslAutoRenew.value,
        httpToHttpsRedirect: sslRedirect.value,
        h2: sslH2.value,
        hsts: sslHSTS.value,
        ocspStapling: sslOCSP.value,
      },
      database: {
        create: createDatabase.value,
        engine: dbEngine.value,
        name: dbName.value,
        user: dbUser.value,
        password: dbPassword.value,
        host: dbHost.value,
        port: dbPort.value,
        createAutoUser: createAutoUser.value,
      },
      ftp: {
        create: createFTP.value,
        username: ftpUsername.value,
        password: ftpPassword.value,
      },
      advanced: {
        index: indexFile.value,
        directoryListing: directoryListing.value,
        accessLog: accessLog.value,
        errorLog: errorLog.value,
        logRetentionDays: logRetentionDays.value,
        gzip: gzipEnabled.value,
        brotli: brotliEnabled.value,
        websocket: websocketEnabled.value,
        http2: http2Enabled.value,
        http3: http3Enabled.value,
        customHeaders: {},
        antiHotlink: false,
      },
      resourceLimits: resourceLimitsEnabled.value ? {
        cpuPercent: cpuLimit.value,
        memoryMB: memoryLimit.value,
        bandwidthGB: bandwidthLimit.value,
        storageGB: storageLimit.value,
      } : undefined,
    }

    await websitesService.create(input)
    toast.success('Website created successfully')
    emit('created')
  }
  catch (e) {
    toast.error('Failed to create website', {
      description: e instanceof Error ? e.message : 'Unknown error',
    })
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="submit">
    <!-- Domain Names -->
    <div>
      <Label class="mb-2 flex items-center gap-2">
        <Globe class="h-4 w-4" />
        Domain Names
        <span class="text-red-500">*</span>
      </Label>
      <Textarea
        v-model="domains"
        placeholder="example.com&#10;www.example.com&#10;api.example.com"
        rows="4"
        class="font-mono"
      />
      <p class="mt-1 text-xs text-muted-foreground">
        Enter one domain per line. Supports subdomains and wildcards (*.example.com)
      </p>
    </div>

    <!-- Description -->
    <div>
      <Label>Description</Label>
      <Textarea
        v-model="description"
        placeholder="Optional description for this website..."
        rows="2"
      />
    </div>

    <!-- Website Path -->
    <div>
      <Label class="mb-2 flex items-center gap-2">
        <FileCog class="h-4 w-4" />
        Website Path
        <span class="text-red-500">*</span>
      </Label>
      <div class="flex gap-2">
        <Input
          v-model="rootPath"
          placeholder="/www/wwwroot/example.com"
          class="font-mono"
        />
        <Button type="button" variant="outline" size="sm" @click="generateRootPath">
          Auto Generate
        </Button>
      </div>
    </div>

    <Separator />

    <!-- Web Server & PHP -->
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
            <SelectItem value="8.5">PHP 8.5</SelectItem>
            <SelectItem value="8.4">PHP 8.4</SelectItem>
            <SelectItem value="8.3">PHP 8.3</SelectItem>
            <SelectItem value="8.2">PHP 8.2</SelectItem>
            <SelectItem value="8.1">PHP 8.1</SelectItem>
            <SelectItem value="8.0">PHP 8.0</SelectItem>
            <SelectItem value="7.4">PHP 7.4</SelectItem>
            <SelectItem value="none">No PHP</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <!-- Site Category -->
    <div>
      <Label>Site Category</Label>
      <Select v-model="category">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default</SelectItem>
          <SelectItem value="wordpress">WordPress</SelectItem>
          <SelectItem value="laravel">Laravel</SelectItem>
          <SelectItem value="nodejs">Node.js</SelectItem>
          <SelectItem value="nuxt">Nuxt</SelectItem>
          <SelectItem value="nextjs">Next.js</SelectItem>
          <SelectItem value="static">Static</SelectItem>
          <SelectItem value="api">API</SelectItem>
          <SelectItem value="other">Other</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <Separator />

    <!-- FTP Section -->
    <div>
      <div class="mb-3 flex items-center justify-between">
        <Label class="flex items-center gap-2">
          <Lock class="h-4 w-4" />
          FTP Account
        </Label>
        <Switch v-model="createFTP" />
      </div>

      <div v-if="createFTP" class="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Username</Label>
          <Input v-model="ftpUsername" placeholder="ftp_username" />
        </div>
        <div>
          <Label>Password</Label>
          <div class="flex gap-2">
            <Input v-model="ftpPassword" type="password" placeholder="••••••••" />
            <Button type="button" variant="outline" size="sm" @click="generateFtpPassword">
              Generate
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Database Section -->
    <div>
      <div class="mb-3 flex items-center justify-between">
        <Label class="flex items-center gap-2">
          <Database class="h-4 w-4" />
          Database
        </Label>
        <Switch v-model="createDatabase" />
      </div>

      <div v-if="createDatabase" class="space-y-4">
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
                <SelectItem value="postgresql">PostgreSQL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Database Name</Label>
            <div class="flex gap-2">
              <Input v-model="dbName" placeholder="example_db" class="font-mono" />
              <Button type="button" variant="outline" size="sm" @click="generateDbName">
                Auto
              </Button>
            </div>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Database Username</Label>
            <div class="flex gap-2">
              <Input v-model="dbUser" placeholder="db_user" class="font-mono" />
              <Button type="button" variant="outline" size="sm" @click="generateDbUser">
                Auto
              </Button>
            </div>
          </div>

          <div>
            <Label>Password</Label>
            <div class="flex gap-2">
              <Input v-model="dbPassword" type="password" placeholder="••••••••" />
              <Button type="button" variant="outline" size="sm" @click="generateDbPassword">
                Generate
              </Button>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <Checkbox v-model="createAutoUser" />
          <Label class="text-sm">Create database user automatically</Label>
        </div>
      </div>
    </div>

    <Separator />

    <!-- SSL Section -->
    <div>
      <div class="mb-3 flex items-center justify-between">
        <Label class="flex items-center gap-2">
          <Lock class="h-4 w-4" />
          SSL Certificate
        </Label>
        <Switch v-model="enableSSL" />
      </div>

      <div v-if="enableSSL" class="space-y-4">
        <Alert>
          <AlertTitle>Let's Encrypt</AlertTitle>
          <AlertDescription>
            Free SSL certificate that automatically renews every 90 days
          </AlertDescription>
        </Alert>

        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Email for Certificate</Label>
            <Input v-model="sslEmail" placeholder="admin@example.com" />
          </div>

          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <Checkbox v-model="sslAutoRenew" />
              <Label class="text-sm">Enable automatic renewal</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="sslRedirect" />
              <Label class="text-sm">Redirect HTTP → HTTPS</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="sslH2" />
              <Label class="text-sm">Enable HTTP/2</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="sslHSTS" />
              <Label class="text-sm">Enable HSTS</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="sslOCSP" />
              <Label class="text-sm">Enable OCSP Stapling</Label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Advanced Settings -->
    <div class="rounded-md border">
      <button
        type="button"
        class="flex w-full items-center justify-between p-3 hover:bg-accent"
        @click="advancedOpen = !advancedOpen"
      >
        <span class="flex items-center gap-2 font-medium">
          <Gauge class="h-4 w-4" />
          Advanced Settings
        </span>
        <ChevronDown class="h-4 w-4 transition-transform" :class="{ 'rotate-180': advancedOpen }" />
      </button>

      <div v-if="advancedOpen" class="space-y-4 border-t p-4">
        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Default Index Files</Label>
            <Input v-model="indexFile" placeholder="index.php index.html" class="font-mono text-sm" />
          </div>

          <div>
            <Label>Log Retention (days)</Label>
            <Input v-model.number="logRetentionDays" type="number" min="1" />
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <Checkbox v-model="directoryListing" />
              <Label class="text-sm">Enable Directory Listing</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="accessLog" />
              <Label class="text-sm">Enable Access Log</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="errorLog" />
              <Label class="text-sm">Enable Error Log</Label>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <Checkbox v-model="gzipEnabled" />
              <Label class="text-sm">Enable Gzip Compression</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="brotliEnabled" />
              <Label class="text-sm">Enable Brotli Compression</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="websocketEnabled" />
              <Label class="text-sm">Enable WebSocket Support</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="http2Enabled" />
              <Label class="text-sm">Enable HTTP/2</Label>
            </div>
            <div class="flex items-center gap-2">
              <Checkbox v-model="http3Enabled" />
              <Label class="text-sm">Enable HTTP/3 (QUIC)</Label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Resource Limits -->
    <div>
      <div class="mb-3 flex items-center justify-between">
        <Label class="flex items-center gap-2">
          <Gauge class="h-4 w-4" />
          Resource Limits (Optional)
        </Label>
        <Switch v-model="resourceLimitsEnabled" />
      </div>

      <div v-if="resourceLimitsEnabled" class="grid gap-4 md:grid-cols-2">
        <div>
          <Label>CPU Limit (%)</Label>
          <Input v-model.number="cpuLimit" type="number" min="1" max="100" />
        </div>
        <div>
          <Label>Memory Limit (MB)</Label>
          <Input v-model.number="memoryLimit" type="number" min="64" max="8192" />
        </div>
        <div>
          <Label>Bandwidth Limit (GB/month)</Label>
          <Input v-model.number="bandwidthLimit" type="number" min="1" />
        </div>
        <div>
          <Label>Storage Limit (GB)</Label>
          <Input v-model.number="storageLimit" type="number" min="1" />
        </div>
      </div>
    </div>

    <!-- Validation Errors -->
    <Alert v-if="validationErrors.length > 0" variant="destructive">
      <AlertTitle>Validation Errors</AlertTitle>
      <AlertDescription>
        <ul class="list-disc pl-4">
          <li v-for="error in validationErrors" :key="error">{{ error }}</li>
        </ul>
      </AlertDescription>
    </Alert>

    <!-- Submit Buttons -->
    <div class="flex justify-end gap-2 border-t pt-4">
      <Button type="button" variant="outline" @click="$emit('close')">
        Cancel
      </Button>
      <Button type="submit" :disabled="submitting || validationErrors.length > 0">
        <Loader2 v-if="submitting" class="mr-2 h-4 w-4 animate-spin" />
        Create Website
      </Button>
    </div>
  </form>
</template>
