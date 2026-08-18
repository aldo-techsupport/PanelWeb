<script setup lang="ts">
import { useRoute } from 'vue-router'
import { navGroups, isActiveRoute } from '@/composables/navigation'
import { cn } from '@/lib/utils'

interface Props {
  collapsed?: boolean
}

withDefaults(defineProps<Props>(), { collapsed: false })

const emit = defineEmits<{ navigate: [to: string] }>()
const route = useRoute()
</script>

<template>
  <nav class="flex flex-col gap-4 p-3">
    <div v-for="group in navGroups" :key="group.label">
      <p
        v-if="!collapsed"
        class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70"
      >
        {{ group.label }}
      </p>
      <ul class="space-y-0.5">
        <li v-for="item in group.items" :key="item.to">
          <NuxtLink
            :to="item.to"
            :title="collapsed ? item.title : undefined"
            :class="cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              collapsed && 'justify-center px-2',
              isActiveRoute(route.path, item.to)
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
            )"
            @click="emit('navigate', item.to)"
          >
            <component :is="item.icon" class="h-4 w-4 shrink-0" />
            <span v-if="!collapsed" class="truncate">{{ item.title }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
