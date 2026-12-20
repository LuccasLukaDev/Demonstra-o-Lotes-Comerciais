import { useMemo } from 'react'

/** Fundo fixo: gradiente, partículas douradas, linhas e brilhos. */
export default function Background() {
  const particles = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 14 + Math.random() * 18,
        delay: -Math.random() * 30,
        drift: -40 + Math.random() * 80,
        opacity: 0.25 + Math.random() * 0.5,
      })),
    []
  )

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__glow bg__glow--a" />
      <div className="bg__glow bg__glow--b" />
      <div className="bg__glow bg__glow--c" />
      <div className="bg__grid" />
      <svg className="bg__lines" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="goldLine" x1="0" x2="1">
            <stop offset="0" stopColor="#e9d08a" stopOpacity="0" />
            <stop offset="0.5" stopColor="#e9d08a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#e9d08a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-50 700 C 300 520, 700 820, 1500 420" className="bg__path bg__path--1" />
        <path d="M-50 780 C 360 600, 760 900, 1500 520" className="bg__path bg__path--2" />
      </svg>
      {particles.map((p) => (
        <span
          key={p.id}
          className="bg__particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
      <div className="bg__vignette" />
    </div>
  )
}
