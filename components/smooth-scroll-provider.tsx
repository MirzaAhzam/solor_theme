"use client"

import { createContext, useContext, type ReactNode } from "react"

interface SmoothScrollContextType {
  scrollTo: (target: string | number | HTMLElement) => void
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  scrollTo: () => {},
})

export const useSmoothScroll = () => useContext(SmoothScrollContext)

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const scrollTo = (target: string | number | HTMLElement) => {
    let element: HTMLElement | null = null
    
    if (typeof target === 'string') {
      element = document.querySelector(target)
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
      return
    } else {
      element = target
    }
    
    if (element) {
      const offset = 80
      const top = element.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
