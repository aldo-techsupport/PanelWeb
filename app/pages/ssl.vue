<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Table from '@/components/ui/table/Table.vue'
import TableHeader from '@/components/ui/table/TableHeader.vue'
import TableBody from '@/components/ui/table/TableBody.vue'
import TableRow from '@/components/ui/table/TableRow.vue'
import TableHead from '@/components/ui/table/TableHead.vue'
import TableCell from '@/components/ui/table/TableCell.vue'
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue'
import DropdownMenuTrigger from '@/components/ui/dropdown-menu/DropdownMenuTrigger.vue'
import DropdownMenuContent from '@/components/ui/dropdown-menu/DropdownMenuContent.vue'
import DropdownMenuItem from '@/components/ui/dropdown-menu/DropdownMenuItem.vue'
import DropdownMenuSeparator from '@/components/ui/dropdown-menu/DropdownMenuSeparator.vue'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import ErrorState from '@/components/shared/ErrorState.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import IssueCertificateDialog from '@/components/ssl/IssueCertificateDialog.vue'
import CertificateDetails from '@/components/ssl/CertificateDetails.vue'
import RenewCertificateDialog from '@/components/ssl/RenewCertificateDialog.vue'
import RevokeCertificateDialog from '@/components/ssl/RevokeCertificateDialog.vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'
import { ShieldCheck, Plus, RefreshCw, MoreHorizontal, Eye, RotateCw, Ban, AlertTriangle } from '@lucide/vue'
import { useSSL } from '@/composables/useSSL'
import type { SslCertificate } from '~/types'
import { formatBytes } from '~/lib/format'

definePageMeta({ layout: 'default' })

const { certificates, stats, loading, error, reload, renew, revoke } = useSSL()

const showIssueDialog = ref(false)
const showDetails = ref<SslCertificate | null>(null)
const showRenewDialog = ref<SslCertificate | null>(null)
const showRevokeDialog = ref<SslCertificate | null>(null)

function getDaysRemaining(cert: SslCertificate): number {
  const expires = new Date(cert.validUntil).getTime()
  const now = Date.now()
  return Math.ceil((expires - now) / (1000 * 60 * 60 * 24))
}

function getStatusVariant(cert: SslCertificate): 'success' | 'warning' | 'destructive' | 'muted' | 'secondary' {
  const days = getDaysRemaining(cert)
  if (cert.status === 'expired') return 'destructive'
  if (days <= 7) return 'destructive'
  if (days <= 30) return 'warning'
  return 'success'
}

async function handleRenew(cert: SslCertificate) {
  await renew(cert.id)
  showRenewDialog.value = null
}

async function handleRevoke(cert: SslCertificate) {
  await revoke(cert.id)
  showRevokeDialog.value = null
}
</script>

