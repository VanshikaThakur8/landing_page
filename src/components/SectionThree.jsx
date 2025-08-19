export default function SectionThree() {
  return (
    <section className="sectionThreeWrap" id="next">
      <div className="sectionThree">
        {/* Floating chat bubbles */}
        <div className="chatBubbles">
          <div className="chatBubble bubble1">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face" alt="Sarah" />
            </div>
            <div className="bubbleContent">
              <span>How do I know I can trust Showcase?</span>
              <button className="addBtn">+</button>
            </div>
          </div>

          <div className="chatBubble bubble2">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="Michael" />
            </div>
            <div className="bubbleContent">
              <span>How is Showcase different from ChatGPT or other parenting apps?</span>
              <button className="addBtn">+</button>
            </div>
          </div>

          <div className="chatBubble bubble3">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face" alt="Emma" />
            </div>
            <div className="bubbleContent">
              <span>What can't I ask Showcase?</span>
              <button className="addBtn">+</button>
            </div>
          </div>

          <div className="chatBubble bubble4">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face" alt="David" />
            </div>
            <div className="bubbleContent">
              <span>Do I need to track everything for Showcase to work?</span>
              <button className="addBtn">+</button>
            </div>
          </div>

          <div className="chatBubble bubble5">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face" alt="Jessica" />
            </div>
            <div className="bubbleContent">
              <span>Are you going to keep my kids' data private?</span>
              <button className="addBtn">+</button>
            </div>
          </div>
        </div>

        {/* Main heading */}
        <div className="mainHeading">
          <h2>We're Here to Make Things Clear</h2>
        </div>

        {/* Decorative elements */}
        <div className="floatingShapes">
          <div className="shape shape1"></div>
          <div className="shape shape2"></div>
          <div className="shape shape3"></div>
          <div className="shape shape4"></div>
        </div>
      </div>
    </section>
  );
}
