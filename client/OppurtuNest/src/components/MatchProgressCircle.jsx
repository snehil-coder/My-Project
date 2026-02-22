export default function MatchProgressCircle({ value }) {
  const stroke = 8;
  const radius = 36;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ textAlign: "center" }}>
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#E5E7EB"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="var(--teal)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{ 
            transition: "stroke-dashoffset 0.5s ease",
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%"
          }}
          strokeDasharray={circumference + " " + circumference}
          strokeDashoffset={offset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <p style={{ marginTop: "8px", fontWeight: 600, color: "var(--indigo)" }}>
        {value}%
      </p>
    </div>
  );
}