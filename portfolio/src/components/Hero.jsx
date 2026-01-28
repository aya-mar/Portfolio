function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">SADKI Aya</h1>
          <h2 className="hero-profession">Full Stack Developer</h2>
          <p className="hero-tagline">
            Building digital experiences with clean code and modern design.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>

        <div className="hero-visual">
          <img src="aya-profile.jpeg" alt="Aya Sadki" className="hero-image" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
