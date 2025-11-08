import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ReportsHistory() {
  const navigate = useNavigate();
  const [filterText, setFilterText] = useState("");

  const reports = [
    {
      id: 1,
      title: "Product Manager • Behavioral",
      date: "Oct 22, 2025",
      duration: "11m",
      score: 82,
      avatar: "https://i.pravatar.cc/40?img=32",
    },
    {
      id: 2,
      title: "PM • Case Question",
      date: "Oct 18, 2025",
      duration: "9m",
      score: 77,
      avatar: "https://i.pravatar.cc/40?img=12",
    },
    {
      id: 3,
      title: "General Mock • Warm-up",
      date: "Oct 11, 2025",
      duration: "7m",
      score: 80,
      avatar: "https://i.pravatar.cc/40?img=28",
    },
    {
      id: 4,
      title: "Design • Portfolio Walkthrough",
      date: "Oct 2, 2025",
      duration: "12m",
      score: 74,
      avatar: "https://i.pravatar.cc/40?img=57",
    },
  ];

  const filtered = reports.filter((r) =>
    r.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Heading */}
      <div>
        <h2 className="text-xl font-semibold">Previous Reports</h2>
        <p className="text-sm text-gray-500">Browse and open any past mock interview report.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <input
          type="text"
          className="px-4 py-2 border rounded-lg text-sm w-60"
          placeholder="Filter by role or keyword"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />

        <div className="flex gap-2 items-center">
          <select className="px-3 py-2 border rounded-lg text-sm">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
            <option>All time</option>
          </select>

          <button className="px-3 py-2 border rounded-lg text-sm bg-blue-600 text-white">
            All
          </button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.map((r) => (
          <div
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <img src={r.avatar} className="w-10 h-10 rounded-full" alt="" />
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="text-xs text-gray-500">
                  {r.date} • Duration {r.duration}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-50 text-blue-600 px-2 py-1 text-xs font-medium">
                Score {r.score}
              </span>

              <button className="rounded-lg border px-3 py-2 text-sm">
                Export
              </button>

              <button
                className="rounded-lg bg-blue-600 text-white px-3 py-2 text-sm font-semibold"
                onClick={() => navigate(`/feedback?id=${r.id}`)}
              >
                View Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
