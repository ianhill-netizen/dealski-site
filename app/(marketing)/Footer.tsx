export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo-mark" style={{ color: "var(--paper)" }}>
              Dealski
            </div>
            <p>
              The customer-driven CRM. A product of Autosecure Technologies Ltd, Pencoed, Wales.
              Autosecure Technologies Ltd &middot; FCA 668283 &middot; Company 07170662
            </p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Product</h4>
              <a href="#">Signal</a>
              <a href="#">Trinity</a>
              <a href="#">Twin</a>
              <a href="#">Pricing</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">Autosecure</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AUTOSECURE TECHNOLOGIES LTD</span>
          <span>MADE IN WALES &middot; SHIPPED WORLDWIDE</span>
        </div>
      </div>
    </footer>
  );
}
