<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Switch from '@/components/ui/switch/Switch.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import TabsList from '@/components/ui/tabs/TabsList.vue'
import TabsTrigger from '@/components/ui/tabs/TabsTrigger.vue'
import TabsContent from '@/components/ui/tabs/TabsContent.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import PortRuleDialog from '@/components/firewall/PortRuleDialog.vue'
import IpRuleDialog from '@/components/firewall/IpRuleDialog.vue'
import { Shield, RefreshCw, Plus, Trash2, Lock, Network, Activity, AlertTriangle } from '@lucide/vue'
import { useFirewall } from '@/composables/useFirewall'
import type { FirewallRule, AddPortRuleInput, AddIpRuleInput } from '~/types/firewall'

definePageMeta({ layout: 'default' })

const {
  status,
  rules,
  listeningPorts,
  managementPorts,
  loading,
  error,
  refresh,
  setEnabled,
  addPortRule,
  addIpRule,
  removeRule,
  toggleRule,
  reload,
} = useFirewall()

const activeTab = ref('rules')
const showPortDialog = ref(false)
const showIpDialog = ref(false)
const ruleToDelete = ref<FirewallRule | null>(null)
const confirmProtectedDelete = ref(false)
const protectedWarning = ref('')
const reloading = ref(false)

const protectedRules = computed(() => rules.value.filter(r => r.protected))
const portRules = computed(() => rules.value.filter(r => r.type === 'port' && !r.protected))
const ipRules = computed(() => rules.value.filter(r => r.type !== 'port'))

async function handleToggleEnabled(enabled: boolean) {
  const ok = await setEnabled(enabled)
  if (ok) {
    toast.success(enabled ? 'Firewall enabled' : 'Firewall disabled')
  }
}

async function handleAddPort(payload: AddPortRuleInput) {
  showPortDialog.value = false
  const msg = await addPortRule(payload)
  if (msg) toast.success(msg)
  else toast.error('Failed to add port rule')
}

async function handleAddIp(payload: AddIpRuleInput) {
  showIpDialog.value = false
  const msg = await addIpRule(payload)
  if (msg) toast.success(msg)
  else toast.error('Failed to add IP rule')
}

async function handleDelete(rule: FirewallRule) {
  // First attempt — the service returns a warning for protected rules
  const result = await removeRule(rule.id, false)
  if (result.warning && !result.removed) {
    // Requires explicit confirmation for management ports
    protectedWarning.value = result.warning
    ruleToDelete.value = rule
    confirmProtectedDelete.value = true
    return
  }
  if (result.removed) toast.success('Rule removed')
}

async function handleConfirmedDelete() {
  if (!ruleToDelete.value) return
  const result = await removeRule(ruleToDelete.value.id, true)
  confirmProtectedDelete.value = false
  ruleToDelete.value = null
  protectedWarning.value = ''
  if (result.removed) toast.success('Protected rule removed')
  else toast.error(result.warning || 'Failed to remove rule')
}

async function handleToggleRule(rule: FirewallRule) {
  await toggleRule(rule.id)
}

async function handleReload() {
  reloading.value = true
  const msg = await reload()
  reloading.value = false
  if (msg) toast.success(msg)
  else toast.error('Failed to reload firewall')
}
</script>

