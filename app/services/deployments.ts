import { clone, mockMutation, mockResult } from './api'
import type { Deployment, OneClickDeployInput, GitDeployConfig } from '~/types'

const state = {
  deployments: [] as Deployment[],
}

/**
 * Deployment service.
 * Flask mapping later: POST /api/deployments, GET /api/deployments/:id
 */
export const deploymentService = {
  list(): Promise<Deployment[]> {
    return mockResult(() => clone(state.deployments))
  },

  get(id: string): Promise<Deployment> {
    return mockResult(() => {
      const dep = state.deployments.find(d => d.id === id)
      if (!dep) throw new Error('Deployment not found')
      return clone(dep)
    })
  },

  /** Deploy a one-click template (WordPress, Laravel, etc.) */
  deployOneClick(input: OneClickDeployInput): Promise<Deployment> {
    return mockMutation(() => {
      const deployment: Deployment = {
        id: `dep-${Date.now()}`,
        websiteId: input.websiteId || `site-${Date.now()}`,
        type: 'create',
        status: 'running',
        progress: 0,
        steps: [
          {
            id: `step-${Date.now()}-1`,
            title: `Provisioning ${input.type} environment...`,
            command: `deploy ${input.type}`,
            status: 'running',
            output: ['Initializing deployment...'],
          },
          {
            id: `step-${Date.now()}-2`,
            title: 'Downloading application files...',
            command: 'git clone',
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-3`,
            title: 'Configuring database...',
            command: 'setup database',
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-4`,
            title: 'Installing dependencies...',
            command: 'install packages',
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-5`,
            title: 'Finalizing configuration...',
            command: 'finalize',
            status: 'pending',
            output: [],
          },
        ],
        startedAt: new Date().toISOString(),
      }
      
      state.deployments.push(deployment)
      return clone(deployment)
    }, 1000)
  },

  /** Deploy from Git repository */
  deployGit(config: GitDeployConfig): Promise<Deployment> {
    return mockMutation(() => {
      const deployment: Deployment = {
        id: `dep-${Date.now()}`,
        websiteId: `site-${Date.now()}`,
        type: 'deploy',
        status: 'running',
        progress: 0,
        steps: [
          {
            id: `step-${Date.now()}-1`,
            title: 'Cloning repository...',
            command: `git clone ${config.repository}`,
            status: 'running',
            output: [`Cloning into '${config.deployPath}'...`],
          },
          {
            id: `step-${Date.now()}-2`,
            title: `Checking out branch: ${config.branch}...`,
            command: `git checkout ${config.branch}`,
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-3`,
            title: 'Running install command...',
            command: config.installCommand,
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-4`,
            title: 'Running build command...',
            command: config.buildCommand,
            status: 'pending',
            output: [],
          },
          {
            id: `step-${Date.now()}-5`,
            title: 'Starting application...',
            command: config.startCommand,
            status: 'pending',
            output: [],
          },
        ],
        startedAt: new Date().toISOString(),
      }
      
      state.deployments.push(deployment)
      return clone(deployment)
    }, 1200)
  },

  /** Simulate deployment progress (mock only) */
  simulateProgress(id: string): Promise<void> {
    return mockMutation(() => {
      const dep = state.deployments.find(d => d.id === id)
      if (!dep) return
      
      // Find first running/pending step and complete it
      const currentStep = dep.steps.find(s => s.status === 'running')
      const nextStep = dep.steps.find(s => s.status === 'pending')
      
      if (currentStep) {
        currentStep.status = 'done'
        currentStep.output.push('✓ Completed successfully')
      }
      
      if (nextStep) {
        nextStep.status = 'running'
        nextStep.output.push('Running...')
      }
      
      dep.progress = Math.min(100, Math.round((dep.steps.filter(s => s.status === 'done').length / dep.steps.length) * 100))
      
      if (dep.progress === 100) {
        dep.status = 'completed'
        dep.completedAt = new Date().toISOString()
      }
    }, 800)
  },
}
