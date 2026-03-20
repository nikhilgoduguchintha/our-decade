export default function TopNav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 100,
        background:
          "linear-gradient(to bottom, rgba(26,20,16,0.9), transparent)",
      }}
    >
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 18,
          fontStyle: "italic",
          color: "var(--cream)",
          letterSpacing: "0.05em",
        }}
      >
        A Decade of Us
      </div>
      <div
        style={{
          fontSize: 11,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(250,246,240,0.4)",
        }}
      >
        A Lifetime to Go
      </div>
    </nav>
  );
}
