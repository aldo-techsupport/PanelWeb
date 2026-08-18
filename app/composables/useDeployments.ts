import { ref } from 'vue'
import { deploymentService } from '~/services/deployments'
import type { Deployment, OneClickDeployInput, GitDeployConfig } from '~/types'

export function useDeployments() {
  const deployments = ref<Deployment[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      deployments.value = await deploymentService.list()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load deployments'
    }
    finally {
      loading.value = false
    }
  }

  async function deployOneClick(input: OneClickDeployInput) {
    try {
      const deployment = await deploymentService.deployOneClick(input)
      // Start simulating progress
      simulateProgress(deployment.id)
      return deployment
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to deploy'
      return null
    }
  }

  async function deployGit(config: GitDeployConfig) {
    try {
      const deployment = await deploymentService.deployGit(config)
      simulateProgress(deployment.id)
      return deployment
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to deploy from Git'
      return null
    }
  }

  async function simulateProgress(deploymentId: string) {
    // Simulate progress every 2 seconds until complete
    const interval = setInterval(async () => {
      try {
        await deploymentService.simulateProgress(deploymentId)
        const dep = deployments.value.find(d => d.id === deploymentId)
        if (dep?.status === 'completed') {
          clearInterval(interval)
        }
      }
      catch (e) {
        clearInterval(interval)
      }
    }, 2000)
  }

  if (import.meta.client) load()

  return {
    deployments,
    loading,
    error,
    reload: load,
    deployOneClick,
    deployGit,
  }
}
