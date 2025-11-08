import { useEffect, useMemo, useRef, useState } from "react";
import Webcam from "react-webcam";
import { useNavigate } from "react-router-dom";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaVideo,
  FaVideoSlash,
  FaUndo,
  FaPlay,
  FaPause,
  FaFileExport,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const StatChip = ({ label, value, hint, right }) => (
  <div className="flex-1 min-w-[120px]">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="mt-1 flex items-center justify-between">
      <div className="text-sm font-semibold">{value}</div>
      {right ? (
        <span className="inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] text-gray-600 bg-gray-50">
          {right}
        </span>
      ) : (
        <span className="text-[10px] text-gray-400">{hint}</span>
      )}
    </div>
  </div>
);

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-600">
    {children}
  </span>
);

const QuestionBank = () => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4">
    <div className="mb-3 flex items-center justify-between">
      <h4 className="font-semibold">Question Bank</h4>
      <Chip>Behavioral</Chip>
    </div>
    <div className="space-y-3">
      {[
        "Describe a time you influenced a decision without authority.",
        "Tell me about a disagreement with an engineer and resolution.",
        "Biggest product bet you made and outcome.",
      ].map((q, i) => (
        <button
          key={i}
          className="w-full rounded-xl bg-blue-50 px-3 py-3 text-left text-sm text-blue-700 hover:bg-blue-100"
        >
          {q}
        </button>
      ))}
    </div>
  </div>
);

const NotesBox = () => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4">
    <div className="mb-3 flex items-center justify-between">
      <h4 className="font-semibold">Notes</h4>
      <Chip>Private</Chip>
    </div>
    <textarea
      className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none"
      rows={5}
      placeholder="Jot down bullets you want to cover: result, metrics, trade-offs…"
    />
    <div className="mt-3 grid grid-cols-2 gap-3">
      <button className="rounded-xl border px-3 py-2 text-sm">STAR checklist</button>
      <button className="rounded-xl border px-3 py-2 text-sm">Add 2-min cue</button>
    </div>
  </div>
);

export default function MockInterview() {
  const webcamRef = useRef(null);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [paused, setPaused] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [elapsed, setElapsed] = useState(45);
  const navigate = useNavigate();
  const duration = 120;

  useEffect(() => {
    const t = setInterval(() => {
      setElapsed((s) => (s < duration ? s + 1 : s));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const setTracksEnabled = (kind, enabled) => {
    const stream = webcamRef.current?.stream;
    if (!stream) return;
    stream.getTracks().forEach((trk) => {
      if (trk.kind === kind) trk.enabled = enabled;
    });
  };

  useEffect(() => setTracksEnabled("audio", micOn), [micOn]);
  useEffect(() => setTracksEnabled("video", camOn), [camOn]);

  const timeStr = useMemo(() => {
    const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
    const ss = String(elapsed % 60).padStart(2, "0");
    const mmT = String(Math.floor(duration / 60)).padStart(2, "0");
    const ssT = String(duration % 60).padStart(2, "0");
    return `${mm}:${ss} / ${mmT}:${ssT}`;
  }, [elapsed]);

  const restart = () => {
    setElapsed(0);
    setPaused(false);
  };

  const submit = () => navigate("/processing");

  return (
    <div className="p-6 lg:p-8">
      <div className="rounded-2xl border border-gray-200 bg-white px-5 py-4 lg:px-6 lg:py-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Mock Interview</h2>
            <p className="mt-1 text-sm text-gray-500">
              Answer the prompt out loud. Your camera and mic are on. When done, submit for processing.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Chip>PM • Behavioral</Chip>
            <Chip>{timeStr}</Chip>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-3">
              <div className="relative h-[340px] sm:h-[420px] rounded-xl border border-gray-200 bg-gray-50">
                {camOn ? (
                  <Webcam
                    ref={webcamRef}
                    audio={micOn}
                    mirrored
                    className={`h-full w-full rounded-xl object-cover ${paused ? "opacity-30" : ""}`}
                    videoConstraints={{ facingMode: "user", width: 1280, height: 720 }}
                    onUserMediaError={() => console.warn("Camera/mic permission denied")}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl text-sm text-gray-400">
                    Camera Off
                  </div>
                )}

                {paused && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-gray-700">
                      Paused
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-2xl bg-blue-50/70 p-4">
                <div className="text-sm font-semibold">Prompt</div>
                <p className="mt-1 text-sm text-gray-600">
                  Tell me about a time you had to balance conflicting stakeholder priorities.
                  What trade-offs did you make and why?
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <StatChip label="Fillers/min" value="0" hint="target ≤ 4" />
                  <StatChip label="WPM" value="--" hint="ideal 130–170" />
                  <StatChip label="Framing" value="Good" right="STAR" />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <button className="rounded-xl border px-4 py-2 text-sm" onClick={() => setMicOn((m) => !m)}>
                  <span className="inline-flex items-center gap-2">
                    {micOn ? <FaMicrophone /> : <FaMicrophoneSlash />}
                    {micOn ? "Mute" : "Unmute"}
                  </span>
                </button>

                <button className="rounded-xl border px-4 py-2 text-sm" onClick={() => setCamOn((c) => !c)}>
                  <span className="inline-flex items-center gap-2">
                    {camOn ? <FaVideo /> : <FaVideoSlash />}
                    Camera
                  </span>
                </button>

                <button className="rounded-xl border px-4 py-2 text-sm" onClick={restart}>
                  <span className="inline-flex items-center gap-2">
                    <FaUndo /> Restart
                  </span>
                </button>

                <button className="rounded-xl border px-4 py-2 text-sm" onClick={() => setPaused((p) => !p)}>
                  <span className="inline-flex items-center gap-2">
                    {paused ? <FaPlay /> : <FaPause />}
                    {paused ? "Resume" : "Pause"}
                  </span>
                </button>

                <div className="col-span-2 sm:col-span-4 flex justify-end gap-3">
                  <button
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm"
                    onClick={() => setPanelOpen(true)}
                  >
                    <FaBars /> Notes & Questions
                  </button>
                  <button
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    onClick={submit}
                  >
                    <FaFileExport /> Submit for Review
                  </button>
                </div>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Submitting will send your recording for AI analysis and take you to Processing.
              </p>
            </div>
          </div>

          <div className="hidden xl:flex xl:flex-col xl:gap-6">
            <QuestionBank />
            <NotesBox />
          </div>
        </div>
      </div>

      {panelOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30" onClick={() => setPanelOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold">Notes & Question Bank</h3>
              <button className="rounded-lg border p-2" onClick={() => setPanelOpen(false)}>
                <FaTimes className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto pb-10">
              <QuestionBank />
              <NotesBox />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
