import React, { useEffect, useState, useCallback } from 'react';

interface FeelingsToTreasureTrailProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

interface NodeBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

interface Footprint {
  x: number;
  y: number;
  angle: number;
  opacity: number;
  isLeft: boolean;
}

export function FeelingsToTreasureTrail({ containerRef }: FeelingsToTreasureTrailProps) {
  const [footprints, setFootprints] = useState<Footprint[]>([]);

  const computeTrail = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const width = container.offsetWidth;

    const cardEls = Array.from(
      container.querySelectorAll<HTMLElement>('[data-journey-card]')
    );
    const endEl = container.querySelector<HTMLElement>('[data-journey-end]');

    if (cardEls.length < 2) {
      setFootprints([]);
      return;
    }

    const toBox = (el: HTMLElement): NodeBox => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
        width: r.width,
        height: r.height,
      };
    };

    const boxes: NodeBox[] = cardEls.map(toBox);
    if (endEl) boxes.push(toBox(endEl));

    const isDesktop = width >= 768;
    const segmentPaths: string[] = [];

    for (let i = 0; i < boxes.length - 1; i++) {
      const a = boxes[i];
      const b = boxes[i + 1];

      if (isDesktop) {
        if (i === 0) {
          // Section 1 -> Section 2: Starts from upper-right of Card 1, curves cleanly across open space to Card 2's upper-left
          const sx = a.left + a.width * 0.72;
          const sy = a.top - 14;
          const ex = b.left - 12;
          const ey = b.top + 38;
          segmentPaths.push(
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + 18).toFixed(1)} ${(sy - 32).toFixed(1)}, ${(ex - 38).toFixed(1)} ${(ey - 28).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );
        } else if (i === 1) {
          // Section 2 -> Section 3: Starts from right side of Card 2, walks cleanly across the open sky above Card 3 down to Card 3's top
          const sx = a.right + 12;
          const sy = a.top + 46;
          const ex = b.left + b.width * 0.46;
          const ey = b.top - 14;
          segmentPaths.push(
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + 52).toFixed(1)} ${(sy - 18).toFixed(1)}, ${(ex - 26).toFixed(1)} ${(ey - 50).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );
        } else if (i === 2) {
          // Section 3 -> Section 4: Starts from upper-right of Card 3, curves up into upper-left of Card 4
          const sx = a.left + a.width * 0.74;
          const sy = a.top - 14;
          const ex = b.left - 12;
          const ey = b.top + 36;
          segmentPaths.push(
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + 20).toFixed(1)} ${(sy - 28).toFixed(1)}, ${(ex - 34).toFixed(1)} ${(ey - 24).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );
        } else if (i === 3) {
          // Section 4 -> Section 5: Starts from lower-right of Card 4, swoops playfully below Card 5 to its bottom
          const sx = a.right + 12;
          const sy = a.bottom - 38;
          const ex = b.left + b.width * 0.5;
          const ey = b.bottom + 14;
          segmentPaths.push(
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + 44).toFixed(1)} ${(sy + 26).toFixed(1)}, ${(ex - 34).toFixed(1)} ${(ey + 36).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );
        } else {
          // Section 5 -> Memory Circle: Starts from right side of Card 5, curves gently into the left edge of the circular photo
          const sx = a.right + 12;
          const sy = a.top + a.height * 0.44;
          const ex = b.left - 14;
          const ey = b.top + b.height * 0.5;
          const mx = (sx + ex) / 2;
          segmentPaths.push(
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${mx.toFixed(1)} ${(sy - 28).toFixed(1)}, ${mx.toFixed(1)} ${(ey + 22).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );
        }
      } else {
        // Mobile: weave through the 48px vertical gaps between alternating left/right cards
        const sx = a.left + a.width * (i % 2 === 0 ? 0.62 : 0.38);
        const sy = a.bottom + 8;
        const ex = b.left + b.width * (i % 2 === 0 ? 0.42 : 0.58);
        const ey = b.top - 8;
        const dy = ey - sy;
        const swing = i % 2 === 0 ? 22 : -22;
        segmentPaths.push(
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + swing).toFixed(1)} ${(sy + dy * 0.42).toFixed(1)}, ${(ex - swing).toFixed(1)} ${(ey - dy * 0.42).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
        );
      }
    }

    const svgNS = 'http://www.w3.org/2000/svg';
    const tempSvg = document.createElementNS(svgNS, 'svg');
    tempSvg.style.position = 'absolute';
    tempSvg.style.visibility = 'hidden';
    tempSvg.style.pointerEvents = 'none';
    document.body.appendChild(tempSvg);

    const generated: Footprint[] = [];
    const stepDist = 15;
    let stepIndex = 0;

    for (const d of segmentPaths) {
      const pathEl = document.createElementNS(svgNS, 'path');
      pathEl.setAttribute('d', d);
      tempSvg.appendChild(pathEl);

      const segLen = pathEl.getTotalLength();
      const startPad = 6;
      const endPad = 6;

      for (let dist = startPad; dist <= segLen - endPad; dist += stepDist) {
        const p1 = pathEl.getPointAtLength(Math.max(0, dist - 2));
        const p2 = pathEl.getPointAtLength(Math.min(segLen, dist + 2));
        const tangentAngle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

        // Starts strong from the departing section (t = 0 -> opacity 0.92)
        // and gracefully fades out as footprints reach the next section (t = 1 -> opacity 0.08)
        const progress = Math.min(1, Math.max(0, (dist - startPad) / Math.max(1, segLen - startPad - endPad)));
        const opacity = Math.max(0.08, 0.92 * Math.pow(1 - progress, 1.35));

        const isLeft = stepIndex % 2 === 0;
        const sideOffset = isLeft ? -5.5 : 5.5;
        const rad = (tangentAngle * Math.PI) / 180;
        const perpRad = rad + Math.PI / 2;

        // Tiny outward natural foot turn (-5 deg left, +5 deg right)
        const toeOut = isLeft ? -5 : 5;

        generated.push({
          x: p1.x + sideOffset * Math.cos(perpRad),
          y: p1.y + sideOffset * Math.sin(perpRad),
          angle: tangentAngle + 90 + toeOut,
          opacity,
          isLeft,
        });

        stepIndex++;
      }

      tempSvg.removeChild(pathEl);
    }

    document.body.removeChild(tempSvg);
    setFootprints(generated);
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeTrail);
    };

    const t = window.setTimeout(schedule, 100);
    const ro = new ResizeObserver(schedule);
    ro.observe(container);
    window.addEventListener('resize', schedule);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [containerRef, computeTrail]);

  if (footprints.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[15] overflow-visible" aria-hidden="true">
      {footprints.map((fp, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${fp.x}px`,
            top: `${fp.y}px`,
            transform: `translate(-50%, -50%) rotate(${fp.angle}deg)`,
            opacity: fp.opacity,
          }}
        >
          {/* Realistic anatomical barefoot impression matching left/right gait */}
          <svg
            viewBox="0 0 36 68"
            className="w-[11px] h-[21px] text-[#3B2A23]"
            fill="currentColor"
          >
            <g transform={fp.isLeft ? undefined : 'translate(36, 0) scale(-1, 1)'}>
              {/* Sculpted sole with forefoot ball, curved medial arch, and rounded heel */}
              <path d="M 24.5 19.5 C 28 20, 29 24.5, 27.5 29 C 25.5 34, 21 37, 20.5 42 C 20 47, 23 51, 22.5 56 C 22 60.5, 19 63.5, 15.5 63.5 C 11.5 63.5, 9 60, 9.5 55 C 10 49.5, 9.5 43, 8 36.5 C 6.5 30.5, 6 26.5, 8.5 24 C 12 21, 18.5 19, 24.5 19.5 Z" />
              {/* 5 anatomically graduated toes */}
              <ellipse cx="25.2" cy="11.8" rx="3.4" ry="4.7" transform="rotate(-6 25.2 11.8)" />
              <ellipse cx="19.0" cy="12.5" rx="2.0" ry="3.1" transform="rotate(-4 19.0 12.5)" />
              <ellipse cx="14.2" cy="14.2" rx="1.75" ry="2.6" transform="rotate(-8 14.2 14.2)" />
              <ellipse cx="10.0" cy="16.8" rx="1.5" ry="2.2" transform="rotate(-12 10.0 16.8)" />
              <ellipse cx="6.4" cy="20.2" rx="1.25" ry="1.8" transform="rotate(-16 6.4 20.2)" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
