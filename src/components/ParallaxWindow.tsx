"use client";

interface Props {
  src: string;
  alt: string;
  objectPosition?: string;
  eyebrow?: string;
  scriptTitle?: string;
  heightClass?: string;
}

/**
 * Windowed Fixed-Background Parallax Divider (Zero-JS scroll overhead!)
 * - Desktop fine-pointer: pure CSS `clip-path: inset(0)` + `position: fixed` full-screen photo
 *   that stays anchored while the viewport window glides across it at native 120fps.
 * - Mobile & tablet: clean static full-bleed cover image so native touch scrolling never janks.
 */
export default function ParallaxWindow({
  src,
  alt,
  objectPosition = "50% 50%",
  eyebrow,
  scriptTitle,
  heightClass = "h-[54vh] sm:h-[72vh] lg:h-[86vh] min-h-[380px] sm:min-h-[460px] max-h-[860px]",
}: Props) {
  return (
    <section
      aria-label={alt}
      className={`parallax-window relative w-full ${heightClass} bg-[#0F354D]`}
    >
      {/* Desktop: true fixed-viewport window revealed through clip-path: inset(0) */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition }}
        className="hidden lg:block parallax-window-media"
      />

      {/* Mobile & tablet: zero-JS full-bleed editorial image for silky 60/120Hz touch scroll */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition }}
        className="lg:hidden absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Subtle architectural scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(7, 27, 41, 0.16) 0%, rgba(7, 27, 41, 0.12) 55%, rgba(7, 27, 41, 0.42) 100%)",
        }}
      />

      {(eyebrow || scriptTitle) && (
        <div className="relative z-10 h-full max-w-[1260px] mx-auto px-6 sm:px-10 flex flex-col items-center justify-end pb-10 sm:pb-16 text-center text-white pointer-events-none">
          {eyebrow && (
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.26em] text-white/85">
              {eyebrow}
            </span>
          )}
          {scriptTitle && (
            <p className="font-script text-2xl sm:text-4xl lg:text-5xl text-white leading-[1.32] mt-2 drop-shadow-[0_4px_20px_rgba(7,27,41,0.35)]">
              {scriptTitle}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
