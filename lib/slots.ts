export type ImageSlot = {
  slot: string;
  aspect: "4/3" | "1/1";
  tone: "dark" | "light";
  alt: string;
  prompt: string;
  src?: string;
};

export const IMAGE_SLOTS = {
  "pillar-signal": {
    slot: "pillar-signal",
    aspect: "4/3",
    tone: "dark",
    alt: "Abstract visualisation of live customer buying signals",
    prompt:
      "Abstract dark navy interface visualisation, glowing amber and coral data points on dark grid, sparse constellation of customer signals, minimalist, cinematic depth of field, dark bg #0B1220, orange accents #FF5B3A, no text, editorial photography",
    src: "/images/pillar-signal.png",
  },
  "pillar-trinity": {
    slot: "pillar-trinity",
    aspect: "4/3",
    tone: "dark",
    alt: "Three light streams converging, representing voice, SMS and WhatsApp",
    prompt:
      "Close-up macro of three interweaving light streams in ember, amber and white against deep navy, symbolising voice/SMS/WhatsApp converging, motion blur trails, elegant abstract, no text, cinematic lighting",
    src: "/images/pillar-trinity.png",
  },
  "pillar-twin": {
    slot: "pillar-twin",
    aspect: "4/3",
    tone: "dark",
    alt: "Two mirrored geometric structures representing commercial reality and its digital twin",
    prompt:
      "Isometric abstract render of two mirrored geometric structures in dark navy and warm cream, one real one reflected, subtle ember highlight where they meet, minimalist product photography, no text",
    src: "/images/pillar-twin.png",
  },
  "autosecure-mark": {
    slot: "autosecure-mark",
    aspect: "1/1",
    tone: "light",
    alt: "Architectural detail representing Autosecure, the parent company",
    prompt:
      "Architectural close-up of modernist brutalist concrete facade in warm cream tones, single deep navy inset panel, small ember-orange marker, natural daylight, editorial architecture photography, no signage",
    src: "/images/autosecure-mark.png",
  },
} as const satisfies Record<string, ImageSlot>;

export type ImageSlotKey = keyof typeof IMAGE_SLOTS;
