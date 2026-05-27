export const dynamic = "force-static";
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bava Canvas',
    short_name: 'Bava',
    description: 'Precision mobile-first image resizer with mathematical interpolation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0b',
    theme_color: '#5c6ef2',
    icons: [
      {
        src: 'https://picsum.photos/seed/bava-icon/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: 'https://picsum.photos/seed/bava-icon/512/512',
        sizes: '512x512',
        type: 'image/png'
      }
    ],
  }
}