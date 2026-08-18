<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Bell, ChevronRight, CircleDashed, LogOut, Menu, Moon, Settings, Sun } from '@lucide/vue'
import AppSidebar from '@/components/AppSidebar.vue'
import AppSidebarNav from '@/components/AppSidebarNav.vue'
import Sonner from '@/components/ui/sonner/Sonner.vue'
import Button from '@/components/ui/button/Button.vue'
import Sheet from '@/components/ui/sheet/Sheet.vue'
import SheetContent from '@/components/ui/sheet/SheetContent.vue'
import SheetHeader from '@/components/ui/sheet/SheetHeader.vue'
import SheetTitle from '@/components/ui/sheet/SheetTitle.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import Avatar from '@/components/ui/avatar/Avatar.vue'
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue'
import DropdownMenuTrigger from '@/components/ui/dropdown-menu/DropdownMenuTrigger.vue'
import DropdownMenuContent from '@/components/ui/dropdown-menu/DropdownMenuContent.vue'
import DropdownMenuItem from '@/components/ui/dropdown-menu/DropdownMenuItem.vue'
import DropdownMenuSeparator from '@/components/ui/dropdown-menu/DropdownMenuSeparator.vue'
import DropdownMenuLabel from '@/components/ui/dropdown-menu/DropdownMenuLabel.vue'
import Tooltip from '@/components/ui/tooltip/Tooltip.vue'
import { titleForPath } from '@/composables/navigation'
import { useSidebarStore } from '@/stores/sidebar'
import { useNotificationsStore } from '@/stores/notifications'
import { useSessionStore } from '@/stores/session'
import { cn } from '@/lib/utils'

const route = useRoute()
const router = useRouter()
const colorMode = useColorMode()
const sidebarStore = useSidebarStore()
const notificationsStore = useNotificationsStore()
const sessionStore = useSessionStore()

const mobileOpen = ref(false)

onMounted(() => {
  sidebarStore.hydrate()
})

watch(() => route.path, () => {
  mobileOpen.value = false
})

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  const crumbs: { title: string; to: string }[] = [{ title: 'Dashboard', to: '/' }]
  let acc = ''
  for (const part of parts) {
    acc += `/${part}`
    crumbs.push({ title: titleForPath(acc) ?? part, to: acc })
  }
  return crumbs
})

function toggleDark() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

function initials(name: string): string {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-background text-foreground">
    <!-- Desktop sidebar -->
    <div class="hidden md:block">
      <AppSidebar />
    </div>

    <!-- Mobile drawer -->
    <Sheet v-model:open="mobileOpen" side="left" hide-close>
      <SheetContent side="left" class="w-72 p-0" hide-close>
        <SheetHeader class="h-14 flex-row items-center justify-between space-y-0 border-b px-4">
          <div class="flex items-center gap-2">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <CircleDashed class="h-5 w-5" />
            </span>
            <SheetTitle>MyPanel</SheetTitle>
          </div>
        </SheetHeader>
        <div class="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
          <AppSidebarNav :collapsed="false" @navigate="mobileOpen = false" />
        </div>
      </SheetContent>
    </Sheet>

    <!-- Main area -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Topbar -->
      <header class="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-4">
        <Button variant="ghost" size="icon-sm" class="md:hidden" aria-label="Open navigation menu" @click="mobileOpen = true">
          <Menu class="h-5 w-5" />
        </Button>

        <!-- Breadcrumbs -->
        <nav class="flex min-w-0 items-center gap-1 text-sm" aria-label="Breadcrumb">
          <template v-for="(crumb, i) in breadcrumbs" :key="crumb.to">
            <ChevronRight v-if="i > 0" class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <NuxtLink
              :to="crumb.to"
              :class="cn(
                'max-w-40 truncate hover:text-foreground',
                i === breadcrumbs.length - 1 ? 'font-medium text-foreground' : 'text-muted-foreground',
              )"
            >
              {{ crumb.title }}
            </NuxtLink>
          </template>
        </nav>

        <div class="ml-auto flex items-center gap-1">
          <!-- Theme toggle -->
          <Tooltip :text="colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
            <Button variant="ghost" size="icon-sm" aria-label="Toggle theme" @click="toggleDark">
              <Sun v-if="colorMode.value === 'dark'" class="h-4 w-4" />
              <Moon v-else class="h-4 w-4" />
            </Button>
          </Tooltip>

          <!-- Notifications -->
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Button variant="ghost" size="icon-sm" class="relative" aria-label="Notifications">
                <Bell class="h-4 w-4" />
                <span
                  v-if="notificationsStore.unreadCount > 0"
                  class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground"
                >
                  {{ notificationsStore.unreadCount }}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-80">
              <DropdownMenuLabel class="flex items-center justify-between">
                Notifications
                <Button
                  v-if="notificationsStore.items.length"
                  variant="ghost"
                  size="sm"
                  class="h-6 px-2 text-xs"
                  @click="notificationsStore.markAllRead()"
                >
                  Mark all read
                </Button>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <template v-if="notificationsStore.items.length">
                <DropdownMenuItem
                  v-for="item in notificationsStore.items.slice(0, 5)"
                  :key="item.id"
                  class="items-start gap-2"
                  @select="notificationsStore.markRead(item.id)"
                >
                  <span
                    class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    :class="{
                      'bg-success': item.level === 'success',
                      'bg-destructive': item.level === 'error',
                      'bg-warning': item.level === 'warning',
                      'bg-info': item.level === 'info',
                    }"
                  />
                  <div class="min-w-0">
                    <p class="text-sm font-medium" :class="{ 'text-muted-foreground': item.read }">{{ item.title }}</p>
                    <p class="truncate text-xs text-muted-foreground">{{ item.description }}</p>
                  </div>
                </DropdownMenuItem>
              </template>
              <div v-else class="px-2 py-6 text-center text-sm text-muted-foreground">
                No notifications
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator orientation="vertical" class="mx-1 h-6" />

          <!-- User menu -->
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Button variant="ghost" size="sm" class="gap-2 px-2">
                <Avatar class="h-7 w-7 text-xs" :fallback="initials(sessionStore.user.name)" />
                <span class="hidden text-sm font-medium sm:inline">{{ sessionStore.user.name }}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-56">
              <DropdownMenuLabel>
                <p class="text-sm font-medium">{{ sessionStore.user.name }}</p>
                <p class="text-xs font-normal text-muted-foreground">{{ sessionStore.user.email }}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem @select="router.push('/settings')">
                <Settings class="h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem class="text-destructive focus:text-destructive">
                <LogOut class="h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <!-- Page content -->
      <main class="min-h-0 flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6">
        <slot />
      </main>
    </div>

    <!-- Toasts -->
    <Sonner />
  </div>
</template>
