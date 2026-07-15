const STAGES = [
  {
    num: "01",
    name: "Landed",
    action: (
      <>
        Enquiry received
        <br />
        13 days ago
      </>
    ),
    active: false,
  },
  {
    num: "02",
    name: "Engaged",
    action: (
      <>
        2 replies &middot; 1 call
        <br />
        7 days ago
      </>
    ),
    active: false,
  },
  {
    num: "03",
    name: "Ghosted",
    action: (
      <>
        Auto: WhatsApp
        <br />
        sent 00:02
      </>
    ),
    active: true,
  },
  {
    num: "04",
    name: "Signing",
    action: (
      <>
        Order form
        <br />
        ready to send
      </>
    ),
    active: false,
  },
  {
    num: "05",
    name: "Owning",
    action: (
      <>
        Renewal window
        <br />
        opens month 34
      </>
    ),
    active: false,
  },
];

export default function JourneyRibbon() {
  return (
    <div className="journey">
      <div className="journey-label">
        <span className="mono">CUSTOMER &middot; REBECCA J. &middot; TRANSIT CUSTOM</span>
        <span className="mono live">LIVE — 2s ago</span>
      </div>
      <div className="journey-track">
        {STAGES.map((stage) => (
          <div key={stage.num} className={`stage${stage.active ? " active" : ""}`}>
            <div className="stage-dot">{stage.num}</div>
            <div className="stage-name">{stage.name}</div>
            <div className="stage-action">{stage.action}</div>
          </div>
        ))}
      </div>
      <div className="journey-callout">
        <div className="callout-item">
          <span className="mono">Touchpoints handled</span>
          <div className="val">
            <span>14</span> auto &middot; 3 human
          </div>
        </div>
        <div className="callout-item">
          <span className="mono">Time saved this week</span>
          <div className="val">6h 20m</div>
        </div>
        <div className="callout-item">
          <span className="mono">Re-engaged this month</span>
          <div className="val">
            <span>187</span> customers
          </div>
        </div>
      </div>
    </div>
  );
}
