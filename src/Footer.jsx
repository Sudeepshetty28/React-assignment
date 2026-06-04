import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-column">
        <h4>Company</h4>
        <p>Home</p>
        <p>Studio</p>
        <p>Service</p>
        <p>Blog</p>
      </div>

      <div className="footer-column">
        <h4>Terms & Policies</h4>
        <p>Privacy Policy</p>
        <p>Terms & Conditions</p>
        <p>Explore</p>
        <p>Accessibility</p>
      </div>

      <div className="footer-column">
        <h4>Follow Us</h4>
        <p>Instagram</p>
        <p>LinkedIn</p>
        <p>Youtube</p>
        <p>Twitter</p>
      </div>

      <div className="footer-column">
        <h4>Contact</h4>
        <p>1498v Fulton St, STE</p>
        <p>2D Chicago, IL 6367</p>
        <p>(123) 456789000</p>
        <p>info@elementum.com</p>
      </div>
    </footer>
  );
}

export default Footer;