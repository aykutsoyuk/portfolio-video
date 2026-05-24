type Skill = { name: string; value: number };

type Props = {
  skills: Skill[];
  size?: number;
  max?: number;
};

export default function RadarChart({ skills, size = 320, max = 10 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const padding = 64;
  const radius = (size - padding * 2) / 2;
  const n = skills.length;
  const rings = 5;

  const angleFor = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

  const pointAt = (i: number, magnitude: number) => {
    const a = angleFor(i);
    const r = radius * (magnitude / max);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  };

  const polygonPoints = (magnitude: number) =>
    Array.from({ length: n }, (_, i) => {
      const p = pointAt(i, magnitude);
      return `${p.x},${p.y}`;
    }).join(" ");

  const dataPoints = skills
    .map((s, i) => {
      const p = pointAt(i, Math.max(0, Math.min(max, s.value)));
      return `${p.x},${p.y}`;
    })
    .join(" ");

  const labelAnchor = (x: number) => {
    if (Math.abs(x - cx) < 1) return "middle";
    return x > cx ? "start" : "end";
  };

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      height="auto"
      className="overflow-visible"
      aria-hidden
    >
      {Array.from({ length: rings }, (_, i) => {
        const mag = ((i + 1) / rings) * max;
        return (
          <polygon
            key={i}
            points={polygonPoints(mag)}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth={1}
          />
        );
      })}

      {skills.map((_, i) => {
        const p = pointAt(i, max);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth={1}
          />
        );
      })}

      <polygon
        points={dataPoints}
        fill="currentColor"
        fillOpacity={0.18}
        stroke="currentColor"
        strokeWidth={1.5}
      />

      {skills.map((s, i) => {
        const p = pointAt(i, Math.max(0, Math.min(max, s.value)));
        return (
          <circle
            key={s.name}
            cx={p.x}
            cy={p.y}
            r={3}
            fill="currentColor"
          />
        );
      })}

      {skills.map((s, i) => {
        const labelPoint = pointAt(i, max * 1.18);
        return (
          <g key={`label-${s.name}`}>
            <text
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor={labelAnchor(labelPoint.x)}
              dominantBaseline="middle"
              fill="currentColor"
              className="text-[11px]"
              fillOpacity={0.7}
            >
              {s.name}
            </text>
            <text
              x={labelPoint.x}
              y={labelPoint.y + 14}
              textAnchor={labelAnchor(labelPoint.x)}
              dominantBaseline="middle"
              fill="currentColor"
              className="text-[10px] font-mono"
              fillOpacity={0.4}
            >
              {s.value}/{max}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
