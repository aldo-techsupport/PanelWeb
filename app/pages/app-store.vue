<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { Store } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="App Store" description="Install popular apps and frameworks with one click" />
    <Card class="p-0">
      <EmptyState
        icon="Store"
        title="App Store"
        description="Browse available applications like WordPress, Laravel, Docker apps, and more."
      >
        <template #action>
          <Button>Browse Apps</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
