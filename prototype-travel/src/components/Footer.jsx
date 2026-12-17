import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark" aria-hidden="true">A</span>
        <span className="brand-name">
          ALPINE EXPLORE
          <span>NEPAL</span>
        </span>
      </a>

      <div className="footer-contact">
        <span className="footer-label">Find us</span>
        <p>P.O. Box 4546<br />Kathmandu, Nepal</p>
      </div>

      <div className="footer-contact">
        <span className="footer-label">Talk to a local expert</span>
        <a href="tel:+97714700714">+977 1-4700714</a>
        <a href="mailto:info@traveltrek.asia">info@traveltrek.asia</a>
      </div>

      <div className="footer-note">
        <p>Thoughtful Himalayan journeys<br />since 1993.</p>
        <small>© 2026 Alpine Explore Nepal</small>
      </div>
    </footer>
  )
}

export default Footer
