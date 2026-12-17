/**
 * Founder portrait with an illustrated reveal.
 *
 * Resting state is the plain photograph. Hovering, focusing or tapping opens a
 * circular spotlight that reveals the red line-art treatment of the same frame
 * while the signature is drawn on left-to-right, as if being signed.
 *
 * The reveal is decorative — it carries no information that isn't already in
 * the bio beside it — but it is wired to a real toggle rather than hover alone
 * so that keyboard and touch users can see it too.
 *
 * @module FoundersPhoto
 */
import { useState } from 'react';
import { useReducedMotion } from '../lib/hooks';

/** Natural size of the portrait, used to reserve layout space before it loads. */
const W = 738;
const H = 1312;

/** Spotlight origin, as a % of the image box — centred on the subject. */
const CX = 50;
const CY = 38;

/**
 * Where the signature sits in the frame. It was lifted from the old
 * two-person shot, where it was baked into a 1131x1600 canvas at a position
 * that no longer corresponds to anything; it is now a tight crop placed
 * explicitly, so these three numbers are the only thing that moves it.
 */
const SIGN = { right: '6%', bottom: '4%', width: '36%' };

export default function FoundersPhoto({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  // Tap-to-toggle, so the reveal is reachable on touch where there is no hover.
  const [pinned, setPinned] = useState(false);
  const on = hovered || pinned;

  return (
    <figure className={`m-0 ${className ?? ''}`}>
      <button
        type="button"
        aria-pressed={pinned}
        aria-label="Show the illustrated version of the portrait"
        className="relative block w-full cursor-pointer overflow-hidden rounded-sm border border-hairline bg-transparent p-0"
        data-cursor="link"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => setPinned((p) => !p)}
      >
        <img
          src="/founder-harish.webp"
          alt="Harish Senthilkumar, founder of Untether"
          width={W}
          height={H}
          decoding="async"
          className="block h-auto w-full"
        />

        {/* Line-art treatment — circular spotlight reveal */}
        <img
          src="/founder-art-harish.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{
            clipPath: `circle(${on ? 150 : 0}% at ${CX}% ${CY}%)`,
            transition: reduced ? undefined : 'clip-path 1000ms var(--ease-mech)',
            willChange: 'clip-path',
          }}
        />

        {/* Signature — drawn on left-to-right once the spotlight is open */}
        <img
          src="/founder-harish-sign.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute h-auto"
          style={{
            ...SIGN,
            opacity: on ? 1 : 0,
            clipPath: on ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
            transition: reduced
              ? undefined
              : on
                ? 'clip-path 800ms var(--ease-mech) 200ms, opacity 180ms linear'
                : 'opacity 200ms linear, clip-path 0ms linear 220ms',
            willChange: 'clip-path',
          }}
        />
      </button>

      <figcaption className="u-annotation mt-4 text-center lg:text-left">
        HOVER OR TAP TO REVEAL
      </figcaption>
    </figure>
  );
}
