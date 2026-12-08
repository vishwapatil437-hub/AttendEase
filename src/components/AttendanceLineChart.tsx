import { useState } from 'react';
import type { AttendanceTrendPoint } from '../data/attendanceData';

interface AttendanceLineChartProps {
  data: AttendanceTrendPoint[];
  periodLabel: 'Weekly' | 'Monthly';
}

export function AttendanceLineChart({ data, periodLabel }: AttendanceLineChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 640;
  const height = 240;
  const padLeft = 50;
  const padRight = 24;
  const plotInsetX = 28;
  const padTop = 28;
  const padBottom = 36;

  const chartWidth = width - padLeft - padRight;
  const usableWidth = chartWidth - plotInsetX * 2;
  const chartHeight = height - padTop - padBottom;

  const minVal = 75;
  const maxVal = 100;
  const yTicks = [75, 80, 85, 90, 95, 100];

  const getX = (index: number) => {
    if (data.length <= 1) return padLeft + chartWidth / 2;
    return padLeft + plotInsetX + (index / (data.length - 1)) * usableWidth;
  };

  const getY = (val: number) => {
    const clamped = Math.min(maxVal, Math.max(minVal, val));
    const ratio = (clamped - minVal) / (maxVal - minVal);
    return padTop + chartHeight - ratio * chartHeight;
  };

  const points = data.map((d, i) => ({
    ...d,
    x: getX(i),
    y: getY(d.percentage),
  }));

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + chartHeight).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartHeight).toFixed(1)} Z`
      : '';

  const activePoint = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="relative w-full" data-testid="attendance-line-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none"
        role="img"
        aria-label={`${periodLabel} attendance trend chart showing percentages from ${data[0]?.percentage ?? 0}% to ${data[data.length - 1]?.percentage ?? 0}%`}
      >
        <defs>
          <linearGradient id="attendeaseAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines and Y-axis percentage labels */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 90 ? '#CBD5E1' : '#E2E8F0'}
                strokeWidth={1}
                strokeDasharray={tick === 90 ? '4 4' : undefined}
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[11px] font-mono tabular-nums"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        {areaPath && <path d={areaPath} fill="url(#attendeaseAreaGrad)" />}

        {/* Main line */}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#1E3A8A"
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Active vertical guide */}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + chartHeight}
            stroke="#94A3B8"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        )}

        {/* Data points, permanent percentage labels, and interactive hit targets */}
        {points.map((pt, idx) => {
          const isActive = hoveredIndex === idx;
          return (
            <g key={pt.label}>
              <text
                x={pt.x}
                y={height - 10}
                textAnchor="middle"
                className={`text-[11px] font-medium ${
                  isActive ? 'fill-[#1E3A8A] font-semibold' : 'fill-slate-500'
                }`}
              >
                {pt.label}
              </text>

              <text
                x={pt.x}
                y={pt.y - 11}
                textAnchor="middle"
                className={`text-[11px] font-mono tabular-nums font-semibold transition-colors ${
                  isActive ? 'fill-[#1E3A8A]' : 'fill-slate-700'
                }`}
              >
                {pt.percentage}%
              </text>

              <circle
                cx={pt.x}
                cy={pt.y}
                r={isActive ? 6 : 4.5}
                fill={isActive ? '#3B82F6' : '#FFFFFF'}
                stroke="#1E3A8A"
                strokeWidth={2.5}
              />

              {/* Accessible interactive hit target */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={18}
                fill="transparent"
                className="cursor-pointer"
                tabIndex={0}
                role="button"
                aria-label={`${pt.label}: ${pt.percentage}% attendance (${pt.attended} of ${pt.total} classes)`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
              />
            </g>
          );
        })}
      </svg>

      {activePoint && (
        <div
          className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700"
          role="status"
          aria-live="polite"
        >
          <span className="font-semibold text-[#1E3A8A]">
            {activePoint.label} · {periodLabel} Summary
          </span>
          <span className="font-mono tabular-nums text-slate-700">
            {activePoint.percentage}% ({activePoint.attended}/{activePoint.total} classes attended)
          </span>
        </div>
      )}
    </div>
  );
}
