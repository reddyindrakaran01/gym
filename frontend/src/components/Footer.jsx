function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div>
          <a href="#home" className="brand footer-brand">
            IronCore
          </a>
          <p>Train with confidence, recover with comfort, and build a routine that lasts.</p>
        </div>
        <div>
          <h3>Quick links</h3>
          <div className="footer-links">
            <a href="#programs">Programs</a>
            <a href="#trainers">Trainers</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div>
          
          <p>hello@ironcore.fit</p>
          <p>+1 (310) 555-0147</p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 IronCore. Crafted for elite training and everyday wellness.</p>
      </div>
    </footer>
  );
}

export default Footer;
