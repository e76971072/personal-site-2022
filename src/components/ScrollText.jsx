import { useEffect, useRef } from 'react';

// A statement whose words light up one by one as it scrolls through the viewport,
// in the style of Apple's product pages. Each word gets data-lit once reached.
export default function ScrollText({ text, label }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const spans = el.querySelectorAll('.lit-word');
    const lightAll = () => spans.forEach((s) => { s.dataset.lit = 'true'; });

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      lightAll();
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const lit = Math.round(progress * spans.length);
      spans.forEach((s, i) => { s.dataset.lit = i < lit ? 'true' : 'false'; });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [text]);

  return (
    <section className="statement frame" aria-label={label}>
      {label && <p className="mono-caps muted statement-label">{label}</p>}
      <p className="statement-text" ref={ref}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="lit-word">{w}{i < words.length - 1 ? ' ' : ''}</span>
        ))}
      </p>
    </section>
  );
}
