import { ref } from 'vue'

interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  disabled?: boolean
  onConfirm: () => void
}

export function useConfirm() {
  const isOpen = ref(false)
  const options = ref<ConfirmOptions | null>(null)

  function open(opts: ConfirmOptions) {
    options.value = opts
    isOpen.value = true
  }

  function close() {
    options.value = null
    isOpen.value = false
  }

  function handleConfirm() {
    if (!options.value) return
    options.value.onConfirm()
    close()
  }

  return {
    isOpen,
    options,
    open,
    close,
    handleConfirm,
  }
}
