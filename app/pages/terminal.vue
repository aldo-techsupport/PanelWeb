<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import { TerminalSquare } from '@lucide/vue'
definePageMeta({ layout: 'default' })
</script>

<template>
  <div>
    <PageHeader title="Terminal" description="Web-based SSH terminal to manage your server" />
    <Card class="p-0">
      <EmptyState
        icon="TerminalSquare"
        title="Terminal Access"
        description="Open a terminal session to execute commands on the server."
      >
        <template #action>
          <Button>Open Terminal</Button>
        </template>
      </EmptyState>
    </Card>
  </div>
</template>
