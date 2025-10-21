import { useEffect, useState } from 'react'
import './App.css'

function computeTime(target) {
  const now = new Date()
  const diff = Math.max(0, target - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function Countdown({ target }) {
  const [time, setTime] = useState(() => computeTime(target))

  useEffect(() => {
    const id = setInterval(() => setTime(computeTime(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <div className="countdown" aria-live="polite">
      <div className="count-item">
        <span className="num">{time.days}</span>
        <span className="label">days</span>
      </div>
      <div className="count-item">
        <span className="num">{String(time.hours).padStart(2, '0')}</span>
        <span className="label">hours</span>
      </div>
      <div className="count-item">
        <span className="num">{String(time.minutes).padStart(2, '0')}</span>
        <span className="label">mins</span>
      </div>
      <div className="count-item">
        <span className="num">{String(time.seconds).padStart(2, '0')}</span>
        <span className="label">secs</span>
      </div>
    </div>
  )
}

export default function App() {
  // target 30 days from now as a reasonable default
  const now = new Date()
  const target = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30)

  return (
    <main className="uc-root">
      <div className="uc-bg" aria-hidden="true">
        <svg className="uc-blob" viewBox="0 0 800 600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#ff8a00" />
              <stop offset="100%" stopColor="#da1b60" />
            </linearGradient>
          </defs>
          <path fill="url(#g1)" opacity="0.12" d="M421,28Q505,56,537.5,139.5Q570,223,523,282Q476,341,403.5,381Q331,421,249.5,392Q168,363,96.5,311Q25,259,57,175.5Q89,92,169,50.5Q249,9,421,28Z" />
        </svg>
      </div>

      <div className="uc-card">
        <div className="uc-illustration" role="img" aria-label="Under construction illustration">
          <img style={{ backgroundColor: 'rgba(77, 77, 104, 0.5)' }} src="/hammer2.gif" alt="Construction animation" className="uc-gif" />
          {/* decorative fallback SVG for environments that don't show GIFs or for layering */}
          <svg className="uc-illustration-svg" width="160" height="160" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="32" cy="32" r="30" stroke="#FFD166" strokeWidth="2" fill="#FFEDCC" />
            <g transform="translate(16,16)">
              <rect x="6" y="6" width="24" height="12" rx="1.5" fill="#EF476F" />
              <rect x="10" y="20" width="16" height="6" rx="1" fill="#06D6A0" />
              <path d="M4 4 L28 28" stroke="#118AB2" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
        <h1 className="uc-title">We&apos;re building something amazing</h1>
        <p className="uc-sub">Excited to show you what&apos;s next. We&apos;re working hard — stay tuned.</p>
        <Countdown target={target} />
      </div>

    </main>
  )
}
