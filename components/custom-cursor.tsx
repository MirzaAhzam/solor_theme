"use client"

import { useEffect, useState, useRef, memo } from "react"

function CustomCursorInner() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const rafRef = useRef<number>()
  const targetRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Hide on touch devices
    if ('ontouchstart' in window) return

    setIsVisible(true)

    const moveCursor = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    // Use RAF for smooth cursor movement
    const animate = () => {
      setPosition(prev => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.15,
        y: prev.y + (targetRef.current.y - prev.y) * 0.15,
      }))
      rafRef.current = requestAnimationFrame(animate)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseout', handleMouseOut, { passive: true })
    
    rafRef.current = requestAnimationFrame(animate)
    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      document.body.style.cursor = 'auto'
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        willChange: 'transform',
      }}
    >
      <div
        className="relative -translate-x-1/2 -translate-y-1/2 transition-transform duration-150"
        style={{
          transform: `scale(${isHovering ? 1.5 : 1})`,
        }}
      >
        <div className="w-3 h-3 rounded-full bg-white" />
        <div
          className="absolute inset-0 -m-2 rounded-full border border-white/50 transition-all duration-200"
          style={{
            width: 28,
            height: 28,
            transform: `scale(${isHovering ? 1.8 : 1})`,
            opacity: isHovering ? 1 : 0.5,
          }}
        />
      </div>
    </div>
  )
}

export const CustomCursor = memo(CustomCursorInner)
