'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

type Props = {
  src: string;
  alt: string;
  /** Image width / height, so overlays stay pinned to the same spot of the photo at any screen size. */
  ratio: number;
  /** Focal point used for cropping, as fractions (0..1). Matches CSS object-position. */
  focusX?: number;
  focusY?: number;
  /** Optional looping background clip. The photo stays as poster and fallback. */
  videoSrc?: string;
  /** Class for the moving box (e.g. slow zoom or scroll parallax). */
  boxClassName?: string;
  /** Style for the outer frame (defaults to filling the parent). */
  frameStyle?: CSSProperties;
  /** Motion layers, positioned in % of the photo itself. */
  children?: ReactNode;
};

/**
 * A full-bleed photo that can carry small motion layers (sun glow, steam, birds)
 * and, when a clip is supplied, a muted looping video on top of it.
 * Video is skipped for people who ask for reduced motion or less data.
 */
export default function LivingPhoto({ src, alt, ratio, focusX = 0.5, focusY = 0.5, videoSrc, boxClassName, frameStyle, children }: Props) {
  const [playVideo, setPlayVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (!videoSrc) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lowData = !!conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '');
    // Deciding after mount keeps server and client markup the same.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!reduce && !lowData) setPlayVideo(true);
  }, [videoSrc]);

  const boxStyle = {
    '--ar': ratio,
    '--fx': focusX,
    '--fy': focusY,
  } as CSSProperties;

  return (
    <div className="lp-frame" style={frameStyle}>
      <div className={'lp-box' + (boxClassName ? ' ' + boxClassName : '')} style={boxStyle}>
        <img src={src} alt={alt} />
        {playVideo && videoSrc && (
          <video
            src={videoSrc}
            poster={src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlaying={() => setVideoReady(true)}
            style={{ opacity: videoReady ? 1 : 0, transition: 'opacity 1.2s ease' }}
          />
        )}
        {!videoReady && children}
      </div>
    </div>
  );
}

/** Soft pulsing glow, e.g. a setting sun or a candle. Position and size are % of the photo. */
export function Glow({ x, y, size, color, kind = 'sun' }: { x: number; y: number; size: number; color: string; kind?: 'sun' | 'flame' }) {
  return (
    <span
      aria-hidden="true"
      className={kind === 'flame' ? 'lp-flame' : 'lp-sun'}
      style={{ left: x + '%', top: y + '%', width: size + '%', background: `radial-gradient(circle, ${color} 0%, transparent 65%)` }}
    />
  );
}

/** Rising steam, anchored at the point it rises from. */
export function Steam({ x, y, size = 2.4, delay = 0 }: { x: number; y: number; size?: number; delay?: number }) {
  return (
    <span aria-hidden="true" className="lp-steam" style={{ left: x + '%', top: y + '%', width: size + '%' }}>
      {[0, 1, 2].map((i) => (
        <i key={i} style={{ animationDelay: delay + i * 1.4 + 's' }} />
      ))}
    </span>
  );
}

/** Slow light haze drifting across the sky. `height` is % of the photo from the top. */
export function Haze({ height }: { height: number }) {
  return <span aria-hidden="true" className="lp-haze" style={{ height: height + '%' }} />;
}

/** A small bird gliding across the frame. */
export function Bird({ y, scale = 1, duration = 38, delay = 0 }: { y: number; scale?: number; duration?: number; delay?: number }) {
  return (
    <span aria-hidden="true" className="lp-bird" style={{ top: y + '%', animationDuration: duration + 's', animationDelay: delay + 's' }}>
      <svg viewBox="0 0 24 10" style={{ width: 1.6 * scale + '%' }}>
        <path d="M1 6 Q6 0 12 6 Q18 0 23 6" fill="none" stroke="rgba(28,30,24,0.7)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
