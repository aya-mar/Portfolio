function Header() {
  return (
    <header className="header">
      <div className="container nav-container">
        <a href="#hero" className="logo">Aya.dev</a>

        <nav className="nav">
          <ul className="nav-list">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
        </nav>

        <button className="mobile-nav-toggle" aria-label="Toggle navigation">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
}

export default Header;
