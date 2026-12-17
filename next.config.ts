import type { NextConfig } from 'next'

const isStatic = process.env.NEXT_PUBLIC_STATIC === '1'
const dev = process.env.NODE_ENV === 'development'
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.googleusercontent.com",
  "font-src 'self'",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  'frame-src https://www.google.com https://www.instagram.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  images: { formats: ['image/avif', 'image/webp'], unoptimized: isStatic },
  // The static export is plain files on GitHub Pages: no server, so no custom headers either.
  ...(isStatic ? { output: 'export' as const, basePath: process.env.NEXT_PUBLIC_BASE_PATH, trailingSlash: true } : { headers }),
}

async function headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
}
export default config
