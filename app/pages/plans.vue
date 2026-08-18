<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import { Plus, Pencil, Trash2, Check, RefreshCw } from '@lucide/vue'
import { usePlans } from '@/composables/useModules'
import { plansService } from '~/services/plans'
import type { HostingPlan } from '~/types/modules'

definePageMeta({ layout: 'default' })

const { plans, users, loading, reload } = usePlans()
const showPlanDialog = ref(false)
const editingPlan = ref<HostingPlan | null>(null)
const planToDelete = ref<HostingPlan | null>(null)
const saving = ref(false)

const emptyForm = {
  name: '',
  description: '',
  storageGB: 5,
  bandwidthGB: 50,
  websiteLimit: 1,
  databaseLimit: 1,
  ftpLimit: 1,
  mailLimit: 5,
  cpuPercent: 25,
  ramMB: 512,
  priceMonthly: 0,
  features: '',
}
const form = ref({ ...emptyForm })

const usersPerPlan = computed(() => {
  const map = new Map<string, number>()
  for (const u of users.value) {
    map.set(u.planId, (map.get(u.planId) ?? 0) + 1)
  }
  return map
})

function openCreate() {
  editingPlan.value = null
  form.value = { ...emptyForm }
  showPlanDialog.value = true
}

function openEdit(plan: HostingPlan) {
  editingPlan.value = plan
  form.value = {
    name: plan.name,
    description: plan.description,
    storageGB: plan.storageGB,
    bandwidthGB: plan.bandwidthGB,
    websiteLimit: plan.websiteLimit,
    databaseLimit: plan.databaseLimit,
    ftpLimit: plan.ftpLimit,
    mailLimit: plan.mailLimit,
    cpuPercent: plan.cpuPercent,
    ramMB: plan.ramMB,
    priceMonthly: plan.priceMonthly,
    features: plan.features.join('\n'),
  }
  showPlanDialog.value = true
}

async function savePlan() {
  if (!form.value.name) {
    toast.error('Plan name is required')
    return
  }
  saving.value = true
  const features = form.value.features.split('\n').map(f => f.trim()).filter(Boolean)
  try {
    if (editingPlan.value) {
      await plansService.updatePlan(editingPlan.value.id, { ...form.value, features })
      toast.success('Plan updated')
    }
    else {
      await plansService.createPlan({ ...form.value, features, active: true })
      toast.success('Plan created')
    }
    showPlanDialog.value = false
    await reload()
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Failed to save plan')
  }
  finally {
    saving.value = false
  }
}

async function confirmDelete() {
  if (!planToDelete.value) return
  try {
    await plansService.deletePlan(planToDelete.value.id)
    toast.success('Plan deleted')
    await reload()
  }
  catch (e) {
    toast.error(e instanceof Error ? e.message : 'Cannot delete plan')
  }
  finally {
    planToDelete.value = null
  }
}

function limitLabel(n: number): string {
  return n === 0 ? 'Unlimited' : String(n)
}
</script>

