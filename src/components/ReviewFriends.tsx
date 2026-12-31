import { useEffect, useRef } from 'react';
import './ReviewFriends.css';

const charcoal = '#28251f';
const paper = '#fff9e9';

export function ReviewFriend({ panda = false }: { panda?: boolean }) {
  const coat = panda ? paper : '#aba394';
  const friend = (
    <svg aria-hidden="true" className={panda ? 'review-friend review-panda' : 'review-friend'} width="30" height="29" viewBox="0 0 160 154" stroke={charcoal} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" fill={coat}>
      <defs>
          <filter x="-40%" width="180%" id={panda ? "panda-fur" : "raccoon-fur"} colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
            <feComposite in2="grain" operator="arithmetic" k1="0" k2="1" k3=".32" k4="-.16" result="shaded" />
            <feComposite in="shaded" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      <ellipse cx="79" cy="147" rx="38" ry="3.5" fill="#95846b" stroke="none" opacity=".22" />
      <g filter={panda ? "url(#panda-fur)" : "url(#raccoon-fur)"}>
        {!panda && (
          <g className="striped-tail">
            <path d="M58 131Q19 135 7 99C-2 60 31 75 38 96Q45 115 62 113Z" />
            <path fill={charcoal} d="M7 99Q13 82 29 83C15 69 0 73 7 99ZM15 114Q19 98 36 94L40 103Q25 107 24 122ZM34 127Q34 114 46 110L54 113Q44 118 45 130Z" />
          </g>
        )}
        <path fill={panda ? charcoal : coat} d="M89 75Q108 92 119 84Q127 77 131 85C135 97 115 106 99 102" />
        <path fill={charcoal} d="M118 85Q125 77 131 85Q134 92 124 96Q119 94 124 90Q116 92 118 85Z" />
        <path fill={panda ? charcoal : coat} d="M57 67Q41 89 49 123L54 139Q70 145 75 132L87 131Q87 144 105 140L104 133Q119 107 98 67Z" />
        <path fill={paper} opacity={panda ? 1 : .55} stroke="none" d="M78 75C58 92 65 128 82 130C120 136 105 82 90 74Z" />
        <path fill={charcoal} d="M54 138Q73 135 76 146Q51 149 54 138ZM88 137Q106 131 111 143Q87 147 88 137Z" />
        <path fill={panda ? charcoal : coat} d="M56 76Q36 98 58 111L67 108Q58 99 63 91" />
        <path fill={charcoal} d="M56 109Q65 103 68 110Q70 116 63 117Q57 117 56 109Z" />
        <g className="friend-head">
          {panda ? (
            <g fill={charcoal}>
              <circle cx="45" cy="23" r="16" /><circle cx="111" cy="17" r="15" />
            </g>
          ) : <>
            <path d="M40 43Q20 -4 60 19L90 16Q115 -15 113 33" />
            <path fill={charcoal} d="M42 29Q35 13 50 23ZM100 17Q108 4 106 21Z" />
          </>}
          <path d={panda
            ? 'M32 49C30 5 106 -7 121 37C143 84 27 96 32 49Z'
            : 'M25 59Q35 49 39 36C50 9 94 2 112 27Q121 39 133 41L130 46L133 48Q120 68 94 73Q61 83 28 63L32 61Z'} />
          {!panda && <path fill={paper} stroke="none" d="M28 59C48 55 50 22 78 29L87 47L92 45Q86 14 110 29L130 42L102 57L70 61Z" />}
          <g fill={charcoal} stroke="none">
            {panda ? <>
              <ellipse cx="66" cy="45" rx="14" ry="17" transform="rotate(32 66 45)" />
              <ellipse cx="104" cy="39" rx="12" ry="16" transform="rotate(-23 104 39)" />
              <path stroke="#eaa598" strokeWidth="4" d="M48 57l6 -1M111 51l5 -1" />
            </> : <>
              <path d="M40 60C58 54 60 26 79 34C101 49 70 80 40 60ZM130 44C114 43 103 20 94 34C87 48 116 68 130 44Z" />
              <path stroke="#837a6d" strokeWidth="1.6" d="M65 24l-3 -3M75 23l-4 -5M82 20l-1 -4M86 27l2 -5M48 37l-4 4" />
            </>}
            <ellipse cx="91" cy="60" rx="15" ry="11" fill={paper} transform="rotate(-12 91 60)" />
            <ellipse cx="95" cy="54" rx="5.7" ry="4" />
            <path d="M95 57Q94 69 85 63" fill="none" stroke={charcoal} strokeWidth="2" />
            <g className="friend-eyes">
              <ellipse cx="75" cy="46" rx="4.6" ry="6.5" fill="#0f0d0b" />
              <ellipse cx="102" cy="41" rx="4.4" ry="6" fill="#0f0d0b" />
              <circle cx="76" cy="43" r="1.9" fill="white" /><circle cx="103" cy="38" r="1.8" fill="white" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );

  return panda ? friend : (
    <span className="review-start">
      {friend}
      <TravellingFlower />
    </span>
  );
}

function TravellingFlower() {
  const flower = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const stem = flower.current!;
    const raccoon = stem.parentElement!;
    const panda = document.querySelector('.review-panda');
    if (!panda) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const smooth = (n: number) => n * n * (3 - 2 * n);

    const update = () => {
      const start = raccoon.getBoundingClientRect();
      const end = panda.getBoundingClientRect();
      const distance = end.top - start.top;
      const viewport = window.innerHeight;
      const progress = clamp(-start.top / distance);
      const leave = smooth(clamp(window.scrollY / 90));
      const descend = smooth(clamp((window.scrollY - 70) / 125));
      // Stay in the left gutter until the empty space beneath the last line.
      const level = viewport * 0.25 + Math.max(viewport * 0.5, viewport * 0.75 - 135) * progress;
      const arrive = reduced.matches ? 1 : smooth(clamp((level - end.top) / 100));
      const travel = leave * (1 - arrive);
      const x = -36 * travel + (end.left - start.left - 18) * arrive;
      const y = Math.min(distance, Math.max(0, level - start.top)) * travel * descend
        + distance * arrive - 21 * Math.sin(Math.PI * leave) * (1 - arrive);
      stem.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${-40 * arrive}deg) scale(${1 + 0.28 * travel})`;
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    reduced.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return (
    <svg ref={flower} aria-hidden="true" className="review-flower" width="30" height="29"
      viewBox="0 0 160 154" stroke={charcoal} strokeWidth="2.2" strokeLinecap="round">
      <path d="M121 113L142 49" />
      <g transform="translate(142 49)" fill="#f28d9f">
        {[0, 72, 144, 216, 288].map(angle => (
          <ellipse key={angle} cy="-8" rx="4.6" ry="8.4" transform={`rotate(${angle + 12})`} />
        ))}
        <circle r="4" fill="#edbd63" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
