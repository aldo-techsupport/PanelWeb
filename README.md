# MyPanel - Modern Linux Server Control Panel

A full-featured, AI-powered control panel for managing Linux web servers with an intuitive dashboard interface.

## 🚀 Features

### Core Dashboard
- **Real-time monitoring**: CPU, memory, disk I/O, network usage with interactive charts
- **Quick stats**: Monthly visits, response times, bandwidth consumption
- **Service management**: Start/stop system services (MySQL, Redis, Docker, Nginx)
- **Recent activity feed**: Track operations and security events

### Website Management
- **Multi-site hosting**: Manage multiple websites from one panel
- **Virtual host config**: Auto-generate Apache/Nginx configurations
- **Domain & SSL**: Free Let's Encrypt certificates with auto-renewal
- **PHP version control**: Switch PHP versions per site (8.1-8.4)
- **Database integration**: MySQL/MariaDB with phpMyAdmin access
- **File manager**: Web-based file browser with upload/edit permissions
- **Logs viewer**: Access/error logs filtering and search

### Security & Operations
- **Firewall rules**: IP blocking, port management, fail2ban integration
- **SSL certificates**: Centralized certificate management
- **Backups**: Scheduled site/database backups with restore capability
- **Access controls**: User roles (admin, developer, read-only)
- **SSH access**: Web terminal with session management

### Intelligent Automation
- **AI Agent**: Natural language commands like "install WordPress on example.com"
- **Task planning**: Generates step-by-step deployment plans
- **Approval workflow**: Safety checks before executing destructive operations

### Developer Tools
- **Docker integration**: Container management and orchestration
- **Cron jobs**: Schedule automated maintenance tasks
- **App Store**: One-click install of WordPress, Laravel, Next.js apps
- **Git sync**: Deploy via Git push or pull

## 🛠️ Tech Stack

- **Frontend**: Vue 3 + Composition API + Vite
- **UI Framework**: Custom component library based on Radix Vue principles
- **Styling**: Tailwind CSS with dark/light themes
- **State Management**: Pinia stores
- **Routing**: Vue Router with nested layouts
- **Icons**: Lucide Vue Icons
- **Build Tool**: Nuxt 4.x with Nitro serverless architecture
- **Desktop Client**: Tauri backend (planned)

## 📦 Project Structure

```
VendoraPanel/
├── app/                     # Frontend application
│   ├── assets/css/          # Global styles
│   │   └── tailwind.css     # Tailwind directives
│   ├── components/          # Vue components
│   │   ├── ui/             # Base UI primitives
│   │   │   ├── button/
│   │   │   ├── card/
│   │   │   ├── dialog/
│   │   │   ├── dropdown-menu/
│   │   │   ├── input/
│   │   │   ├── label/
│   │   │   ├── select/
│   │   │   ├── sheet/
│   │   │   ├── switch/
│   │   │   ├── table/
│   │   │   └── tooltip/
│   │   ├── shared/         # Reusable layout/shared components
│   │   ├── dashbord/       # Dashboard-specific components
│   │   ├── websites/       # Websites page components
│   │   └── App*.vue        # Layout wrappers
│   ├── composable/          # Vue composables
│   │   ├── useAgent.ts      # AI agent logic
│   │   ├── useServer.ts     # Server metrics fetching
│   │   ├── useWebsites.ts   # Website CRUD operations
│   │   └── ...
│   ├── layouts/             # Page layouts
│   │   └── default.vue      # Main app shell
│   ├── pages/               # Route pages
│   │   ├── index.vue        # Dashboard
│   │   ├── websites/        # Website list/detail
│   │   ├── databases/       # Database management
│   │   ├── docker/          # Container management
│   │   ├── ssl/             # SSL certificates
│   │   ├── agent/           # AI assistant chat
│   │   └── settings/        # Panel configuration
│   ├── services/            # Backend API clients
│   │   ├── api.ts           # Shared HTTP client
│   │   ├── server.ts        # System info endpoint
│   │   └── websites.ts      # REST endpoints
│   └── stores/              # Pinia state
│       └── *.ts
├── package.json             # Dependencies
├── nuxt.config.ts           # Nuxt configuration
└── tailwind.config.ts       # Tailwind customization
```

## 🎯 Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Overview with resource charts and quick actions |
| Websites | `/websites` | List/create/manage hosted domains |
| Website Detail | `/websites/:id` | Tabbed interface for files/logs/PHP/SSL |
| Databases | `/databases` | MySQL/MariaDB management |
| Docker | `/docker` | Container/image/volume management |
| File Manager | `/files` | Browse/upload/download server files |
| SSL Certificates | `/ssl` | Issue/revoke/manage HTTPS certs |
| Firewall | `/firewall` | Configure iptables/nftables rules |
| Terminal | `/terminal` | SSH web shell (via websocket) |
| App Store | `/app-store` | Browse/install prepackaged apps |
| AI Agent | `/agent` | Chat-based automation interface |
| Settings | `/settings` | Panel configuration and API keys |

## 🚧 Implementation Status

### Completed ✅
- [x] UI kit components (buttons, cards, inputs, dialogs, etc.)
- [x] Layout system with sidebar navigation and topbar
- [x] Dashboard with real-time metrics and charts
- [x] Websites CRUD interface with tabs
- [x] Dark mode support with theme toggle
- [x] Responsive design for mobile/desktop
- [x] Production build pipeline

### In Progress 🚧
- [ ] Backend API integration
- [ ] WebSocket connections for live updates
- [ ] Authentication/Authorization
- [ ] Docker container deployment
- [ ] Full website deployment workflows
- [ ] AI Agent implementation details

### Planned 📅
- [ ] Desktop client via Tauri
- [ ] Mobile responsive app wrapper
- [ ] Multi-server aggregation view
- [ ] Team collaboration features
- [ ] Notification preferences

## 🔌 Configuration

### Environment Variables
```env
VITE_API_BASE=https://api.mypanel.local  # Backend API URL
NEXT_PUBLIC_NODE_ENV=production          # Deployment environment
```

### Tailwind Theme
The color scheme uses the Slate palette from Shadcn/UI:
- Primary: `hsl(var(--primary))`
- Danger: `hsl(var(--destructive))`
- Success: `hsl(var(--success))`

## ⚙️ Getting Started

### Prerequisites
- Node.js >= 20.x
- npm >= 10.x or pnpm

### Installation
```bash
cd VendoraPanel
npm install
```

### Development
```bash
npm run dev
```
Runs at http://localhost:3001/

### Build for Production
```bash
npm run build
```
Generates optimized output in `.output/`

### Preview Build
```bash
node .output/server/index.mjs
```

## 🔄 State Management

Pinia stores used across the app:
- `sessionStore`: User authentication data
- `sidebarStore`: Sidebar collapsed state (persisted)
- `notificationsStore`: Alert/toast notifications queue

## 🌐 Backend Requirements

The panel communicates with a backend server exposing REST/WebSocket APIs:
- `/api/system/*` - System info (CPU, RAM, disk)
- `/api/websites/*` - Website management endpoints
- `/api/services/*` - Service control (start/stop)
- `/ws/chat` - AI Agent WebSocket stream
- `/ws/activity` - Real-time event bus

See `VENDORA_BACKEND_REPO.md` for server spec.

---

**Built with ❤️ using Vue, Tailwind CSS, and lots of coffee.**
