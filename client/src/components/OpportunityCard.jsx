import MatchProgressCircle from "./MatchProgressCircle";
import CredibilityBadge from "./CredibilityBadge";

export default function OpportunityCard({ data, opportunity }) {
  const item = data || opportunity || {};
  const {
    title,
    organization,
    company,
    match,
    credibility,
    deadline,
    location,
    stipend,
    duration,
    type
  } = item;

  // Format currency/stipend
  const formattedStipend = stipend
    ? (typeof stipend === 'number' ? `₹${stipend.toLocaleString()}` : stipend)
    : "Unpaid / Not Spec";

  return (
    <div className="glass-card group relative p-6 rounded-2xl flex flex-col h-full border border-white/5 hover:border-accent/30 transition-all duration-300">
      {/* Top Banner: Type Tag */}
      <div className="absolute top-4 right-4 capitalize text-[10px] font-bold tracking-widest px-2 py-1 rounded bg-white/5 text-white/40 border border-white/10 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
        {type || 'Internship'}
      </div>

      {/* Header Info */}
      <div className="mb-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="text-xl font-outfit font-bold text-white group-hover:text-accent transition-colors line-clamp-2">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white/60">
            {organization || company}
          </span>
          <span className="text-white/20">•</span>
          <span className="text-sm text-white/40">
            {location}
          </span>
        </div>
      </div>

      {/* Credibility & Match Insights */}
      <div className="flex items-center justify-between gap-4 py-4 border-y border-white/5 my-2">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-tighter text-white/30 font-bold">Credibility</span>
          <CredibilityBadge score={credibility?.score || credibility || 0} />
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-tighter text-white/30 font-bold">Smart Match</span>
          <div className="scale-75 -my-2">
            <MatchProgressCircle value={match || 0} />
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mt-4 mb-6">
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <p className="text-[9px] uppercase tracking-widest text-white/30 mb-1 font-bold">Stipend</p>
          <p className="text-sm font-semibold text-accent">{formattedStipend}</p>
        </div>
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <p className="text-[9px] uppercase tracking-widest text-white/30 mb-1 font-bold">Duration</p>
          <p className="text-sm font-semibold text-white/70">{duration || "N/A"}</p>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="mt-auto flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-error/60 font-bold">Deadline</span>
          <span className="text-xs font-semibold text-white/50">
            {deadline ? new Date(deadline).toLocaleDateString() : 'Rolling'}
          </span>
        </div>
        <button className="px-5 py-2.5 bg-accent hover:bg-teal-400 text-white text-xs font-bold rounded-lg transition-all shadow-lg shadow-accent/20 active:scale-95">
          View Opportunity
        </button>
      </div>
    </div>
  );
}