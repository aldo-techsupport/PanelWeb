import { ref } from 'vue'
import { servicePortService } from '~/services/servicePort'
import type { ServicePortConfig, ValidatePortResponse, UpdatePortResponse } from '~/types/service-port'

export function useServicePorts() {
  const services = ref<ServicePortConfig[]>([])
  const currentService = ref<ServicePortConfig | null>(null)
  const loading = ref(true)
  const updating = ref(false)
  const restarting = ref(false)
  const error = ref<string | null>(null)

  const newPort = ref('')
  const validateResult = ref<ValidatePortResponse | null>(null)

  async function loadServices() {
    loading.value = true
    error.value = null
    try {
      services.value = await servicePortService.listServices()
      // Load first service by default
      if (services.value.length > 0) {
        currentService.value = services.value[0]
        newPort.value = ''
        validateResult.value = null
      }
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load services'
    }
    finally {
      loading.value = false
    }
  }

  async function selectService(serviceName: string) {
    currentService.value = await servicePortService.getServicePort(serviceName)
    newPort.value = ''
    validateResult.value = null
  }

  /** Validate a port before applying */
  async function validatePort(port: number): Promise<ValidatePortResponse | null> {
    const request = {
      port,
      excludeService: currentService.value?.id,
    }
    return await servicePortService.validatePort(request)
  }

  /** Full update workflow with validation */
  async function updatePort(
    port: number,
    options: { updateFirewall: boolean; restartService: boolean },
  ): Promise<UpdatePortResponse | null> {
    if (!currentService.value) return null

    updating.value = true
    try {
      const response = await servicePortService.updateServicePort(
        currentService.value.serviceName,
        { port, ...options },
      )
      if (response) {
        // Refresh the service list
        await loadServices()
        // Re-select this service
        const updated = await servicePortService.getServicePort(currentService.value!.serviceName)
        if (updated) currentService.value = updated
      }
      return response
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update port'
      return null
    }
    finally {
      updating.value = false
    }
  }

  async function restartCurrentService(): Promise<boolean> {
    if (!currentService.value) return false

    restarting.value = true
    try {
      const result = await servicePortService.restartService(currentService.value.serviceName)
      return result.success
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to restart service'
      return false
    }
    finally {
      restarting.value = false
    }
  }

  if (import.meta.client) loadServices()

  return {
    services,
    currentService,
    loading,
    updating,
    restarting,
    error,
    selectService,
    validatePort,
    updatePort,
    restartCurrentService,
  }
}
