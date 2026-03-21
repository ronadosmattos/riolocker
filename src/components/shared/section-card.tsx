type SectionCardProps = {
  title: string;
  description?: string;
  accent?: "light" | "dark";
  children: React.ReactNode;
};

export function SectionCard({
  title,
  description,
  accent = "light",
  children,
}: SectionCardProps) {
  const isDark = accent === "dark";

  return (
    <section
      style={{
        padding: 24,
        borderRadius: "var(--radius-lg)",
        border: isDark ? "0" : "1px solid var(--color-border)",
        background: isDark
          ? "linear-gradient(180deg, #14314d 0%, #20496f 100%)"
          : "rgba(255, 255, 255, 0.88)",
        boxShadow: "var(--shadow-soft)",
        color: isDark ? "var(--color-white)" : "var(--color-text)",
      }}
    >
      <div className="grid-stack">
        <div className="grid-stack" style={{ gap: 8 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(1.3rem, 2.6vw, 2rem)",
              lineHeight: 1.15,
            }}
          >
            {title}
          </h2>
          {description ? (
            <p
              style={{
                margin: 0,
                lineHeight: 1.6,
                color: isDark ? "rgba(255, 255, 255, 0.8)" : "var(--color-neutral)",
              }}
            >
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
