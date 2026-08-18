<script setup lang="ts">
import { computed } from 'vue'
import { useColorMode } from '#imports'
import { cn } from '@/lib/utils'
import Avatar from '@/components/ui/avatar/Avatar.vue'
import Separator from '@/components/ui/separator/Separator.vue'

const colorMode = useColorMode()
</script>

<template>
  <header class="sticky top-0 z-40 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60 dark:dark:bg-card/75">
    <div class="flex h-14 items-center gap-3 px-6">
      <!-- Mobile hamburger (drawer trigger) -->
      <slot name="menu" />

      <!-- Left actions -->
      <div class="flex flex-1">
        <slot name="left" />
      </div>

      <!-- Right actions -->
      <div class="flex items-center gap-2">
        <slot name="right" />

        <!-- User avatar -->
        <slot name="user" />
      </div>
    </div>
  </header>
</template>
