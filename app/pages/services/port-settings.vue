<script setup lang="ts">
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import ServicePortSettings from '@/components/services/ServicePortSettings.vue'

definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="space-y-4">
    <PageHeader title="Service Ports" description="Configure custom ports for installed services">
      <template #actions>
        <!-- Reload button would go here -->
      </template>
    </PageHeader>

    <Card>
      <ServicePortSettings />
    </Card>

    <Card>
      <!-- Integration notice with Firewall Manager -->
      <CardContent class="p-5">
        <p class="text-sm text-muted-foreground">
          When you change a service port and enable "Update firewall rules automatically", 
          the new port will be allowed in the firewall. The existing rule on the old port 
          will remain unless manually removed. Review your firewall rules at 
          <NuxtLink to="/firewall" class="font-mono underline hover:no-underline">/firewall</NuxtLink>.
        </p>
      </CardContent>
    </Card>
  </div>
</template>
