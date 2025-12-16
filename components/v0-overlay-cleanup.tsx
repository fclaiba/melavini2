'use client'

import { useEffect } from 'react'

const ATTRIBUTE_SELECTORS = [
  'a[href*="v0.dev"]',
  'a[href*="v0.app"]',
  'button[href*="v0.dev"]',
  'button[data-v0]',
  '[data-v0]',
  '[data-v0-app]',
  '[aria-label*="v0"]',
]

const TEXT_HINTS = ['v0.dev', 'v0.app', 'open in v0', 'edit in v0', 'try in v0']

function removeWithFixedParent(element: HTMLElement) {
  let target: HTMLElement | null = element

  while (target?.parentElement) {
    const parent = target.parentElement
    const style = window.getComputedStyle(parent)

    if (style.position === 'fixed') {
      target = parent
    } else {
      break
    }
  }

  target?.remove()
}

function shouldRemoveByText(element: HTMLElement) {
  const text = (element.textContent || '').toLowerCase()

  if (!text) {
    return false
  }

  return TEXT_HINTS.some((hint) => text.includes(hint))
}

function collectCandidates() {
  const candidates = new Set<HTMLElement>()

  ATTRIBUTE_SELECTORS.forEach((selector) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((node) => {
      candidates.add(node)
    })
  })

  document.querySelectorAll<HTMLElement>('a, button, div, span').forEach((node) => {
    if (candidates.has(node)) {
      return
    }

    if (shouldRemoveByText(node)) {
      candidates.add(node)
    }
  })

  return candidates
}

function runCleanup() {
  collectCandidates().forEach((node) => {
    if (!(node instanceof HTMLElement)) {
      return
    }

    removeWithFixedParent(node)
  })
}

export function V0OverlayCleanup() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const cleanup = () => {
      runCleanup()
    }

    cleanup()

    const observer = new MutationObserver(() => {
      cleanup()
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])

  return null
}





