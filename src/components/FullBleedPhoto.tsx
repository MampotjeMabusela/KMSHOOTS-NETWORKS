import Image from "next/image";

type FullBleedPhotoProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  /** Soften the photo so overlay copy stays readable */
  dim?: boolean;
  /**
   * Focal point for the crop, e.g. "68% 28%" — keeps faces / subjects
   * beautifully framed when covering a wide canvas.
   */
  focus?: string;
};

/**
 * Full-canvas cinematic header background.
 * Covers the whole stage edge-to-edge, cropped to a deliberate focal point.
 */
export function FullBleedPhoto({
  src,
  alt,
  priority = false,
  className = "",
  dim = false,
  focus = "50% 30%",
}: FullBleedPhotoProps) {
  return (
    <div
      className={`absolute inset-0 h-full w-full overflow-hidden bg-ink ${className}`}
    >
      {/* Soft atmosphere underlayer */}
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        priority={priority}
        quality={90}
        className="scale-110 object-cover opacity-40 blur-3xl"
        style={{ objectPosition: focus }}
      />

      {/* Primary photograph — sharp, full-bleed, professionally focused */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        priority={priority}
        quality={100}
        className={`object-cover ${dim ? "opacity-80" : "opacity-95"}`}
        style={{
          objectPosition: focus,
          filter: "contrast(1.06) saturate(1.05) brightness(0.98)",
        }}
      />

      {/* Cinematic grade — left holds text, right reveals the photograph */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/50" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.35)]" />
    </div>
  );
}
