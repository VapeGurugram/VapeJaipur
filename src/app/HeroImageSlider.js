'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const AUTOPLAY_MS = 4500;

export default function HeroImageSlider({ images }) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [count, paused, reduceMotion, index]);

  return (
    <div
      className="jp-hero-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="jp-hero-slides">
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={1200}
            height={900}
            sizes="(max-width: 900px) 100vw, 50vw"
            className={`jp-hero-slide-img ${i === index ? 'is-active' : ''}`}
            priority={i === 0}
            aria-hidden={i !== index}
          />
        ))}
      </div>
      <div className="jp-hero-stand" aria-hidden="true"></div>

      {count > 1 && (
        <div className="jp-hero-dots">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={`jp-hero-dot ${i === index ? 'is-active' : ''}`}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
