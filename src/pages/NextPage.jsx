export default function NextPage() {
  return (
    <main className="nextPageWrap" style={{ padding: '40px 16px' }}>
      <section className="nextPanelWrap">
        <div className="nextPanel">
          <h2>What Parenting Superpower Do You Need Today?</h2>
          <div className="nextGrid">
            <a className="nextCard" href="#newborn"><span className="emoji">🍼</span><span>Survive the newborn stage</span><span className="arrow">→</span></a>
            <a className="nextCard" href="#sleep"><span className="emoji">🌙</span><span>Get help with naps and sleep</span><span className="arrow">→</span></a>
            <a className="nextCard" href="#development"><span className="emoji">🧩</span><span>Support baby development</span><span className="arrow">→</span></a>
            <a className="nextCard" href="#tantrums"><span className="emoji">😮‍💨</span><span>Navigating toddler tantrums</span><span className="arrow">→</span></a>
            <a className="nextCard" href="#solids"><span className="emoji">🍽️</span><span>Starting solid foods</span><span className="arrow">→</span></a>
            <a className="nextCard" href="#routine"><span className="emoji">⛵</span><span>Build a routine</span><span className="arrow">→</span></a>
          </div>
        </div>
      </section>
    </main>
  )
}
