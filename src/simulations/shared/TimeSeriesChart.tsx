import { useEffect, useRef } from 'react';
import uPlot from 'uplot';
import 'uplot/dist/uPlot.min.css';

interface TimeSeriesChartProps {
  time: number[];
  series: { label: string; data: number[]; color: string }[];
  height?: number;
}

export function TimeSeriesChart({ time, series, height = 220 }: TimeSeriesChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<uPlot | null>(null);

  useEffect(() => {
    if (!containerRef.current || time.length === 0) return;

    const data: uPlot.AlignedData = [time, ...series.map((s) => s.data)];

    if (plotRef.current) {
      plotRef.current.setData(data);
      return;
    }

    const width = containerRef.current.clientWidth || 400;

    plotRef.current = new uPlot(
      {
        width,
        height,
        series: [
          { label: 't (s)' },
          ...series.map((s) => ({
            label: s.label,
            stroke: s.color,
            width: 2,
          })),
        ],
        axes: [
          {
            stroke: '#71717a',
            grid: { show: true, stroke: 'rgba(255,255,255,0.06)' },
          },
          {
            stroke: '#71717a',
            grid: { show: true, stroke: 'rgba(255,255,255,0.06)' },
          },
        ],
        scales: { x: { time: false } },
        cursor: { drag: { x: true, y: false } },
      },
      data,
      containerRef.current
    );

    const onResize = () => {
      if (plotRef.current && containerRef.current) {
        plotRef.current.setSize({
          width: containerRef.current.clientWidth,
          height,
        });
      }
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      plotRef.current?.destroy();
      plotRef.current = null;
    };
  }, [time, series, height]);

  useEffect(() => {
    if (!plotRef.current || time.length === 0) return;
    plotRef.current.setData([time, ...series.map((s) => s.data)]);
  }, [time, series]);

  return <div ref={containerRef} className="w-full overflow-hidden rounded-xl" />;
}
