export default function BlogSection() {
  return (
    <section className="blogSectionWrap">
      <div className="blogSection">
        <div className="blogHeader">
          <p className="blogSubtitle">Stay in the loop with Showcase's newsletter</p>
          <h2>Explore the Showcase Blog</h2>
        </div>

        <div className="blogCategories">
          <button className="categoryBtn active">Development</button>
          <button className="categoryBtn">Feeding</button>
          <button className="categoryBtn">Health</button>
          <button className="categoryBtn">News</button>
          <button className="categoryBtn">Pregnancy</button>
          <button className="categoryBtn">Sleep</button>
        </div>

        <div className="blogGrid">
          <article className="blogCard">
            <div className="blogImage">
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop" alt="Baby Witching Hour" />
            </div>
            <div className="blogContent">
              <h3>Baby Witching Hour: What It Is, When and Why It Happens, and How to Manage It</h3>
            </div>
          </article>

          <article className="blogCard">
            <div className="blogImage">
              <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&h=250&fit=crop" alt="Sleep Guide" />
            </div>
            <div className="blogContent">
              <h3>1 Month Old Sleep Guide: Bedtime and Nap Schedules</h3>
            </div>
          </article>

          <article className="blogCard">
            <div className="blogImage">
              <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop" alt="Sleep Schedule" />
            </div>
            <div className="blogContent">
              <h3>16 Month Old Sleep Schedule: How Much Should a 16 Month Old Sleep?</h3>
            </div>
          </article>
        </div>

        <div className="blogCTA">
          <button className="btn primary">Explore the blog</button>
        </div>
      </div>
    </section>
  );
}
