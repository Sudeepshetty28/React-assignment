import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hero-tag">Always Open For Business</p>

        <h1>
          The thinkers and doers were changing the status Quo with us.
        </h1>

        <p className="hero-desc">
          Helping companies and individuals create meaningful experiences
          through design, strategy and innovation.
        </p>

        <button className="hero-btn">Get Started</button>
      </div>

      <div className="hero-right">
        <div className="circle circle1">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
          />
        </div>

        <div className="circle circle2">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="profile"
          />
        </div>

        <div className="circle circle3">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt="profile"
          />
        </div>

        <div className="shape"></div>
      </div>
    </section>
  );
}

export default Hero;