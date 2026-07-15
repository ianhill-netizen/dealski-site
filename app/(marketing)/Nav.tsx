export default function Nav() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="logo">
          <div className="logo-mark">Dealski</div>
          <div className="logo-by">by Autosecure</div>
        </div>
        <div className="nav-links">
          <a href="#shift">The shift</a>
          <a href="#pillars">Product</a>
          <a href="#autosecure">Autosecure</a>
          <a href="#">Pricing</a>
        </div>
        <a href="#" className="nav-cta">
          Book a demo
        </a>
      </div>
    </nav>
  );
}
