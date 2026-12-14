'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onScroll: () => void) {
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => window.removeEventListener('scroll', onScroll)
}

export default function ScrollPrompt() {
  const atTop = useSyncExternalStore(subscribe, () => window.scrollY <= 0, () => true)

  return (
    <a href="#about" className="scroll-prompt" data-at-top={atTop}>
      <span className="flex flex-col items-center gap-2 motion-safe:animate-bounce">
        scroll down
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 5.25l-7.5 7.5-7.5-7.5m15 6l-7.5 7.5-7.5-7.5" />
        </svg>
      </span>
    </a>
  )
}
