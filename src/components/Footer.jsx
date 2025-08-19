export default function Footer() {
  return (
    <footer className="footerWrap">
      <div className="footer">
        {/* Colorful characters strip */}
        <div className="footerCharacters">
          <div className="character char1"></div>
          <div className="character char2"></div>
          <div className="character char3"></div>
          <div className="character char4"></div>
          <div className="character char5"></div>
          <div className="character char6"></div>
          <div className="character char7"></div>
        </div>

        <div className="footerContent">
          {/* Newsletter section */}
          <div className="footerNewsletter">
            <p>Stay in the loop with Showcase's newsletter</p>
            <div className="newsletterForm">
              <input type="email" placeholder="Email" className="emailInput" />
              <button className="btn primary">Sign up</button>
            </div>
          </div>

          {/* Footer links */}
          <div className="footerLinks">
            <div className="linkColumn">
              <a href="#blog">Blog</a>
              <a href="#pricing">Pricing</a>
              <a href="#editorial">Editorial Process</a>
            </div>
            <div className="linkColumn">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#support">Support</a>
            </div>
            <div className="linkColumn">
              <div className="appDownload">
                <p>Get the App</p>
                <a href="#" className="appStoreBtn">
                  <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on App Store" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="footerBottom">
          <div className="footerLogo">
            <span className="logoText">Showcase</span>
          </div>
          <div className="copyright">
            <p>© 2025 Showcase</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
