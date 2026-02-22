export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} OppurtuNest — Find Your Next Big Step</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "40px",
    padding: "20px",
    textAlign: "center",
    background: "white",
    color: "var(--indigo)",
    boxShadow: "var(--shadow)",
    borderRadius: "var(--radius)"
  }
};