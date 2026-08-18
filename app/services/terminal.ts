import { clone, mockResult } from './api'
import type { TerminalSession, TerminalLine } from '~/types'

const state = {
  sessions: [] as TerminalSession[],
}

/**
 * Terminal service (mock only - NEVER executes real OS commands).
 * Flask mapping later: WebSocket /ws/terminal
 */
export const terminalService = {
  createSession(name: string): TerminalSession {
    const session: TerminalSession = {
      id: `term_${Date.now()}`,
      name,
      lines: [
        { id: Date.now(), kind: 'system', text: 'Welcome to MyPanel Terminal (mock mode)' },
        { id: Date.now() + 1, kind: 'system', text: 'Type "help" for available commands' },
      ],
      active: true,
    }
    state.sessions.push(session)
    return session
  },

  addLine(sessionId: string, kind: TerminalSession['lines'][0]['kind'], text: string): void {
    const session = state.sessions.find(s => s.id === sessionId)
    if (session) {
      session.lines.push({
        id: Date.now(),
        kind,
        text,
      })
    }
  },

  clearSession(sessionId: string): void {
    const session = state.sessions.find(s => s.id === sessionId)
    if (session) {
      session.lines = []
    }
  },

  listSessions(): TerminalSession[] {
    return clone(state.sessions)
  },

  switchActive(sessionId: string): void {
    state.sessions.forEach(s => {
      s.active = s.id === sessionId
    })
  },

  deleteSession(sessionId: string): void {
    const idx = state.sessions.findIndex(s => s.id === sessionId)
    if (idx !== -1) {
      state.sessions.splice(idx, 1)
    }
  },

  // Mock command execution - returns predefined responses based on command
  execute(sessionId: string, command: string): Promise<void> {
    return mockResult(() => {
      const response = this.getCommandResponse(command)
      this.addLine(sessionId, 'output', response)
      return null
    }, 200)
  },

  private getCommandResponse(cmd: string): string {
    const parts = cmd.trim().split(' ')
    const base = parts[0]!.toLowerCase()

    switch (base) {
      case 'help':
        return 'Available commands:\n  help     - Show this help message\n  ls       - List directory contents\n  pwd      - Print working directory\n  clear    - Clear terminal\n  whoami   - Show current user\n  date     - Show current date/time\n  uptime   - Show system uptime\n  ps       - Show running processes\n  top      - Show system resources (mock)\n  history  - Show command history'
      
      case 'ls':
        return 'example.com  myshop.local  uploads  .htaccess  index.php'
      
      case 'pwd':
        return '/var/www/html'
      
      case 'whoami':
        return 'www-data'
      
      case 'date':
        return new Date().toString()
      
      case 'uptime':
        return ' 14:35:22 up 5 days,  2:15,  3 users,  load average: 0.72, 0.68, 0.65'
      
      case 'ps':
        return 'PID   USER     %CPU  %MEM  COMMAND\n1     root     0.1   0.1   systemd\n123   www-data 0.3   0.2   nginx\n789   mysql    2.1   5.2   mysqld'
      
      case 'clear':
        return ''
      
      default:
        return `bash: ${base}: command not found`
    }
  },
}
