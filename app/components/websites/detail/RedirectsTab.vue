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
import Badge from '@/components/ui/badge/Badge.vue'
import { ArrowRight, Plus, Trash2, CornerDownRight } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps<{ site: Website }>()

const redirects = ref([
  { id: 1, from: '/old-blog', to: '/blog', type: '301', enabled: true },
  { id: 2, from: '/contact.html', to: '/contact', type: '301', enabled: true },
])

const form = ref({ from: '', to: '', type: '301' })

function addRedirect() {
  if (!form.value.from || !form.value.to) {
    toast.error('Please fill in both source and destination')
    return
  }
  redirects.value.unshift({
    id: Date.now(),
    from: form.value.from,
    to: form.value.to,
    type: form.value.type,
    enabled: true,
  })
  toast.success('Redirect added')
  form.value = { from: '', to: '', type: '301' }
}

function removeRedirect(id: number) {
  redirects.value = redirects.value.filter(r => r.id !== id)
  toast.success('Redirect removed')
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-3">
    <!-- Add redirect form -->
    <Card>
      <CardHeader>
        <CardTitle>Add Redirect</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="grid gap-3" @submit.prevent="addRedirect">
          <div class="grid gap-2">
            <Label for="from">Source Path</Label>
            <Input id="from" v-model="form.from" placeholder="/old-page" />
          </div>
          <div class="grid gap-2">
            <Label for="to">Destination</Label>
            <Input id="to" v-model="form.to" placeholder="/new-page" />
          </div>
          <div class="grid gap-2">
            <Label>Type</Label>
            <Select v-model="form.type">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="301">301 (Permanent)</SelectItem>
                <SelectItem value="302">302 (Temporary)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit">
            <Plus class="h-4 w-4" />
            Add Redirect
          </Button>
        </form>
      </CardContent>
    </Card>

    <!-- Redirects list -->
    <Card class="lg:col-span-2">
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <CornerDownRight class="h-4 w-4 text-primary" />
          Active Redirects
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div v-if="redirects.length === 0" class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
          No redirects configured.
        </div>
        <div v-for="redirect in redirects" :key="redirect.id" class="flex items-center justify-between border-b py-3 last:border-b-0">
          <div class="flex items-center gap-2 text-sm">
            <code class="rounded bg-muted px-2 py-0.5 text-xs">{{ redirect.from }}</code>
            <ArrowRight class="h-3 w-3 text-muted-foreground" />
            <code class="rounded bg-muted px-2 py-0.5 text-xs">{{ redirect.to }}</code>
          </div>
          <div class="flex items-center gap-2">
            <Badge :variant="redirect.type === '301' ? 'success' : 'info'">{{ redirect.type }}</Badge>
            <Button variant="ghost" size="icon-sm" @click="removeRedirect(redirect.id)">
              <Trash2 class="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
