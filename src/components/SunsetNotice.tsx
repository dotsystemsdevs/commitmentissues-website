'use client'

import { track } from '@vercel/analytics'
import { KOFI_URL, SUNSET_DATE_LABEL } from '@/lib/support'

const MONO = `var(--font-courier), system-ui, sans-serif`

// Small stamp in the top right corner on every page: the site closes when the
// domain expires unless tips cover it. One link, no popup, nothing to dismiss.
export default function SunsetNotice() {
  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="sunset-notice"
      onClick={() => track('kofi_clicked', { from: 'sunset_notice' })}
      style={{
        position: 'fixed',
        top: '42px',
        right: '12px',
        zIndex: 1000,
        display: 'inline-flex',
        flexDirection: 'column',
        gap: '2px',
        padding: '7px 10px',
        border: '1px solid var(--c-red)',
        background: 'var(--c-bg)',
        color: 'var(--c-red)',
        fontFamily: MONO,
        fontSize: '11px',
        lineHeight: 1.3,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        textDecoration: 'none',
        textAlign: 'right',
      }}
    >
      <span>Our own funeral: {SUNSET_DATE_LABEL}</span>
      <span style={{ color: 'var(--c-ink-2)', textDecoration: 'underline' }}>Keep us alive</span>
    </a>
  )
}
