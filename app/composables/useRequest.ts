import { ref } from 'vue'

/**
 * Generic async state helper: wraps a service call with
 * loading / error / data tracking so pages never call services blindly.
 */
export function useRequest<T>(fetcher: () => Promise<T>, options?: { immediate?: boolean }) {
  const data = ref<T | null>(null) as { value: T | null }
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      data.value = await fetcher()
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Something went wrong'
    }
    finally {
      loading.value = false
    }
  }

  if (options?.immediate !== false && import.meta.client) {
    load()
  }

  return { data, loading, error, load, reload: load }
}

/** Tracks a single in-flight mutation with an error message. */
export function useMutation<A extends unknown[], R>(fn: (...args: A) => Promise<R>) {
  const busy = ref(false)
  const error = ref<string | null>(null)

  async function run(...args: A): Promise<R | undefined> {
    busy.value = true
    error.value = null
    try {
      return await fn(...args)
    }
    catch (e) {
      error.value = e instanceof Error ? e.message : 'Operation failed'
      return undefined
    }
    finally {
      busy.value = false
    }
  }

  return { busy, error, run }
}
