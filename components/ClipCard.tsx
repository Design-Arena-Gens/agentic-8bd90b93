import type { ClipSuggestion } from "@/lib/types";

interface ClipCardProps {
  clip: ClipSuggestion;
}

const formatDuration = (duration: number) => {
  const minutes = Math.floor(duration / 60);
  const seconds = Math.round(duration % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
};

const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export default function ClipCard({ clip }: ClipCardProps) {
  return (
    <article
      className="card"
      style={{
        display: "grid",
        gap: "16px",
        padding: "24px 28px",
      }}
    >
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <div style={{ display: "grid", gap: "6px" }}>
          <div className="pill" style={{ width: "fit-content" }}>
            {clip.platform.toUpperCase()} • {formatDuration(clip.duration)}
          </div>
          <h2 style={{ fontSize: "22px" }}>{clip.sourceTitle}</h2>
          <span
            style={{
              color: "rgba(148, 163, 184, 0.8)",
              fontSize: "14px",
            }}
          >
            {clip.author}
          </span>
        </div>
        <a
          href={clip.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="pill"
          style={{
            background: "rgba(59, 130, 246, 0.15)",
            color: "#bfdbfe",
          }}
        >
          View Source
        </a>
      </header>

      <section
        style={{
          display: "grid",
          gap: "10px",
        }}
      >
        <span style={{ fontWeight: 500, fontSize: "15px" }}>
          Clip Narrative
        </span>
        <p style={{ lineHeight: 1.5, color: "rgba(241, 245, 249, 0.9)" }}>
          {clip.transcript}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            fontSize: "12px",
            color: "rgba(148, 163, 184, 0.88)",
          }}
        >
          {clip.highlightPoints.map((highlight) => (
            <span
              key={highlight}
              className="pill"
              style={{ background: "rgba(251, 191, 36, 0.12)", color: "#fcd34d" }}
            >
              {highlight}
            </span>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "12px",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        }}
      >
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Engagement
          </span>
          <strong style={{ fontSize: "18px" }}>
            {formatPercent(clip.score.engagement)}
          </strong>
        </div>
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Retention
          </span>
          <strong style={{ fontSize: "18px" }}>
            {formatPercent(clip.score.retention)}
          </strong>
        </div>
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Momentum
          </span>
          <strong style={{ fontSize: "18px" }}>
            {formatPercent(clip.score.momentum)}
          </strong>
        </div>
        <div className="card" style={{ background: "rgba(15, 23, 42, 0.6)" }}>
          <span style={{ fontSize: "12px", color: "rgba(148, 163, 184, 0.7)" }}>
            Composite Score
          </span>
          <strong style={{ fontSize: "18px" }}>
            {Math.round(clip.score.composite * 100) / 100}
          </strong>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "10px",
        }}
      >
        <div>
          <span style={{ fontSize: "13px", color: "rgba(148, 163, 184, 0.7)" }}>
            Caption
          </span>
          <p style={{ marginTop: "4px" }}>{clip.caption}</p>
        </div>
        <div>
          <span style={{ fontSize: "13px", color: "rgba(148, 163, 184, 0.7)" }}>
            Hashtags
          </span>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "6px",
            }}
          >
            {clip.hashtags.map((tag) => (
              <code
                key={tag}
                style={{
                  padding: "6px 10px",
                  borderRadius: "12px",
                  background: "rgba(94, 234, 212, 0.15)",
                  color: "#5eead4",
                  fontSize: "12px",
                }}
              >
                {tag}
              </code>
            ))}
          </div>
        </div>
        <div>
          <span style={{ fontSize: "13px", color: "rgba(148, 163, 184, 0.7)" }}>
            Recommended CTA
          </span>
          <p style={{ marginTop: "4px", color: "rgba(248, 250, 252, 0.9)" }}>
            {clip.recommendedCta}
          </p>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "6px",
        }}
      >
        <span style={{ fontSize: "13px", color: "rgba(148, 163, 184, 0.7)" }}>
          Why this will pop
        </span>
        <ul
          style={{
            margin: 0,
            paddingLeft: "18px",
            display: "grid",
            gap: "6px",
            color: "rgba(203, 213, 225, 0.9)",
          }}
        >
          {clip.rationale.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
