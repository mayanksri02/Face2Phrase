import { useNavigate } from "react-router-dom";

export default function FeedbackReport() {
  const navigate = useNavigate();

  const metrics = [
    { label: "Overall Score", value: 76, unit: "%", ring: true },
    { label: "Filler/min", value: 12 },
    { label: "WPM", value: 142 },
  ];

  const sections = [
    {
      title: "Content & Structure",
      score: 80,
      body: [
        "Clear Situation and Task. Strong quantifiable Results.",
        "Strengthen the Action details: emphasize decision trade-offs.",
      ],
    },
    {
      title: "Delivery & Clarity",
      score: 72,
      body: [
        "Good eye contact and steady tone overall.",
        "Slow down during key points to improve emphasis.",
      ],
    },
  ];

  const signals = {
    score: 74,
    positive: ["Open posture • Smiles at start/end"],
    improve: ["Eye darting when thinking • 3x long pauses"],
  };

  const highlights = [
    `You said “uh” 3 times in first 10 seconds`,
    `You prioritized performance after noticing checkout latency at 1.8s…`,
    `We ran an A/B test for two weeks; control underperformed by 6%.`,
  ];

  const recs = [
    "Lead with the Result in first 10 seconds, then backfill context.",
    "Cut qualifiers like “maybe”, “I think” to project confidence.",
    "Pause 0.5–1s after numeric claims to let them land.",
  ];

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-semibold">Feedback Report</h2>
          <p className="text-sm text-gray-500">
            AI analysis of your recent mock interview with highlights, scores, and next steps.
          </p>
          <p className="text-xs text-gray-400 mt-1">PM • Behavioral • Oct 22, 2025 • 11 min</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button className="rounded-xl border px-3 py-2 text-sm">Export PDF</button>
          <button className="rounded-xl border px-3 py-2 text-sm">Share</button>
          <button
            className="rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold"
            onClick={() => navigate("/mock")}
          >
            Retake Interview
          </button>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-3 gap-4 max-w-xl">
        {metrics.map((m, i) => (
          <div key={i} className="rounded-2xl border bg-white p-4 text-center">
            <div className="text-xs text-gray-500">{m.label}</div>
            <div className="mt-2 text-2xl font-semibold">{m.value}{m.unit || ""}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LEFT MAIN */}
        <div className="xl:col-span-2 space-y-6">
          {/* 2 Score Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {sections.map((s, i) => (
              <div key={i} className="rounded-2xl border bg-white p-5">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">{s.title}</h3>
                  <span className="text-xs text-gray-500">Score {s.score}</span>
                </div>
                <ul className="text-sm space-y-2 text-gray-600">
                  {s.body.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {/* Behavioral Signals */}
          <div className="rounded-2xl border bg-white p-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Behavioral Signals</h3>
              <span className="text-xs text-gray-500">Score {signals.score}</span>
            </div>
            <div className="h-1.5 bg-blue-200 rounded-full mb-3" />
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-blue-50 p-3">
                <span className="block text-xs text-green-600 font-semibold mb-1">Positive</span>
                {signals.positive.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <span className="block text-xs text-yellow-600 font-semibold mb-1">Improve</span>
                {signals.improve.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          {/* Action Plan */}
          <div className="rounded-2xl border bg-white p-5">
            <h3 className="font-semibold mb-1">Action Plan</h3>
            <p className="text-xs text-gray-500 mb-3">Next 7 days</p>

            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium">Replace fillers with micro-pauses</p>
                <p className="text-xs text-gray-500">Practice 5 min/day • Mirror technique</p>
                <button className="mt-2 rounded-xl border px-3 py-1 text-xs">Start drill</button>
              </div>

              <div>
                <p className="font-medium">Tighten STAR Actions</p>
                <p className="text-xs text-gray-500">Add 1 trade-off and 1 metric per answer</p>
                <button className="mt-2 rounded-xl border px-3 py-1 text-xs">Checklist</button>
              </div>

              <div>
                <p className="font-medium">Slow pacing cues</p>
                <p className="text-xs text-gray-500">Underline key phrases in notes</p>
                <button className="mt-2 rounded-xl border px-3 py-1 text-xs">2-min timer</button>
              </div>
            </div>
          </div>

          {/* Transcript Highlights */}
          <div className="rounded-2xl border bg-white p-5 text-sm space-y-2">
            <h3 className="font-semibold mb-2">Transcript Highlights</h3>
            {highlights.map((t, i) => (
              <p key={i}>
                <span className="font-semibold">You</span> {t}
              </p>
            ))}
          </div>

          {/* Recommendations */}
          <div className="rounded-2xl border bg-white p-5 text-sm space-y-2">
            <h3 className="font-semibold mb-2">Recommendations</h3>
            {recs.map((r, i) => <p key={i}>{r}</p>)}
          </div>
        </div>
      </div>
    </div>
  );
}
