import { clone, mockMutation, mockResult } from './api'
import { containers as initialContainers, images, networks as initialNetworks, volumes as initialVolumes } from '~/mocks/docker'
import type { DockerContainer, DockerImage, DockerNetwork, DockerVolume } from '~/types'

const state = {
  containers: clone(initialContainers),
  images: clone(images),
  volumes: clone(initialVolumes),
  networks: clone(initialNetworks),
}

/**
 * Docker service.
 * Flask mapping later: GET /api/docker/containers,
 * POST /api/docker/containers/:id/{start,stop,restart}, DELETE /api/docker/containers/:id
 */
export const dockerService = {
  listContainers(): Promise<DockerContainer[]> {
    return mockResult(() => clone(state.containers))
  },

  startContainer(id: string): Promise<DockerContainer> {
    return mockMutation(() => {
      const container = state.containers.find(c => c.id === id)
      if (!container) throw new Error('Container not found')
      container.status = 'running'
      container.cpu = Math.round(Math.random() * 5 * 10) / 10
      container.memory = Math.round(container.memoryLimit * 0.3)
      return clone(container)
    }, 1200)
  },

  stopContainer(id: string): Promise<DockerContainer> {
    return mockMutation(() => {
      const container = state.containers.find(c => c.id === id)
      if (!container) throw new Error('Container not found')
      container.status = 'stopped'
      container.cpu = 0
      container.memory = 0
      return clone(container)
    }, 900)
  },

  async restartContainer(id: string): Promise<DockerContainer> {
    const container = state.containers.find(c => c.id === id)
    if (!container) throw new Error('Container not found')
    container.status = 'restarting'
    return mockMutation(() => {
      const target = state.containers.find(c => c.id === id)!
      target.status = 'running'
      target.cpu = Math.round(Math.random() * 5 * 10) / 10
      target.memory = Math.round(target.memoryLimit * 0.3)
      return clone(target)
    }, 1600)
  },

  removeContainer(id: string): Promise<void> {
    return mockMutation(() => {
      state.containers = state.containers.filter(c => c.id !== id)
    }, 800)
  },

  listImages(): Promise<DockerImage[]> {
    return mockResult(() => clone(state.images))
  },

  removeImage(id: string): Promise<void> {
    return mockMutation(() => {
      state.images = state.images.filter(i => i.id !== id)
    }, 700)
  },

  listVolumes(): Promise<DockerVolume[]> {
    return mockResult(() => clone(state.volumes))
  },

  removeVolume(name: string): Promise<void> {
    return mockMutation(() => {
      state.volumes = state.volumes.filter(v => v.name !== name)
    }, 600)
  },

  listNetworks(): Promise<DockerNetwork[]> {
    return mockResult(() => clone(state.networks))
  },

  removeNetwork(name: string): Promise<void> {
    return mockMutation(() => {
      state.networks = state.networks.filter(n => n.name !== name)
    }, 600)
  },
}
