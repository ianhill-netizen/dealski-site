import JourneyRibbon from "./JourneyRibbon";

export default function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <div className="hero-eyebrow">Customer-driven CRM &middot; Rebuilt 2026</div>
        <h1>
          Your CRM should follow the <em>customer</em>. Not the salesperson.
        </h1>
        <p className="hero-sub">
          Dealski is the operating system for dealers who won a customer once and never want to
          lose one again. Every touchpoint, every silence, every buying signal — worked
          automatically, in the customer&apos;s own timing.
        </p>
        <div className="hero-cta-row">
          <a href="#" className="btn-primary">
            See a live customer flow →
          </a>
          <a href="#" className="btn-secondary">
            What changed?
          </a>
        </div>
        <JourneyRibbon />
      </div>
    </header>
  );
}
