function logo(letter, color) {
  return (
    <svg
      className="pressLogo"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="20" height="20" rx="4" fill={color} />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fontSize="11"
        fontFamily="Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
        fontWeight="700"
        fill="#fff"
      >
        {letter}
      </text>
    </svg>
  );
}

export default function SectionTwo() {
  return (
    <section className="sectionTwoWrap" id="about">
      <div className="sectionTwo">
        <div className="press">
          <div className="pressTrack">
            <span className="pressItem">{logo("H", "#FF6F61")} Headspace</span>
            <span className="pressItem">{logo("C", "#2E8BFF")} Calm</span>
            <span className="pressItem">{logo("F", "#00B0B9")} Fitbit</span>
            <span className="pressItem">{logo("M", "#1C7C54")} MyFitnessPal</span>
            <span className="pressItem">{logo("N", "#00C15A")} Noom</span>
            <span className="pressItem">{logo("P", "#111111")} Peloton</span>
            <span className="pressItem">{logo("S", "#FC4C02")} Strava</span>
            {/* duplicate for seamless loop */}
            <span className="pressItem">{logo("H", "#FF6F61")} Headspace</span>
            <span className="pressItem">{logo("C", "#2E8BFF")} Calm</span>
            <span className="pressItem">{logo("F", "#00B0B9")} Fitbit</span>
            <span className="pressItem">{logo("M", "#1C7C54")} MyFitnessPal</span>
            <span className="pressItem">{logo("N", "#00C15A")} Noom</span>
            <span className="pressItem">{logo("P", "#111111")} Peloton</span>
            <span className="pressItem">{logo("S", "#FC4C02")} Strava</span>
          </div>
        </div>

        <div className="sectionTwoContent">
          <h2>Your journey is unique.</h2>
          <p className="muted center">And your support should be, too. Showcase adapts to you with gentle nudges, smart insights, and daily encouragement.</p>
          <div className="ctaRow center">
            <a className="btn primary" href="#trial">Start your 14‑day free trial</a>
          </div>
        </div>

        {/* Decorative characters strip */}
        <div className="charactersStrip" aria-hidden="true">
          <div className="charactersMarquee">
            <svg viewBox="0 0 1200 180" preserveAspectRatio="xMidYMid slice" className="charactersSVG">
              <defs>
                <circle id="eye" r="3" fill="#1f2437"/>
                <path id="smile" d="M -8 0 q 8 8 16 0" fill="none" stroke="#1f2437" strokeWidth="2" strokeLinecap="round"/>
              </defs>
              <g transform="translate(60,114)">
                <g className="head">
                  <circle r="28" fill="#FFD8A8"/>
                  <circle cx="-18" cy="-28" r="10" fill="#FFD8A8"/>
                  <circle cx="18" cy="-28" r="10" fill="#FFD8A8"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(150,116)">
                <g className="head">
                  <circle r="26" fill="#B197FC"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#B197FC"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#B197FC"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(240,114)">
                <g className="head">
                  <circle r="24" fill="#A6E3FF"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#A6E3FF"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#A6E3FF"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(330,114)">
                <g className="head">
                  <circle r="28" fill="#FFC9C9"/>
                  <circle cx="-18" cy="-28" r="10" fill="#FFC9C9"/>
                  <circle cx="18" cy="-28" r="10" fill="#FFC9C9"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(420,116)">
                <g className="head">
                  <circle r="26" fill="#96F2D7"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#96F2D7"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#96F2D7"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(520,114)">
                <g className="head">
                  <circle r="24" fill="#FFDA6A"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#FFDA6A"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#FFDA6A"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(600,114)">
                <g className="head">
                  <circle r="28" fill="#B197FC"/>
                  <circle cx="-18" cy="-28" r="10" fill="#B197FC"/>
                  <circle cx="18" cy="-28" r="10" fill="#B197FC"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(690,116)">
                <g className="head">
                  <circle r="26" fill="#FFA8A8"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#FFA8A8"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#FFA8A8"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(780,114)">
                <g className="head">
                  <circle r="24" fill="#63E6BE"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#63E6BE"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#63E6BE"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(870,114)">
                <g className="head">
                  <circle r="28" fill="#A5D8FF"/>
                  <circle cx="-18" cy="-28" r="10" fill="#A5D8FF"/>
                  <circle cx="14" cy="-28" r="10" fill="#A5D8FF"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(960,116)">
                <g className="head">
                  <circle r="26" fill="#FFC078"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#FFC078"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#FFC078"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(1050,114)">
                <g className="head">
                  <circle r="24" fill="#D0BFFF"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#D0BFFF"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#D0BFFF"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
            </svg>
            {/* duplicate for seamless loop */}
            <svg viewBox="0 0 1200 180" preserveAspectRatio="xMidYMid slice" className="charactersSVG">
              <defs>
                <circle id="eye" r="3" fill="#1f2437"/>
                <path id="smile" d="M -8 0 q 8 8 16 0" fill="none" stroke="#1f2437" strokeWidth="2" strokeLinecap="round"/>
              </defs>
              <g transform="translate(60,114)">
                <g className="head">
                  <circle r="28" fill="#FFD8A8"/>
                  <circle cx="-18" cy="-28" r="10" fill="#FFD8A8"/>
                  <circle cx="18" cy="-28" r="10" fill="#FFD8A8"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(150,116)">
                <g className="head">
                  <circle r="26" fill="#B197FC"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#B197FC"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#B197FC"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(240,114)">
                <g className="head">
                  <circle r="24" fill="#A6E3FF"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#A6E3FF"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#A6E3FF"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(330,114)">
                <g className="head">
                  <circle r="28" fill="#FFC9C9"/>
                  <circle cx="-18" cy="-28" r="10" fill="#FFC9C9"/>
                  <circle cx="18" cy="-28" r="10" fill="#FFC9C9"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(420,116)">
                <g className="head">
                  <circle r="26" fill="#96F2D7"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#96F2D7"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#96F2D7"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(520,114)">
                <g className="head">
                  <circle r="24" fill="#FFDA6A"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#FFDA6A"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#FFDA6A"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(600,114)">
                <g className="head">
                  <circle r="28" fill="#B197FC"/>
                  <circle cx="-18" cy="-28" r="10" fill="#B197FC"/>
                  <circle cx="18" cy="-28" r="10" fill="#B197FC"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(690,116)">
                <g className="head">
                  <circle r="26" fill="#FFA8A8"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#FFA8A8"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#FFA8A8"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(780,114)">
                <g className="head">
                  <circle r="24" fill="#63E6BE"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#63E6BE"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#63E6BE"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(870,114)">
                <g className="head">
                  <circle r="28" fill="#A5D8FF"/>
                  <circle cx="-18" cy="-28" r="10" fill="#A5D8FF"/>
                  <circle cx="18" cy="-28" r="10" fill="#A5D8FF"/>
                  <use href="#eye" x="-7" y="-4"/>
                  <use href="#eye" x="7" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
              <g transform="translate(960,116)">
                <g className="head">
                  <circle r="26" fill="#FFC078"/>
                  <polygon points="-18,-16 -6,-32 8,-16" fill="#FFC078"/>
                  <polygon points="18,-16 6,-32 -8,-16" fill="#FFC078"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <line x1="-10" y1="0" x2="-22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="-10" y1="4" x2="-22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="0" x2="22" y2="-2" stroke="#1f2437" strokeWidth="2"/>
                  <line x1="10" y1="4" x2="22" y2="6" stroke="#1f2437" strokeWidth="2"/>
                </g>
              </g>
              <g transform="translate(1050,114)">
                <g className="head">
                  <circle r="24" fill="#D0BFFF"/>
                  <rect x="-18" y="-48" width="14" height="32" rx="7" fill="#D0BFFF"/>
                  <rect x="4" y="-48" width="14" height="32" rx="7" fill="#D0BFFF"/>
                  <use href="#eye" x="-6" y="-4"/>
                  <use href="#eye" x="6" y="-4"/>
                  <use href="#smile" x="0" y="6"/>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
