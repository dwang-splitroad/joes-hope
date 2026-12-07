import type { MetadataRoute } from 'next'
import { site } from '@/lib/site-data'

const routes = ['', '/#about', '/#board-members', '/#donate', '/#contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))
}
