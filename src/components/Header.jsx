import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <>
      {/* Announcement Bar */}
      <div className="announce">
        <a href="#trial">Try Showcase free with our 14‑day trial</a>
      </div>

      {/* Navigation */}
      <header className="nav">
        <div className="brand">
          <div className="logoS">S</div>
          <span>Showcase</span>
        </div>
        <nav className="menu">
          <a href="#features">Features & Pricing</a>
          <a href="#gifts">Gift Showcase</a>
          <a href="#blog">Blog</a>
          <Link to="/next">What’s New?</Link>
        </nav>
        <div className="actions">
          <a className="btn primary" href="#get-started">Get Started For Free</a>
        </div>
      </header>
    </>
  )
}
