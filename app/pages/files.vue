<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { FolderOpen } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="File Manager" description="Browse, edit and manage files on your server" />
    <Card class="p-0">
      <EmptyState
        icon="FolderOpen"
        title="File Manager"
        description="Navigate through directories, upload files, change permissions and more."
      >
        <template #action>
          <Button>Browse Files</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
