"use client";

import {
  type RefObject,
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";
import gsap from "gsap";

interface ConnectorLinesProps {
  gridRef: RefObject<HTMLDivElement | null>;
  cardRefs: RefObject<(HTMLElement | null)[]>;
  hoveredIndex: number | null;
  revealed: boolean;
}

interface Point {
  x: number;
  y: number;
}

const ACCENT = "#1E3A5F";
const OPACITY_DEFAULT = 0.12;
const OPACITY_ACTIVE = 0.3;
const OPACITY_DIM = 0.06;
const NODE_RADIUS = 3.5;

const CONNECTIONS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 2],
];

function getCardBottomCenter(
  card: HTMLElement,
  grid: HTMLElement
): Point {
  const cardRect = card.getBoundingClientRect();
  const gridRect = grid.getBoundingClientRect();
  return {
    x: cardRect.left + cardRect.width / 2 - gridRect.left,
    y: cardRect.top + cardRect.height - gridRect.top - 4,
  };
}

function buildCurvePath(from: Point, to: Point): string {
  const midX = (from.x + to.x) / 2;
  const midY = Math.max(from.y, to.y) + 28;
  return `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
}

export default function ConnectorLines({
  gridRef,
  cardRefs,
  hoveredIndex,
  revealed,
}: ConnectorLinesProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [paths, setPaths] = useState<string[]>([]);
  const [points, setPoints] = useState<Point[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const animatedRef = useRef(false);

  const calculatePositions = useCallback(() => {
    const grid = gridRef.current;
    const cards = cardRefs.current;
    if (!grid || !cards || cards.length < 3) return;

    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    if (mobile) return;

    const gridRect = grid.getBoundingClientRect();
    setDimensions({ width: gridRect.width, height: gridRect.height + 40 });

    const pts = cards
      .filter((c): c is HTMLElement => c !== null)
      .map((card) => getCardBottomCenter(card, grid));

    setPoints(pts);

    if (pts.length >= 3) {
      setPaths(
        CONNECTIONS.map(([a, b]) => buildCurvePath(pts[a], pts[b]))
      );
    }
  }, [gridRef, cardRefs]);

  useEffect(() => {
    calculatePositions();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(calculatePositions, 150);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, [calculatePositions]);

  useLayoutEffect(() => {
    if (
      !revealed ||
      isMobile ||
      paths.length === 0 ||
      animatedRef.current
    )
      return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const validPaths = pathRefs.current.filter(
      (p): p is SVGPathElement => p !== null
    );
    if (validPaths.length === 0) return;

    if (prefersReduced) {
      validPaths.forEach((path) => {
        path.style.strokeDashoffset = "0";
        path.style.opacity = String(OPACITY_DEFAULT);
      });
      animatedRef.current = true;
      return;
    }

    validPaths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      path.style.opacity = "0";
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });

      validPaths.forEach((path, i) => {
        const length = path.getTotalLength();
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            opacity: OPACITY_DEFAULT,
            duration: 0.8,
            ease: "power2.inOut",
          },
          i * 0.12
        );
      });
    });

    animatedRef.current = true;

    return () => ctx.revert();
  }, [revealed, isMobile, paths]);

  if (isMobile || paths.length === 0) return null;

  return (
    <svg
      ref={svgRef}
      className="connector-svg"
      width={dimensions.width}
      height={dimensions.height}
      aria-hidden
    >
      {paths.map((d, i) => {
        const [a, b] = CONNECTIONS[i];
        const isConnected =
          hoveredIndex !== null &&
          (hoveredIndex === a || hoveredIndex === b);
        const isDimmed = hoveredIndex !== null && !isConnected;

        let opacity = OPACITY_DEFAULT;
        if (isConnected) opacity = OPACITY_ACTIVE;
        if (isDimmed) opacity = OPACITY_DIM;

        return (
          <path
            key={i}
            ref={(el) => { pathRefs.current[i] = el; }}
            d={d}
            fill="none"
            stroke={ACCENT}
            strokeWidth={1.2}
            style={{
              opacity: animatedRef.current ? opacity : 0,
              transition: `opacity var(--home-motion-fast, 180ms) ease`,
            }}
          />
        );
      })}
      {points.map((pt, i) => {
        const isActive = hoveredIndex === i;
        return (
          <circle
            key={`node-${i}`}
            cx={pt.x}
            cy={pt.y}
            r={NODE_RADIUS}
            fill={ACCENT}
            style={{
              opacity: animatedRef.current
                ? isActive
                  ? OPACITY_ACTIVE
                  : OPACITY_DEFAULT
                : 0,
              transition: `opacity var(--home-motion-fast, 180ms) ease`,
            }}
          />
        );
      })}
    </svg>
  );
}
