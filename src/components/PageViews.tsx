'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { pageview } from '@/lib/analytics'

/** Sends one page view per route change. Renders nothing. */
export default function PageViews() {
  const pathname = usePathname()
  useEffect(() => {
    pageview()
  }, [pathname])
  return null
}
