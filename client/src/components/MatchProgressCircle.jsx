export default function MatchProgressCircle({ value }) {
  const stroke = 6;
  const radius = 32;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
        <circle
          stroke="rgba(255,255,255,0.05)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="var(--accent)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 0.8s ease-in-out",
            filter: "drop-shadow(0 0 4px var(--accent-glow))"
          }}
          strokeDasharray={circumference + " " + circumference}
          strokeDashoffset={offset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-[11px] font-bold text-white tracking-tighter">
          {value}%
        </span>
      </div>
    </div>
  );
}