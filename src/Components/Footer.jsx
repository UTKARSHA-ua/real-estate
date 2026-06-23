function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3>Real Estate</h3>
         <h1>helloS</h1>
         <h2>bye</h2>

        <p>
          We help you find homes that match your lifestyle and budget.
          Trusted by 1000+ families with 10+ years of experience in the real estate market.
        </p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-extra">

          <div className="footer-box">
            <h4>📍 Office</h4>
            <p>Pune, Maharashtra, India</p>
          </div>

          <div className="footer-box">
            <h4>📞 Call Us</h4>
            <p>+91 98765 43210</p>
          </div>

          <div className="footer-box">
            <h4>✉ Email</h4>
            <p>support@realestate.com</p>
          </div>

        </div>

        <div className="footer-social">
          <p>Follow us for latest property updates:</p>
          <span>Facebook | Instagram | LinkedIn</span>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Real Estate. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;