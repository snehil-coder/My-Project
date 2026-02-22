import MatchProgressCircle from "./MatchProgressCircle";
import CredibilityBadge from "./CredibilityBadge";

export default function OpportunityCard({ data }) {
  const {
    title,
    organization,
    match,
    credibility,
    deadline,
    location
  } = data;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
        <CredibilityBadge score={credibility} />
      </div>

      <p style={styles.organization}>{organization}</p>
      <p style={styles.location}>📍 {location}</p>

      <div style={styles.bottom}>
        <MatchProgressCircle value={match} />

        <p style={styles.deadline}>⏳ Deadline: {deadline}</p>

        <button style={styles.btnSave}>⭐ Save</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "var(--radius)",
    boxShadow: "var(--shadow)",
    width: "100%",
    marginBottom: "20px",
    transition: "0.3s",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: "20px",
    fontWeight: 600,
    color: "var(--indigo)"
  },
  organization: {
    margin: "5px 0",
    fontSize: "16px",
    color: "#374151"
  },
  location: {
    color: "#6B7280",
    marginBottom: "12px"
  },
  bottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  deadline: {
    fontSize: "14px",
    color: "#EF4444",
    fontWeight: 600
  },
  btnSave: {
    padding: "8px 12px",
    background: "var(--teal)",
    color: "white",
    borderRadius: "var(--radius)",
    border: "none",
    fontWeight: 600,
    boxShadow: "var(--shadow)",
    cursor: "pointer"
  }
};