import { useMemo } from 'react'

// Floating hearts that bloom once she says yes. Pure CSS animation, no deps.
export default function Hearts({ active, variant = 'bold' }) {
  const palette =
    variant === 'soft'
      ? ['🤍', '💗', '💕', '🌸', '✨']
      : ['❤️', '💖', '💕', '💞', '✨']

  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 4 + Math.random() * 4,
        size: 14 + Math.random() * 26,
        emoji: palette[i % 5],
      })),
    [variant],
  )

  if (!active) return null

  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}
