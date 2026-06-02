import { useMemo } from 'react';

interface XYPlotChartProps {
  x: number[];
  y: number[];
  xLabel?: string;
  yLabel?: string;
  height?: number;
  stroke?: string;
  /** Punto de referencia (ej. −1, 0 en Nyquist) */
  markers?: { x: number; y: number; label?: string; color?: string }[];
  /** Resaltar un índice del contorno (p. ej. ω actual) */
  highlightIndex?: number;
}

export function XYPlotChart({
  x,
  y,
  xLabel = 'Re',
  yLabel = 'Im',
  height = 280,
  stroke = '#fbbf24',
  markers = [],
  highlightIndex,
}: XYPlotChartProps) {
  const layout = useMemo(() => {
    if (x.length === 0) return null;

    const pad = 48;
    const w = 560;
    const h = height;

    const allX = [...x, ...markers.map((m) => m.x)];
    const allY = [...y, ...markers.map((m) => m.y)];

    let minX = Math.min(...allX);
    let maxX = Math.max(...allX);
    let minY = Math.min(...allY);
    let maxY = Math.max(...allY);

    const dx = maxX - minX || 1;
    const dy = maxY - minY || 1;
    minX -= dx * 0.08;
    maxX += dx * 0.08;
    minY -= dy * 0.12;
    maxY += dy * 0.12;

    const plotW = w - pad * 2;
    const plotH = h - pad * 2;

    const sx = (v: number) => pad + ((v - minX) / (maxX - minX)) * plotW;
    const sy = (v: number) => pad + plotH - ((v - minY) / (maxY - minY)) * plotH;

    const polyline = x.map((xi, i) => `${sx(xi)},${sy(y[i])}`).join(' ');

    const gridX = 5;
    const gridY = 5;
    const xTicks = Array.from({ length: gridX + 1 }, (_, i) => minX + (i * (maxX - minX)) / gridX);
    const yTicks = Array.from({ length: gridY + 1 }, (_, i) => minY + (i * (maxY - minY)) / gridY);

    return { w, h, pad, sx, sy, polyline, minX, maxX, minY, maxY, xTicks, yTicks };
  }, [x, y, markers, height]);

  if (!layout || x.length < 2) {
    return <p className="text-sm text-zinc-500">Sin datos para graficar.</p>;
  }

  const { w, h, pad, sx, sy, polyline, xTicks, yTicks } = layout;
  const hi =
    highlightIndex !== undefined && highlightIndex >= 0 && highlightIndex < x.length
      ? { x: x[highlightIndex], y: y[highlightIndex] }
      : null;

  return (
    <div className="w-full overflow-x-auto rounded-xl bg-black/30">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        style={{ minHeight: height }}
        role="img"
        aria-label={`${yLabel} vs ${xLabel}`}
      >
        {xTicks.map((v) => (
          <line
            key={`gx-${v}`}
            x1={sx(v)}
            y1={sy(yTicks[0])}
            x2={sx(v)}
            y2={sy(yTicks[yTicks.length - 1])}
            stroke="rgba(255,255,255,0.06)"
          />
        ))}
        {yTicks.map((v) => (
          <line
            key={`gy-${v}`}
            x1={sx(xTicks[0])}
            y1={sy(v)}
            x2={sx(xTicks[xTicks.length - 1])}
            y2={sy(v)}
            stroke="rgba(255,255,255,0.06)"
          />
        ))}

        <line
          x1={sx(xTicks[0])}
          y1={sy(0)}
          x2={sx(xTicks[xTicks.length - 1])}
          y2={sy(0)}
          stroke="rgba(255,255,255,0.15)"
          strokeDasharray="4 4"
        />
        <line
          x1={sx(0)}
          y1={sy(yTicks[0])}
          x2={sx(0)}
          y2={sy(yTicks[yTicks.length - 1])}
          stroke="rgba(255,255,255,0.15)"
          strokeDasharray="4 4"
        />

        <polyline
          points={polyline}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {markers.map((m, i) => (
          <g key={i}>
            <circle cx={sx(m.x)} cy={sy(m.y)} r={5} fill={m.color ?? '#f87171'} />
            {m.label && (
              <text x={sx(m.x) + 8} y={sy(m.y) - 8} fill="#a1a1aa" fontSize={10}>
                {m.label}
              </text>
            )}
          </g>
        ))}

        {hi && (
          <circle cx={sx(hi.x)} cy={sy(hi.y)} r={6} fill="#22d3ee" stroke="#0a0a0f" strokeWidth={2} />
        )}

        <text x={w / 2} y={h - 8} fill="#71717a" fontSize={11} textAnchor="middle">
          {xLabel}
        </text>
        <text
          x={14}
          y={h / 2}
          fill="#71717a"
          fontSize={11}
          textAnchor="middle"
          transform={`rotate(-90 14 ${h / 2})`}
        >
          {yLabel}
        </text>

        {xTicks.map((v, i) => (
          <text
            key={`tx-${i}`}
            x={sx(v)}
            y={h - pad + 16}
            fill="#52525b"
            fontSize={9}
            textAnchor="middle"
          >
            {v.toFixed(1)}
          </text>
        ))}
        {yTicks.map((v, i) => (
          <text
            key={`ty-${i}`}
            x={pad - 8}
            y={sy(v) + 3}
            fill="#52525b"
            fontSize={9}
            textAnchor="end"
          >
            {v.toFixed(2)}
          </text>
        ))}
      </svg>
    </div>
  );
}
