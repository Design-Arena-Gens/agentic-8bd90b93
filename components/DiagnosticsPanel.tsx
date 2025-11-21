import type { AgentRunResponse } from "@/lib/types";

interface DiagnosticsPanelProps {
  data: AgentRunResponse;
}

const formatNumber = (value: number) =>
  value.toLocaleString(undefined, {
    maximumFractionDigits: 0,
  });

export default function DiagnosticsPanel({ data }: DiagnosticsPanelProps) {
  return (
    <section
      className="card"
      style={{
        display: "grid",
        gap: "20px",
        padding: "28px 32px",
      }}
    >
      <header>
        <span className="pill" style={{ marginBottom: "12px" }}>
          Run Summary
        </span>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2 style={{ fontSize: "24px" }}>
              {data.suggestions.length} clip
              {data.suggestions.length === 1 ? "" : "s"} ready to publish
            </h2>
            <p style={{ color: "rgba(148, 163, 184, 0.75)", marginTop: "4px" }}>
              Completed in {(data.durationMs / 1000).toFixed(1)}s • Horizon{" "}
              {data.diagnostics.timeWindowHours}h
            </p>
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {data.params.platforms.map((platform) => (
              <span
                key={platform}
                className="pill"
                style={{ background: "rgba(74, 222, 128, 0.15)", color: "#4ade80" }}
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        }}
      >
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Videos Analyzed
          </span>
          <strong style={{ fontSize: "24px" }}>
            {formatNumber(data.diagnostics.totalVideos)}
          </strong>
        </div>
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Average Views
          </span>
          <strong style={{ fontSize: "24px" }}>
            {formatNumber(data.diagnostics.averageViews)}
          </strong>
        </div>
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Keyword Matches
          </span>
          <div style={{ marginTop: "10px", display: "grid", gap: "6px" }}>
            {Object.entries(data.diagnostics.keywordMatches).map(
              ([keyword, count]) => (
                <span key={keyword} style={{ fontSize: "14px" }}>
                  <strong style={{ color: "#fbbf24" }}>{keyword}</strong> · {count}
                </span>
              ),
            )}
            {Object.keys(data.diagnostics.keywordMatches).length === 0 && (
              <span style={{ fontSize: "14px", color: "rgba(148, 163, 184, 0.7)" }}>
                No keyword constraints active
              </span>
            )}
          </div>
        </div>
      </div>

      {data.notes.length > 0 && (
        <div
          style={{
            display: "grid",
            gap: "8px",
            color: "rgba(241, 245, 249, 0.88)",
            fontSize: "14px",
          }}
        >
          {data.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      )}
    </section>
  );
}
