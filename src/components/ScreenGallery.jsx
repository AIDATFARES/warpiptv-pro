'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screens, screenSize } from '@/data/content';

/**
 * Horizontal strip of real player screenshots: slow auto-scroll that pauses on hover,
 * focus, touch, a hidden tab or the lightbox (and stays still under reduced motion),
 * arrow buttons, and a keyboard-friendly lightbox with arrows and Esc.
 */
export default function ScreenGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const hold = useRef(false);
  const dir = useRef(1);
  const count = screens.length;
  const current = screens[index];

  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !playing) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now) => {
      const dt = Math.min(now - last, 60);
      last = now;
      if (!hold.current && !open && !document.hidden) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += dir.current * 0.04 * dt;
        const max = el.scrollWidth - el.clientWidth;
        if (pos >= max) { pos = max; dir.current = -1; }
        if (pos <= 0) { pos = 0; dir.current = 1; }
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, open]);

  const nudge = (d) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: d * Math.max(260, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  const show = (i) => {
    setIndex(i);
    setOpen(true);
  };
  const pause = () => { hold.current = true; };
  const resume = () => { hold.current = false; };

  return (
    <div className="strip">
      <div className="strip__bar">
        <button type="button" className="chip strip__toggle" aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>
          <Icon name={playing ? 'pause' : 'play'} /> {playing ? 'Pause scrolling' : 'Play scrolling'}
        </button>
        <div className="strip__arrows">
          <button type="button" className="strip__arrow" onClick={() => nudge(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="strip__arrow" onClick={() => nudge(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
        </div>
      </div>
      <ul
        className="strip__track"
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        onTouchStart={pause}
        onTouchEnd={() => setTimeout(resume, 2500)}
      >
        {screens.map((s, i) => {
          const [w, h] = screenSize(s.image);
          return (
            <li key={s.id} className="strip__item">
              <button type="button" onClick={() => show(i)} aria-label={`Preview screenshot: ${s.title}`}>
                <span className="strip__media">
                  <Image src={s.image} alt={`WarpIPTV player screenshot: ${s.title}`} width={w} height={h} sizes="320px" loading={i < 3 ? 'eager' : 'lazy'} unoptimized />
                  <span className="strip__tag">{s.tag}</span>
                </span>
                <span className="strip__title">{s.title}</span>
                <span className="strip__cta">Click to preview</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`WarpIPTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
