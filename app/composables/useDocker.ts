import { ref } from 'vue'
import { dockerService } from '~/services/docker'
import type { DockerContainer, DockerImage, DockerNetwork, DockerVolume } from '~/types'

export function useDocker() {
  const containers = ref<DockerContainer[]>([])
  const images = ref<DockerImage[]>([])
  const volumes = ref<DockerVolume[]>([])
  const networks = ref<DockerNetwork[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)
  const busyId = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      const [c, i, v, n] = await Promise.all([
        dockerService.listContainers(),
        dockerService.listImages(),
        dockerService.listVolumes(),
        dockerService.listNetworks(),
      ])
      containers.value = c
      images.value = i
      volumes.value = v
      networks.value = n
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load Docker resources'
    }
    finally {
      loading.value = false
    }
  }

  async function wrap(id: string, action: () => Promise<unknown>): Promise<boolean> {
    busyId.value = id
    try {
      await action()
      await load()
      return true
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Docker operation failed'
      return false
    }
    finally {
      busyId.value = null
    }
  }

  const startContainer = (id: string) => wrap(id, () => dockerService.startContainer(id))
  const stopContainer = (id: string) => wrap(id, () => dockerService.stopContainer(id))
  const restartContainer = (id: string) => wrap(id, () => dockerService.restartContainer(id))
  const removeContainer = (id: string) => wrap(id, () => dockerService.removeContainer(id))
  const removeImage = (id: string) => wrap(id, () => dockerService.removeImage(id))
  const removeVolume = (name: string) => wrap(name, () => dockerService.removeVolume(name))
  const removeNetwork = (name: string) => wrap(name, () => dockerService.removeNetwork(name))

  if (import.meta.client) load()

  return {
    containers,
    images,
    volumes,
    networks,
    loading,
    error,
    reload: load,
    busyId,
    startContainer,
    stopContainer,
    restartContainer,
    removeContainer,
    removeImage,
    removeVolume,
    removeNetwork,
  }
}
