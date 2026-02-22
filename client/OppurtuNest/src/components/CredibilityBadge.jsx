export default function CredibilityBadge({ score }) {
  let label = "";
  let color = "";

  if (score >= 8) {
    label = "Verified";
    color = "#22C55E"; // green
  } else if (score >= 5) {
    label = "Under Review";
    color = "#FACC15"; // yellow
  } else {
    label = "Low Credibility";
    color = "#EF4444"; // red
  }

  return (
    <span style={{ 
      padding: "6px 12px",
      borderRadius: "var(--radius)",
      background: color + "22",
      color: color,
      fontWeight: 600,
      fontSize: "14px"
    }}>
      {label}
    </span>
  );
}