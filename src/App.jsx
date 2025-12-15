import './App.css'

function App() {
  const paths = [
    { d: "M -120 230 C 140 185 420 175 920 230", opacity: 0.5, width: 2.1 },
    { d: "M -115 246 C 150 200 425 188 915 246", opacity: 0.6, width: 2.3 },
    { d: "M -110 262 C 160 214 430 206 910 262", opacity: 0.35, width: 2 },
    { d: "M -105 278 C 170 228 440 222 905 278", opacity: 0.3, width: 1.9 },
    { d: "M -100 214 C 155 182 435 174 900 214", opacity: 0.45, width: 2.5 },
    { d: "M -95 198 C 165 170 445 162 895 198", opacity: 0.3, width: 1.9 },
    { d: "M -110 294 C 175 252 445 244 910 294", opacity: 0.25, width: 1.8 },
    { d: "M -105 310 C 190 268 455 258 905 310", opacity: 0.35, width: 2.2 },
    { d: "M -100 328 C 200 282 460 272 900 328", opacity: 0.2, width: 1.7 },
    { d: "M -95 346 C 210 298 470 290 895 346", opacity: 0.3, width: 2 }
  ]

  return (
    <div className="premium-page">
      <div className="premium-background">
        <div className="lines-container">
          <svg
            className="lines-svg"
            viewBox="0 0 800 400"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="whiteGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="40%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g className="lines-group">
              {paths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  stroke="url(#whiteGradient)"
                  fill="none"
                  strokeLinecap="round"
                  style={{
                    opacity: p.opacity,
                    strokeWidth: p.width
                  }}
                />
              ))}
            </g>
          </svg>
        </div>
        <div className="glow-spot top-right" />
        <div className="glow-spot bottom-left" />
      </div>

      <main className="content-wrapper">
        <div className="glass-card">
          <div className="pill-badge">Coming Soon</div>

          <h1 className="hero-title">
            Victor <span className="text-gradient">Rodriguez-Lopez</span>
          </h1>

          <p className="hero-subtitle">
            We are crafting a digital experience that blends science, innovation, and human perception. Something extraordinary is on the horizon.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
