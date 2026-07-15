import Image from "next/image";

type PlaceholderImageProps = {
  slot: string;
  prompt: string;
  aspect: "4/3" | "1/1";
  alt: string;
  tone?: "dark" | "light";
  className?: string;
  src?: string;
  priority?: boolean;
  quality?: number;
  sizes?: string;
};

export default function PlaceholderImage({
  slot,
  prompt,
  aspect,
  alt,
  tone = "dark",
  className,
  src,
  priority = false,
  quality = 85,
  sizes,
}: PlaceholderImageProps) {
  const aspectRatio = aspect.replace("/", " / ");

  if (src) {
    return (
      <div className={className} style={{ position: "relative", aspectRatio }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          quality={quality}
          sizes={sizes}
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      data-nano-prompt={prompt}
      style={{
        position: "relative",
        aspectRatio,
        background: tone === "dark" ? "var(--ink-2)" : "var(--paper)",
        overflow: "hidden",
      }}
    >
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: tone === "dark" ? 0.08 : 0.05,
        }}
      >
        <filter id={`noise-${slot}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#noise-${slot})`} />
      </svg>
      <span
        className="mono"
        style={{ position: "relative", zIndex: 1, color: "var(--mute)" }}
      >
        [BANANA &middot; {slot}]
      </span>
      <span className="sr-only">{alt}</span>
    </div>
  );
}