<template>
  <div>
    <PageHeader title="Plans" description="Hosting plan definitions and resource limits">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" />
          Refresh
        </Button>
        <Button size="sm" @click="openCreate">
          <Plus class="h-4 w-4" />
          Create Plan
        </Button>
      </template>
    </PageHeader>

    <div v-if="loading" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Skeleton v-for="n in 3" :key="n" class="h-80 w-full" />
    </div>

    <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card v-for="plan in plans" :key="plan.id" class="flex flex-col">
        <CardContent class="flex flex-1 flex-col p-5">
          <div class="mb-2 flex items-start justify-between">
            <div>
              <h3 class="text-lg font-semibold">{{ plan.name }}</h3>
              <p class="text-sm text-muted-foreground">{{ plan.description }}</p>
            </div>
            <Badge :variant="plan.active ? 'success' : 'secondary'">{{ plan.active ? 'Active' : 'Disabled' }}</Badge>
          </div>

          <div class="my-4">
            <span class="text-3xl font-bold">${{ plan.priceMonthly }}</span>
            <span class="text-sm text-muted-foreground">/month</span>
          </div>

          <ul class="mb-4 flex-1 space-y-2 text-sm">
            <li class="flex items-center gap-2"><Check class="h-4 w-4 text-success" /> {{ limitLabel(plan.storageGB) }} storage</li>
            <li class="flex items-center gap-2"><Check class="h-4 w-4 text-success" /> {{ limitLabel(plan.bandwidthGB) }} bandwidth</li>
            <li class="flex items-center gap-2"><Check class="h-4 w-4 text-success" /> {{ limitLabel(plan.websiteLimit) }} websites</li>
            <li class="flex items-center gap-2"><Check class="h-4 w-4 text-success" /> {{ limitLabel(plan.databaseLimit) }} databases</li>
            <li class="flex items-center gap-2"><Check class="h-4 w-4 text-success" /> {{ plan.cpuPercent }}% CPU · {{ plan.ramMB }} MB RAM</li>
            <li v-for="f in plan.features" :key="f" class="flex items-center gap-2 text-muted-foreground">
              <Check class="h-4 w-4" /> {{ f }}
            </li>
          </ul>

          <div class="mb-3 text-xs text-muted-foreground">
            {{ usersPerPlan.get(plan.id) ?? 0 }} users on this plan
          </div>

          <div class="flex gap-2">
            <Button variant="outline" size="sm" class="flex-1" @click="openEdit(plan)">
              <Pencil class="h-4 w-4" />
              Edit
            </Button>
            <Button variant="ghost" size="icon-sm" :disabled="(usersPerPlan.get(plan.id) ?? 0) > 0" @click="planToDelete = plan">
              <Trash2 class="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Create/Edit dialog -->
    <Dialog :open="showPlanDialog" @update:open="showPlanDialog = $event">
      <DialogContent class="max-w-lg">
        <DialogHeader>
          <DialogTitle>{{ editingPlan ? 'Edit Plan' : 'Create Plan' }}</DialogTitle>
        </DialogHeader>
        <div class="grid max-h-[60vh] grid-cols-2 gap-4 overflow-y-auto pr-1">
          <div class="col-span-2">
            <Label>Name *</Label>
            <Input v-model="form.name" class="mt-1" />
          </div>
          <div class="col-span-2">
            <Label>Description</Label>
            <Textarea v-model="form.description" rows="2" class="mt-1" />
          </div>
          <div>
            <Label>Storage (GB, 0 = unlimited)</Label>
            <Input v-model.number="form.storageGB" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>Bandwidth (GB, 0 = unlimited)</Label>
            <Input v-model.number="form.bandwidthGB" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>Websites (0 = unlimited)</Label>
            <Input v-model.number="form.websiteLimit" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>Databases (0 = unlimited)</Label>
            <Input v-model.number="form.databaseLimit" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>FTP Accounts (0 = unlimited)</Label>
            <Input v-model.number="form.ftpLimit" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>Mailboxes (0 = unlimited)</Label>
            <Input v-model.number="form.mailLimit" type="number" min="0" class="mt-1" />
          </div>
          <div>
            <Label>CPU %</Label>
            <Input v-model.number="form.cpuPercent" type="number" min="1" max="100" class="mt-1" />
          </div>
          <div>
            <Label>RAM (MB)</Label>
            <Input v-model.number="form.ramMB" type="number" min="128" class="mt-1" />
          </div>
          <div>
            <Label>Price ($/month)</Label>
            <Input v-model.number="form.priceMonthly" type="number" min="0" step="0.5" class="mt-1" />
          </div>
          <div class="col-span-2">
            <Label>Features (one per line)</Label>
            <Textarea v-model="form.features" rows="3" class="mt-1" placeholder="Daily backups&#10;Free SSL" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showPlanDialog = false">Cancel</Button>
          <Button :disabled="saving" @click="savePlan">{{ saving ? 'Saving...' : 'Save Plan' }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <ConfirmDialog
      :open="!!planToDelete"
      title="Delete plan?"
      :description="`Plan ${planToDelete?.name} will be permanently deleted.`"
      confirm-label="Delete"
      @update:open="planToDelete = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
