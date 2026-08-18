<script setup lang="ts">
import { ref } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogContent from '@/components/ui/dialog/DialogContent.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/components/ui/dialog/DialogTitle.vue'
import DialogDescription from '@/components/ui/dialog/DialogDescription.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import TabsList from '@/components/ui/tabs/TabsList.vue'
import TabsTrigger from '@/components/ui/tabs/TabsTrigger.vue'
import TabsContent from '@/components/ui/tabs/TabsContent.vue'
import CreateSiteForm from './CreateSiteForm.vue'
import OneClickDeploy from './OneClickDeploy.vue'
import GitDeployForm from './GitDeployForm.vue'
import BatchSiteForm from './BatchSiteForm.vue'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), { open: false })
const emit = defineEmits<{ 'update:open': [value: boolean]; created: [] }>()

const activeTab = ref('create')

function close() {
  emit('update:open', false)
}

function handleCreated() {
  emit('created')
  close()
}
</script>

<template>
  <Dialog :open="props.open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
      <DialogHeader class="shrink-0">
        <DialogTitle>Add Site</DialogTitle>
        <DialogDescription>Configure a new website on this server</DialogDescription>
      </DialogHeader>

      <Tabs v-model="activeTab" class="flex-1 min-h-0 flex flex-col">
        <TabsList class="shrink-0 grid w-full grid-cols-4">
          <TabsTrigger value="create">Create Site</TabsTrigger>
          <TabsTrigger value="oneclick">One-click Deploy</TabsTrigger>
          <TabsTrigger value="git">Create for Git</TabsTrigger>
          <TabsTrigger value="batch">Batch Create</TabsTrigger>
        </TabsList>

        <TabsContent value="create" class="flex-1 min-h-0 overflow-y-auto mt-4">
          <CreateSiteForm @created="handleCreated" />
        </TabsContent>

        <TabsContent value="oneclick" class="flex-1 min-h-0 overflow-y-auto mt-4">
          <OneClickDeploy @created="handleCreated" />
        </TabsContent>

        <TabsContent value="git" class="flex-1 min-h-0 overflow-y-auto mt-4">
          <GitDeployForm @created="handleCreated" />
        </TabsContent>

        <TabsContent value="batch" class="flex-1 min-h-0 overflow-y-auto mt-4">
          <BatchSiteForm @created="handleCreated" />
        </TabsContent>
      </Tabs>
    </DialogContent>
  </Dialog>
</template>
