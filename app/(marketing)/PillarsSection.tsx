import PlaceholderImage from "@/components/PlaceholderImage";
import { IMAGE_SLOTS } from "@/lib/slots";

const PILLARS = [
  {
    num: "01 / SIGNAL",
    title: "Signal",
    slot: IMAGE_SLOTS["pillar-signal"],
    body: "Every customer, live. Buying-intent scoring from real activity — not gut feel. See who's warm before your competition does.",
  },
  {
    num: "02 / TRINITY",
    title: "Trinity",
    slot: IMAGE_SLOTS["pillar-trinity"],
    body: "Automated voice, SMS and WhatsApp working the moments a human can't. Harry re-engages the ghosts. Renewals arrive before the customer thinks about switching.",
  },
  {
    num: "03 / TWIN",
    title: "Twin",
    slot: IMAGE_SLOTS["pillar-twin"],
    body: "Your commercial reality — real margin, real profit per sale, real ROAS. Google Ads, stock, sold vehicles, all one number that means what it says.",
  },
];

export default function PillarsSection() {
  return (
    <section id="pillars" className="pillars-section">
      <div className="container">
        <div className="section-eyebrow" style={{ color: "var(--signal-2)" }}>
          What&apos;s inside
        </div>
        <h2 className="section-title">Three systems. One customer.</h2>
        <p className="section-lede">
          Built by a dealer who runs it every day, refined for the ones who don&apos;t have time
          to build their own.
        </p>
        <div className="pillars">
          {PILLARS.map((pillar) => (
            <div className="pillar" key={pillar.title}>
              <div className="pillar-num">{pillar.num}</div>
              <PlaceholderImage
                className="pillar-img"
                slot={pillar.slot.slot}
                prompt={pillar.slot.prompt}
                aspect={pillar.slot.aspect}
                alt={pillar.slot.alt}
                tone={pillar.slot.tone}
                src={pillar.slot.src}
                priority={pillar.slot.slot === "pillar-signal"}
                quality={85}
                sizes="(max-width: 860px) 100vw, 33vw"
              />
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
