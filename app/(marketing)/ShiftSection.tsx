const OLD_ITEMS = [
  "Salesperson logs an activity",
  'Deal moves stage when someone updates it',
  'Follow-ups sit in a "task" that gets snoozed',
  "Post-sale is somebody else's problem",
  "Renewal window is a spreadsheet reminder",
  "The customer is a row in a report",
];

export default function ShiftSection() {
  return (
    <section id="shift">
      <div className="container">
        <div className="section-eyebrow">The shift</div>
        <h2 className="section-title">
          Sales CRMs organise your team. Dealski organises the customer.
        </h2>
        <p className="section-lede">
          A pipeline dashboard tells you which deals your salespeople remembered to update. A
          customer graph tells you who actually needs you today — and why they&apos;ll ghost if
          you don&apos;t move.
        </p>
        <div className="compare">
          <div className="compare-col old">
            <h3>Traditional CRM</h3>
            <ul>
              {OLD_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="compare-col new">
            <h3>
              Dealski <span>Customer-driven</span>
            </h3>
            <ul>
              <li>
                <strong>The customer&apos;s behaviour</strong> triggers the workflow
              </li>
              <li>
                Stage changes when the <strong>customer</strong> does — not when someone
                remembers
              </li>
              <li>
                Silence <strong>is</strong> a trigger. Ghosted 14 days = Harry engaged
                automatically
              </li>
              <li>
                Post-sale is where the next sale lives. Every mile, every service, tracked
              </li>
              <li>
                Renewal opens the month it should — the customer decides, we&apos;re ready
              </li>
              <li>The customer is a live signal on the whole team&apos;s screen</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
