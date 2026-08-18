import { ref } from 'vue'
import { executeCommand } from '~/services/terminal'
import type { TerminalLine } from '~/types'

/**
 * Mock terminal session.
 * The real implementation will open a WebSocket to the Flask backend;
 * the UI contract (lines + execute + clear) stays the same.
 */
export function useTerminal() {
  let lineId = 0
  const nextId = () => ++lineId

  const lines = ref<TerminalLine[]>([
    { id: nextId(), kind: 'system', text: 'MyPanel mock terminal — commands are simulated locally.' },
    { id: nextId(), kind: 'system', text: 'Type `help` to list available commands.' },
    { id: nextId(), kind: 'system', text: '' },
  ])
  const history = ref<string[]>([])
  const historyCursor = ref(-1)
  const running = ref(false)

  function pushLine(kind: TerminalLine['kind'], text: string) {
    lines.value.push({ id: nextId(), kind, text })
  }

  async function execute(raw: string) {
    const command = raw.trim()
    pushLine('command', raw)

    if (!command) return

    history.value.unshift(command)
    historyCursor.value = -1

    running.value = true
    // Small delay to feel like a real shell roundtrip
    await new Promise(resolve => setTimeout(resolve, 90 + Math.random() * 120))
    const result = executeCommand(command)
    running.value = false

    if (result.clear) {
      lines.value = []
      return
    }
    for (const line of result.lines) {
      pushLine(line.kind, line.text)
    }
  }

  function clear() {
    lines.value = []
  }

  function copyText(): string {
    return lines.value.map(l => (l.kind === 'command' ? `root@mypanel:~# ${l.text}` : l.text)).join('\n')
  }

  function historyOlder(): string | null {
    if (history.value.length === 0) return null
    historyCursor.value = Math.min(historyCursor.value + 1, history.value.length - 1)
    return history.value[historyCursor.value]
  }

  function historyNewer(): string | null {
    if (historyCursor.value <= 0) {
      historyCursor.value = -1
      return ''
    }
    historyCursor.value -= 1
    return history.value[historyCursor.value]
  }

  return { lines, running, execute, clear, copyText, historyOlder, historyNewer }
}
