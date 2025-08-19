export default function Hero() {
  return (
    <div className="heroWrap">
      <section className="hero">
        <div className="heroText">
          <h1>
            Grow Confidently
            <br /> with <span className="accent">Showcase</span>
          </h1>
          <p className="subtitle">
            Your all‑in‑one wellness companion. Personalized guidance, smart tracking,
            and around‑the‑clock tips—tailored to you.
          </p>
          <div className="ctaRow">
            <a className="btn primary" href="#get-started">Get Started Free</a>
            <a className="btn ghost" href="#learn">Learn More</a>
          </div>
          <p className="small">Available on iOS and Android</p>
        </div>

        <div className="heroVisual">
          <div className="glow" />
          <div className="phone left">
            <div className="notch" />
            <div className="screen">
              <div className="card">
                <div className="dot" />
                <div>
                  <strong>Daily Check‑in</strong>
                  <p className="muted">How are you feeling today?</p>
                </div>
              </div>
              <div className="list">
                <div className="listItem">Hydration • 3/8 glasses</div>
                <div className="listItem">Sleep • 6h 20m</div>
                <div className="listItem">Steps • 5,412</div>
              </div>
            </div>
          </div>

          <div className="phone right">
            <div className="notch" />
            <div className="screen alt">
              <div className="badge">Coach Tip</div>
              <h3>Short walk this afternoon?</h3>
              <p className="muted">
                A 10‑minute walk can boost energy and focus.
              </p>
              <button className="btn primary block">Start 10‑min Walk</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
