"use client";

import { useMemo, useState } from "react";
import type { AgentRunResponse, PlatformId } from "@/lib/types";
import ClipCard from "@/components/ClipCard";
import DiagnosticsPanel from "@/components/DiagnosticsPanel";

interface FormState {
  keywords: string;
  minimumDuration: number;
  maximumDuration: number;
  horizonHours: number;
  includeNarrative: boolean;
  includeCaptions: boolean;
}

const PLATFORM_OPTIONS: { id: PlatformId; label: string }[] = [
  { id: "youtube", label: "YouTube" },
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram Reels" },
  { id: "twitch", label: "Twitch" },
  { id: "x", label: "X (Twitter)" },
  { id: "vimeo", label: "Vimeo" },
];

const DEFAULT_FORM_STATE: FormState = {
  keywords: "ai, challenge, viral",
  minimumDuration: 60,
  maximumDuration: 90,
  horizonHours: 18,
  includeNarrative: true,
  includeCaptions: true,
};

const splitKeywords = (raw: string) =>
  raw
    .split(/[,\n]+/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);

export default function AgentDashboard() {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM_STATE);
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformId[]>(
    PLATFORM_OPTIONS.map((option) => option.id),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AgentRunResponse | null>(null);

  const keywordCount = useMemo(
    () => splitKeywords(form.keywords).length,
    [form.keywords],
  );

  const togglePlatform = (platform: PlatformId) => {
    setSelectedPlatforms((previous) =>
      previous.includes(platform)
        ? previous.filter((item) => item !== platform)
        : [...previous, platform],
    );
  };

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          keywords: splitKeywords(form.keywords),
          minimumDuration: form.minimumDuration,
          maximumDuration: form.maximumDuration,
          horizonHours: form.horizonHours,
          includeNarrative: form.includeNarrative,
          includeCaptions: form.includeCaptions,
          requireTranscripts: form.includeCaptions,
          platforms: selectedPlatforms,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || payload.message || "Unexpected agent error");
      }

      const payload = (await response.json()) as AgentRunResponse;
      setResult(payload);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Agent run failed due to an unknown error.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="grid" style={{ gap: "32px" }}>
      <header className="card" style={{ padding: "32px" }}>
        <div className="pill">Autonomous Clip Agent</div>
        <h1 style={{ fontSize: "42px", marginTop: "16px", lineHeight: 1.1 }}>
          Spin up high-converting short-form clips from cross-platform viral videos.
        </h1>
        <p style={{ marginTop: "16px", color: "rgba(241, 245, 249, 0.76)", fontSize: "16px" }}>
          The agent combs video platforms, scores breakout moments, and returns edit-ready 60+
          second hooks with transcripts, CTAs, and hashtags.
        </p>
      </header>

      <section
        className="card"
        style={{ display: "grid", gap: "28px", padding: "28px 32px" }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: "24px",
          }}
        >
          <div className="grid" style={{ gap: "16px" }}>
            <label style={{ display: "grid", gap: "8px" }}>
              <span style={{ fontWeight: 500 }}>Keywords ({keywordCount})</span>
              <textarea
                rows={2}
                placeholder="Enter keywords separated by commas"
                value={form.keywords}
                onChange={(event) => handleChange("keywords", event.target.value)}
              />
              <span style={{ fontSize: "13px", color: "rgba(148, 163, 184, 0.7)" }}>
                Target emerging conversations, products, or creators to steer the agent.
              </span>
            </label>

            <div
              style={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              }}
            >
              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ fontWeight: 500 }}>Minimum Clip Duration (seconds)</span>
                <input
                  type="number"
                  min={30}
                  max={180}
                  value={form.minimumDuration}
                  onChange={(event) =>
                    handleChange("minimumDuration", Number(event.target.value))
                  }
                />
              </label>
              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ fontWeight: 500 }}>Maximum Clip Duration (seconds)</span>
                <input
                  type="number"
                  min={form.minimumDuration}
                  max={240}
                  value={form.maximumDuration}
                  onChange={(event) =>
                    handleChange("maximumDuration", Number(event.target.value))
                  }
                />
              </label>
              <label style={{ display: "grid", gap: "8px" }}>
                <span style={{ fontWeight: 500 }}>Virality Horizon (hours)</span>
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={form.horizonHours}
                  onChange={(event) =>
                    handleChange("horizonHours", Number(event.target.value))
                  }
                />
              </label>
            </div>
          </div>

          <div>
            <span style={{ fontWeight: 500, display: "block", marginBottom: "12px" }}>
              Platforms
            </span>
            <div
              style={{
                display: "grid",
                gap: "12px",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              }}
            >
              {PLATFORM_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className="card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    background:
                      selectedPlatforms.includes(option.id) === true
                        ? "rgba(94, 234, 212, 0.14)"
                        : "rgba(15, 23, 42, 0.72)",
                    borderColor: selectedPlatforms.includes(option.id)
                      ? "rgba(94, 234, 212, 0.4)"
                      : "rgba(148, 163, 184, 0.15)",
                    transition: "background 0.2s ease, border 0.2s ease",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(option.id)}
                    onChange={() => togglePlatform(option.id)}
                  />
                  <span style={{ fontWeight: 500 }}>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "12px",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            }}
          >
            <label
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 20px",
              }}
            >
              <span>Include narrative beats</span>
              <input
                type="checkbox"
                checked={form.includeNarrative}
                onChange={(event) =>
                  handleChange("includeNarrative", event.target.checked)
                }
              />
            </label>
            <label
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 20px",
              }}
            >
              <span>Require caption-ready transcript</span>
              <input
                type="checkbox"
                checked={form.includeCaptions}
                onChange={(event) =>
                  handleChange("includeCaptions", event.target.checked)
                }
              />
            </label>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <button
              type="submit"
              disabled={isLoading}
              style={{
                background: "linear-gradient(135deg, #34d399, #22d3ee)",
                color: "#020617",
                padding: "12px 24px",
                borderRadius: "999px",
                fontWeight: 600,
                fontSize: "16px",
                transition: "transform 0.2s ease",
              }}
            >
              {isLoading ? "Scanning platforms..." : "Generate Viral Clips"}
            </button>
            {error && (
              <span
                style={{
                  color: "#f87171",
                  fontSize: "14px",
                }}
              >
                {error}
              </span>
            )}
          </div>
        </form>
      </section>

      {result && (
        <section className="grid" style={{ gap: "24px" }}>
          <DiagnosticsPanel data={result} />

          <div className="grid" style={{ gap: "18px" }}>
            {result.suggestions.map((suggestion) => (
              <ClipCard key={suggestion.id} clip={suggestion} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
