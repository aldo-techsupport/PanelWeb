<script setup lang="ts">
import { computed } from 'vue'
import { ChevronsLeft, ChevronsRight, CircleDashed } from '@lucide/vue'
import Button from '@/components/ui/button/Button.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Tooltip from '@/components/ui/tooltip/Tooltip.vue'
import AppSidebarNav from '@/components/AppSidebarNav.vue'
import { useSidebarStore } from '@/stores/sidebar'
import { cn } from '@/lib/utils'

const sidebarStore = useSidebarStore()
const collapsed = computed(() => sidebarStore.collapsed)
</script>

<template>
  <aside
    :class="cn(
      'flex h-screen flex-col border-r bg-card transition-[width] duration-200',
      collapsed ? 'w-[68px]' : 'w-60',
    )"
  >
    <!-- Brand -->
    <div :class="cn('flex h-14 shrink-0 items-center border-b px-4', collapsed && 'justify-center px-2')">
      <NuxtLink to="/" class="flex items-center gap-2 overflow-hidden">
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <CircleDashed class="h-5 w-5" />
        </span>
        <span v-if="!collapsed" class="truncate text-base font-semibold tracking-tight">MyPanel</span>
      </NuxtLink>
    </div>

    <!-- Navigation Scroll Area -->
    <div class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
      <AppSidebarNav :collapsed="collapsed" />
    </div>

    <!-- Collapse toggle -->
    <div class="shrink-0 border-t p-2">
      <Tooltip :text="collapsed ? 'Expand sidebar' : 'Collapse sidebar'" side="right">
        <Button
          variant="ghost"
          size="sm"
          :class="cn('w-full justify-start gap-3', collapsed && 'justify-center px-2')"
          @click="sidebarStore.toggleCollapsed()"
        >
          <ChevronsRight v-if="collapsed" class="h-4 w-4" />
          <ChevronsLeft v-else class="h-4 w-4" />
          <span v-if="!collapsed">Collapse</span>
        </Button>
      </Tooltip>
    </div>
  </aside>
</template>