<template>
  <div>
    <PageHeader title="SSL Certificates" description="Manage SSL/TLS certificates for your websites">
      <template #actions>
        <Button variant="outline" size="sm" @click="reload()">
          <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': loading }" />
          Refresh
        </Button>
        <Button @click="showIssueDialog = true">
          <Plus class="h-4 w-4" />
          Issue Certificate
        </Button>
      </template>
    </PageHeader>

    <!-- Stats Cards -->
    <div class="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Total Certificates</p>
            <ShieldCheck class="h-4 w-4 text-primary" />
          </div>
          <p class="mt-2 text-2xl font-semibold">{{ stats.total }}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Active</p>
            <ShieldCheck class="h-4 w-4 text-success" />
          </div>
          <p class="mt-2 text-2xl font-semibold text-success">{{ stats.active }}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Expiring Soon</p>
            <AlertTriangle class="h-4 w-4 text-warning" />
          </div>
          <p class="mt-2 text-2xl font-semibold text-warning">{{ stats.expiring }}</p>
          <p v-if="stats.expiring > 0" class="mt-1 text-xs text-warning">
            {{ stats.expiring }} certificate(s) will expire within 30 days
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Expired</p>
            <AlertTriangle class="h-4 w-4 text-destructive" />
          </div>
          <p class="mt-2 text-2xl font-semibold text-destructive">{{ stats.expired }}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent class="p-5">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">Auto Renewal</p>
            <RotateCw class="h-4 w-4 text-info" />
          </div>
          <p class="mt-2 text-2xl font-semibold">{{ stats.autoRenewalEnabled }}</p>
        </CardContent>
      </Card>
    </div>

    <ErrorState v-if="error" :message="error" @retry="reload()" />

    <div v-else-if="loading" class="space-y-2">
      <Skeleton v-for="n in 4" :key="n" class="h-14 w-full" />
    </div>

    <Card v-else-if="certificates.length === 0">
      <EmptyState
        title="No SSL certificates"
        description="Issue your first SSL certificate to secure your websites."
      >
        <template #action>
          <Button @click="showIssueDialog = true">
            <Plus class="h-4 w-4" />
            Issue Certificate
          </Button>
        </template>
      </EmptyState>
    </Card>

    <Card v-else>
      <CardContent class="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Domain</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="hidden md:table-cell">Issued</TableHead>
              <TableHead class="hidden md:table-cell">Expiration</TableHead>
              <TableHead class="hidden lg:table-cell">Days Left</TableHead>
              <TableHead class="hidden lg:table-cell">Auto Renewal</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <tr v-for="cert in certificates" :key="cert.id" class="hover:bg-muted/50 transition-colors">
              <TableCell class="font-medium">
                <div>
                  <p>{{ cert.commonName }}</p>
                  <p class="text-xs text-muted-foreground">
                    {{ cert.domains.join(', ') }}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                <Badge variant="secondary" class="text-xs">
                  {{ cert.provider === 'letsencrypt' ? "Let's Encrypt" : cert.provider.toUpperCase() }}
                </Badge>
              </TableCell>

              <TableCell>
                <Badge :variant="getStatusVariant(cert)">
                  {{ cert.status === 'active' ? 'Active' : cert.status.toUpperCase() }}
                </Badge>
              </TableCell>

              <TableCell class="hidden md:table-cell text-sm">
                {{ new Date(cert.validFrom).toLocaleDateString() }}
              </TableCell>

              <TableCell class="hidden md:table-cell text-sm">
                {{ new Date(cert.validUntil).toLocaleDateString() }}
              </TableCell>

              <TableCell class="hidden lg:table-cell">
                <span :class="{
                  'text-success': getDaysRemaining(cert) > 30,
                  'text-warning': getDaysRemaining(cert) <= 30 && getDaysRemaining(cert) > 7,
                  'text-destructive': getDaysRemaining(cert) <= 7,
                }">
                  {{ getDaysRemaining(cert) }} days
                </span>
              </TableCell>

              <TableCell class="hidden lg:table-cell">
                <Badge :variant="cert.autoRenew ? 'success' : 'secondary'" class="text-xs">
                  {{ cert.autoRenew ? 'Enabled' : 'Disabled' }}
                </Badge>
              </TableCell>

              <TableCell class="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger as-child>
                    <Button variant="ghost" size="icon-sm">
                      <MoreHorizontal class="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" class="w-48">
                    <DropdownMenuItem @click="showDetails = cert">
                      <Eye class="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="showRenewDialog = cert">
                      <RotateCw class="mr-2 h-4 w-4" />
                      Renew Certificate
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem class="text-destructive focus:text-destructive" @click="showRevokeDialog = cert">
                      <Ban class="mr-2 h-4 w-4" />
                      Revoke Certificate
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </tr>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <!-- Dialogs -->
    <IssueCertificateDialog v-model:open="showIssueDialog" @issued="reload()" />
    <CertificateDetails
      :open="!!showDetails"
      :certificate="showDetails"
      @update:open="showDetails = null"
    />
    <RenewCertificateDialog
      v-if="showRenewDialog"
      :open="!!showRenewDialog"
      :certificate="showRenewDialog"
      @update:open="showRenewDialog = null"
      @renewed="handleRenew(showRenewDialog)"
    />
    <RevokeCertificateDialog
      v-if="showRevokeDialog"
      :open="!!showRevokeDialog"
      :certificate="showRevokeDialog"
      @update:open="showRevokeDialog = null"
      @revoked="handleRevoke(showRevokeDialog)"
    />
  </div>
</template>
