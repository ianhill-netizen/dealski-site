import PlaceholderImage from "@/components/PlaceholderImage";
import { IMAGE_SLOTS } from "@/lib/slots";

export default function AutosecureSection() {
  const slot = IMAGE_SLOTS["autosecure-mark"];

  return (
    <section id="autosecure" className="parent">
      <div className="container">
        <div className="parent-inner">
          <PlaceholderImage
            className="parent-visual"
            slot={slot.slot}
            prompt={slot.prompt}
            aspect={slot.aspect}
            alt={slot.alt}
            tone={slot.tone}
            src={slot.src}
            quality={85}
            sizes="(max-width: 860px) 100vw, 45vw"
          />
          <div>
            <div className="section-eyebrow">The parent company</div>
            <h2>Dealski is one product in the Autosecure stack.</h2>
            <p>
              Autosecure Technologies builds practitioner-founded software for regulated
              commercial industries — starting where the paperwork is heaviest and the customer
              expectation is highest. Dealski is our flagship. Others are on the way.
            </p>
            <div className="parent-brands">
              <span>Dealski</span>
              <span>&middot; <a href="https://vansales.com">Vansales.com</a></span>
              <span>&middot; More soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
