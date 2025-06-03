"use client"

import { useState, useEffect } from "react"

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    // Default to true on server to avoid hydration mismatch
    if (typeof window === "undefined") return

    const media = window.matchMedia(query)
    const updateMatches = () => setMatches(media.matches)

    // Set initial value
    updateMatches()

    // Listen for changes
    media.addEventListener("change", updateMatches)

    // Cleanup
    return () => {
      media.removeEventListener("change", updateMatches)
    }
  }, [query])

  return matches
}
