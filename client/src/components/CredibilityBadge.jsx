export default function CredibilityBadge({ score }) {
  let label = "";
  let colorClass = "";
  let glowClass = "";

  const numericScore = typeof score === 'object' ? score.score : score;

  if (numericScore >= 80 || numericScore >= 8) {
    label = "Verified";
    colorClass = "text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20";
    glowClass = "bg-[#22C55E]";
  } else if (numericScore >= 50 || numericScore >= 5) {
    label = "Under Review";
    colorClass = "text-[#FACC15] bg-[#FACC15]/10 border-[#FACC15]/20";
    glowClass = "bg-[#FACC15]";
  } else {
    label = "Low Credibility";
    colorClass = "text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/20";
    glowClass = "bg-[#EF4444]";
  }

  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${colorClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)] ${glowClass}`} />
      {label}
    </div>
  );
}