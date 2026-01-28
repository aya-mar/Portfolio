const socials = [
  {
    name: "GitHub",
    url: "https://github.com/aya-mar",
    icon: "fab fa-github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/aya-sadki/",
    icon: "fab fa-linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/aya._.mar/?next=",
    icon: "fab fa-instagram",
  },
];

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <p className="contact-text">
          I'm currently open to new opportunities. Whether you have a question or just
          want to say hi, I'll try my best to get back to you!
        </p>

        <a
          href="mailto:aya.sadki.23@ump.ac.ma"
          className="btn btn-primary contact-btn"
        >
          Say Hello
        </a>

        <div className="social-links">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
