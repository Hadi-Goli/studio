
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'FlexFit Canvas',
    short_name: 'FlexFit',
    description: 'Precision mobile-first image resizer with mathematical interpolation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0b',
    theme_color: '#5c6ef2',
    icons: [
      {
        src: 'https://picsum.photos/seed/flexfit-icon/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: 'https://picsum.photos/seed/flexfit-icon/512/512',
        sizes: '512x512',
        type: 'image/png'
      }
    ],
  }
}
