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
import Badge from '@/components/ui/badge/Badge.vue'
import { Plus, Trash2, Play, CalendarClock } from '@lucide/vue'
import { toast } from 'vue-sonner'

const props = defineProps<{ site: Website }>()

const cronJobs = ref([
  { id: 1, schedule: '*/15 * * * *', command: `php ${props.site.rootPath}/wp-cron.php`, enabled: true, lastRun: '9m ago' },
])

const form = ref({ schedule: '', command: '' })

function addCron() {
  if (!form.value.schedule || !form.value.command) {
    toast.error('Please fill in schedule and command')
    return
  }
  cronJobs.value.unshift({
    id: Date.now(),
    schedule: form.value.schedule,
    command: form.value.command,
    enabled: true,
    lastRun: 'never',
  })
  toast.success('Cron job added')
  form.value = { schedule: '', command: '' }
}

function removeCron(id: number) {
  cronJobs.value = cronJobs.value.filter(c => c.id !== id)
  toast.success('Cron job removed')
}
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-3">
    <!-- Add cron form -->
    <Card>
      <CardHeader>
        <CardTitle>Add Cron Job</CardTitle>
      </CardHeader>
      <CardContent>
        <form class="grid gap-3" @submit.prevent="addCron">
          <div class="grid gap-2">
            <Label for="schedule">Schedule (cron expression)</Label>
            <Input id="schedule" v-model="form.schedule" placeholder="*/5 * * * *" />
          </div>
          <div class="grid gap-2">
            <Label for="command">Command</Label>
            <Input id="command" v-model="form.command" :placeholder="`php ${site.rootPath}/artisan …`" />
          </div>
          <Button type="submit">
            <Plus class="h-4 w-4" />
            Add Cron Job
          </Button>
        </form>
      </CardContent>
    </Card>

    <!-- Cron list -->
    <Card class="lg:col-span-2">
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <CalendarClock class="h-4 w-4 text-primary" />
          Scheduled Jobs
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div v-if="cronJobs.length === 0" class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
          No cron jobs for this website.
        </div>
        <div v-for="job in cronJobs" :key="job.id" class="border-b py-3 last:border-b-0">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <Badge variant="outline" class="font-mono">{{ job.schedule }}</Badge>
                <Badge v-if="job.enabled" variant="success">Enabled</Badge>
                <Badge v-else variant="muted">Disabled</Badge>
              </div>
              <code class="mt-1 block truncate font-mono text-xs text-muted-foreground">{{ job.command }}</code>
              <p class="mt-1 text-xs text-muted-foreground">Last run: {{ job.lastRun }}</p>
            </div>
            <div class="flex shrink-0 gap-1">
              <Button variant="ghost" size="icon-sm">
                <Play class="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon-sm" @click="removeCron(job.id)">
                <Trash2 class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
