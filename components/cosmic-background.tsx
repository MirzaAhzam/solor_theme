"use client"

import { memo } from "react"

// Simplified static cosmic background with CSS animations only
function CosmicBackgroundInner() {
  return (
    <div 
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, oklch(0.15 0.04 280) 0%, oklch(0.08 0.02 270) 50%, oklch(0.05 0.01 260) 100%)',
      }}
    >
      {/* Static Ambient Glow Orbs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, oklch(0.6 0.2 280 / 0.3) 0%, transparent 70%)',
          left: '60%',
          top: '10%',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-15 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, oklch(0.65 0.25 200 / 0.3) 0%, transparent 70%)',
          left: '10%',
          top: '60%',
          filter: 'blur(40px)',
          animationDelay: '2s',
        }}
      />

      {/* CSS-only Stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              width: (i % 3) + 1,
              height: (i % 3) + 1,
              opacity: 0.3 + (i % 5) * 0.1,
              animationDelay: `${(i * 0.3) % 5}s`,
              animationDuration: `${3 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      {/* Static Planets */}
      <div
        className="absolute animate-float-slow"
        style={{ left: '85%', top: '15%' }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 144,
            height: 144,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, oklch(0.6 0.25 280 / 0.4) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
        <div
          className="relative rounded-full"
          style={{
            width: 80,
            height: 80,
            background: 'radial-gradient(circle at 30% 30%, oklch(0.6 0.2 280), oklch(0.2 0.05 270))',
            boxShadow: 'inset -16px -16px 26px oklch(0 0 0 / 0.5)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: 160,
            height: 32,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotateX(75deg)',
            border: '2px solid oklch(0.6 0.2 280)',
            borderRadius: '50%',
            opacity: 0.6,
          }}
        />
      </div>

      <div
        className="absolute animate-float-slow"
        style={{ left: '10%', top: '70%', animationDelay: '3s' }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 72,
            height: 72,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, oklch(0.65 0.3 200 / 0.4) 0%, transparent 70%)',
            filter: 'blur(15px)',
          }}
        />
        <div
          className="relative rounded-full"
          style={{
            width: 40,
            height: 40,
            background: 'radial-gradient(circle at 30% 30%, oklch(0.65 0.25 200), oklch(0.2 0.05 270))',
            boxShadow: 'inset -8px -8px 13px oklch(0 0 0 / 0.5)',
          }}
        />
      </div>

      {/* Noise Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
        }}
      />
    </div>
  )
}

export const CosmicBackground = memo(CosmicBackgroundInner)
