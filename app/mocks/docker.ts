import type { DockerContainer, DockerImage, DockerNetwork, DockerVolume } from '~/types'
import { daysAgo } from './helpers'

export const containers: DockerContainer[] = [
  {
    id: 'ctr-1',
    name: 'wordpress-main',
    image: 'wordpress:6.7-php8.3-fpm',
    status: 'running',
    cpu: 4.2,
    memory: 246 * 1024 ** 2,
    memoryLimit: 512 * 1024 ** 2,
    ports: ['9000/tcp'],
    createdAt: daysAgo(120),
  },
  {
    id: 'ctr-2',
    name: 'mariadb-wp',
    image: 'mariadb:11.4',
    status: 'running',
    cpu: 2.1,
    memory: 384 * 1024 ** 2,
    memoryLimit: 1024 ** 3,
    ports: ['3306/tcp'],
    createdAt: daysAgo(120),
  },
  {
    id: 'ctr-3',
    name: 'redis-cache',
    image: 'redis:7.4-alpine',
    status: 'running',
    cpu: 0.4,
    memory: 18 * 1024 ** 2,
    memoryLimit: 256 * 1024 ** 2,
    ports: ['6379/tcp'],
    createdAt: daysAgo(84),
  },
  {
    id: 'ctr-4',
    name: 'uptime-kuma',
    image: 'louislam/uptime-kuma:1.23',
    status: 'stopped',
    cpu: 0,
    memory: 0,
    memoryLimit: 256 * 1024 ** 2,
    ports: ['3001:3001/tcp'],
    createdAt: daysAgo(60),
  },
  {
    id: 'ctr-5',
    name: 'mailpit-dev',
    image: 'axllent/mailpit:v1.21',
    status: 'exited',
    cpu: 0,
    memory: 0,
    memoryLimit: 128 * 1024 ** 2,
    ports: ['8025:8025/tcp', '1025/tcp'],
    createdAt: daysAgo(15),
  },
]

export const images: DockerImage[] = [
  { id: 'img-1', repository: 'wordpress', tag: '6.7-php8.3-fpm', size: 412 * 1024 ** 2, createdAt: daysAgo(122) },
  { id: 'img-2', repository: 'mariadb', tag: '11.4', size: 428 * 1024 ** 2, createdAt: daysAgo(122) },
  { id: 'img-3', repository: 'redis', tag: '7.4-alpine', size: 41 * 1024 ** 2, createdAt: daysAgo(84) },
  { id: 'img-4', repository: 'louislam/uptime-kuma', tag: '1.23', size: 172 * 1024 ** 2, createdAt: daysAgo(60) },
  { id: 'img-5', repository: 'axllent/mailpit', tag: 'v1.21', size: 96 * 1024 ** 2, createdAt: daysAgo(15) },
  { id: 'img-6', repository: 'nginx', tag: '1.27-alpine', size: 54 * 1024 ** 2, createdAt: daysAgo(200) },
]

export const volumes: DockerVolume[] = [
  { name: 'wp-content', driver: 'local', mountpoint: '/var/lib/docker/volumes/wp-content/_data', createdAt: daysAgo(120) },
  { name: 'mariadb-data', driver: 'local', mountpoint: '/var/lib/docker/volumes/mariadb-data/_data', createdAt: daysAgo(120) },
  { name: 'kuma-data', driver: 'local', mountpoint: '/var/lib/docker/volumes/kuma-data/_data', createdAt: daysAgo(60) },
]

export const networks: DockerNetwork[] = [
  { name: 'wp-network', driver: 'bridge', subnet: '172.28.0.0/16', gateway: '172.28.0.1', containers: 3 },
  { name: 'bridge', driver: 'bridge', subnet: '172.17.0.0/16', gateway: '172.17.0.1', containers: 1 },
  { name: 'host', driver: 'host', subnet: '—', gateway: '—', containers: 0 },
]