<template>
  <div>
    <PageHeader title="Firewall" description="Manage firewall rules, ports and IP access">
      <template #actions>
        <Button variant="outline" size="sm" :disabled="reloading" @click="handleReload">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': reloading }" />
          Reload Firewall
        </Button>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" @retry="refresh()" />

    <template v-else>
      <!-- Status Card -->
      <Card class="mb-6">
        <CardContent class="p-5">
          <div v-if="loading" class="flex items-center gap-4">
            <Skeleton class="h-10 w-10 rounded-full" />
            <div class="space-y-2">
              <Skeleton class="h-4 w-40" />
              <Skeleton class="h-3 w-60" />
            </div>
          </div>
          <div v-else-if="status" class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div class="flex items-center gap-4">
              <div
                class="flex h-12 w-12 items-center justify-center rounded-full"
                :class="status.enabled ? 'bg-success/10' : 'bg-destructive/10'"
              >
                <Shield class="h-6 w-6" :class="status.enabled ? 'text-success' : 'text-destructive'" />
              </div>
              <div>
                <p class="text-lg font-semibold">
                  Firewall {{ status.enabled ? 'Active' : 'Inactive' }}
                </p>
                <p class="text-sm text-muted-foreground">
                  Backend: <Badge variant="secondary" class="font-mono">{{ status.backend }}</Badge>
                  · Inbound policy: <Badge variant="secondary">{{ status.defaultInboundPolicy }}</Badge>
                  · {{ status.ruleCount }} rules
                </p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-sm text-muted-foreground">{{ status.enabled ? 'Enabled' : 'Disabled' }}</span>
              <Switch :checked="status.enabled" @update:checked="handleToggleEnabled" />
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Management Ports Warning -->
      <Card v-if="managementPorts && !loading" class="mb-6 border-warning/50">
        <CardContent class="flex items-start gap-3 p-4">
          <Lock class="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <div class="text-sm">
            <p class="font-medium">Protected management access</p>
            <p class="mt-1 text-muted-foreground">
              SSH ({{ managementPorts.sshPort }}), Panel ({{ managementPorts.panelPort }}),
              HTTP ({{ managementPorts.httpPort }}) and HTTPS ({{ managementPorts.httpsPort }})
              are protected. Changes that could lock you out require explicit confirmation.
            </p>
          </div>
        </CardContent>
      </Card>

      <!-- Stats -->
      <div class="mb-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent class="flex items-center justify-between p-5">
            <div>
              <p class="text-sm text-muted-foreground">Total Rules</p>
              <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : rules.length }}</p>
            </div>
            <Shield class="h-8 w-8 text-primary/30" />
          </CardContent>
        </Card>
        <Card>
          <CardContent class="flex items-center justify-between p-5">
            <div>
              <p class="text-sm text-muted-foreground">Listening Ports</p>
              <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : listeningPorts.length }}</p>
            </div>
            <Network class="h-8 w-8 text-primary/30" />
          </CardContent>
        </Card>
        <Card>
          <CardContent class="flex items-center justify-between p-5">
            <div>
              <p class="text-sm text-muted-foreground">Active Rules</p>
              <p class="mt-1 text-2xl font-semibold">{{ loading ? '—' : rules.filter(r => r.active).length }}</p>
            </div>
            <Activity class="h-8 w-8 text-primary/30" />
          </CardContent>
        </Card>
      </div>

      <Tabs v-model="activeTab">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="rules">Rules</TabsTrigger>
            <TabsTrigger value="ports">Listening Ports</TabsTrigger>
          </TabsList>
          <div class="flex gap-2">
            <Button size="sm" @click="showPortDialog = true">
              <Plus class="h-4 w-4" />
              Port Rule
            </Button>
            <Button size="sm" variant="outline" @click="showIpDialog = true">
              <Plus class="h-4 w-4" />
              IP Rule
            </Button>
          </div>
        </div>

        <!-- Rules Tab -->
        <TabsContent value="rules" class="mt-4">
          <div v-if="loading" class="space-y-2">
            <Skeleton v-for="n in 6" :key="n" class="h-12 w-full" />
          </div>

          <Card v-else-if="rules.length === 0">
            <EmptyState title="No firewall rules" description="Add a port or IP rule to get started.">
              <template #action>
                <Button @click="showPortDialog = true">
                  <Plus class="h-4 w-4" />
                  Add Port Rule
                </Button>
              </template>
            </EmptyState>
          </Card>

          <Card v-else>
            <CardContent class="overflow-x-auto p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead class="hidden md:table-cell">Destination</TableHead>
                    <TableHead>Port</TableHead>
                    <TableHead class="hidden md:table-cell">Protocol</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead class="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <tr v-for="rule in rules" :key="rule.id" class="transition-colors hover:bg-muted/50">
                    <TableCell>
                      <Badge variant="secondary" class="uppercase">{{ rule.type }}</Badge>
                    </TableCell>
                    <TableCell class="font-mono text-sm">{{ rule.source }}</TableCell>
                    <TableCell class="hidden font-mono text-sm md:table-cell">{{ rule.destination }}</TableCell>
                    <TableCell class="font-mono text-sm">
                      <template v-if="rule.port">
                        {{ rule.port }}{{ rule.portEnd ? `-${rule.portEnd}` : '' }}
                      </template>
                      <span v-else class="text-muted-foreground">—</span>
                    </TableCell>
                    <TableCell class="hidden font-mono text-sm uppercase md:table-cell">
                      {{ rule.protocol ?? '—' }}
                    </TableCell>
                    <TableCell>
                      <Badge :variant="rule.action === 'allow' ? 'success' : 'destructive'">
                        {{ rule.action.toUpperCase() }}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div class="flex items-center gap-2">
                        <Badge :variant="rule.active ? 'success' : 'secondary'" class="text-xs">
                          {{ rule.active ? 'Active' : 'Inactive' }}
                        </Badge>
                        <Lock v-if="rule.protected" class="h-3.5 w-3.5 text-warning" title="Protected management rule" />
                      </div>
                    </TableCell>
                    <TableCell class="text-right">
                      <div class="flex justify-end gap-1">
                        <Button variant="ghost" size="icon-sm" :title="rule.active ? 'Disable rule' : 'Enable rule'" @click="handleToggleRule(rule)">
                          <Activity class="h-4 w-4" :class="rule.active ? 'text-success' : 'text-muted-foreground'" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          :disabled="rule.protected && !confirmProtectedDelete"
                          @click="handleDelete(rule)"
                        >
                          <Trash2 class="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </tr>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <!-- Listening Ports Tab -->
        <TabsContent value="ports" class="mt-4">
          <div v-if="loading" class="space-y-2">
            <Skeleton v-for="n in 6" :key="n" class="h-12 w-full" />
          </div>

          <Card v-else>
            <CardContent class="overflow-x-auto p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Port</TableHead>
                    <TableHead>Protocol</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Process</TableHead>
                    <TableHead>PID</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <tr v-for="lp in listeningPorts" :key="`${lp.protocol}-${lp.port}`" class="transition-colors hover:bg-muted/50">
                    <TableCell class="font-mono font-medium">{{ lp.port }}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" class="uppercase">{{ lp.protocol }}</Badge>
                    </TableCell>
                    <TableCell class="font-mono text-sm">{{ lp.address }}</TableCell>
                    <TableCell class="font-mono text-sm">{{ lp.process }}</TableCell>
                    <TableCell class="font-mono text-sm text-muted-foreground">{{ lp.pid }}</TableCell>
                  </tr>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </template>

    <!-- Dialogs -->
    <PortRuleDialog
      :open="showPortDialog"
      :management-ports="managementPorts"
      @update:open="showPortDialog = $event"
      @submit="handleAddPort"
    />

    <IpRuleDialog
      :open="showIpDialog"
      @update:open="showIpDialog = $event"
      @submit="handleAddIp"
    />

    <ConfirmDialog
      :open="confirmProtectedDelete"
      title="Remove protected rule?"
      :description="protectedWarning || 'This rule protects management access. Removing it may lock you out of the server.'"
      confirm-label="Remove Anyway"
      @update:open="confirmProtectedDelete = $event"
      @confirm="handleConfirmedDelete"
    />
  </div>
</template>
