import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Processing() {
  const navigate = useNavigate();
  const steps = [
    "Uploading recording",
    "Scoring Responses",
    "Generating Summary",
    "Finalizing Output",
  ];

  const [step, setStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState(45); // seconds

  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const s = setInterval(() => {
      setStep((prev) => (prev < steps.length ? prev + 1 : prev));
    }, 6000);
    return () => clearInterval(s);
  }, []);

  const progress = (step / steps.length) * 100;

  return (
    <div className="p-6 lg:p-8">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Left Card */}
        <div className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Processing Your Interview</h2>
            <span className="text-xs text-gray-500">~ {timeLeft}s left</span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            We’re analyzing your responses, facial cues, and speech clarity.
          </p>

          <div className="mt-6 rounded-2xl bg-blue-50/70 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">{steps[step - 1]}</span>
              <span className="text-xs text-gray-500">
                Step {step} of {steps.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 rounded-full bg-gray-200">
              <div
                className="h-2 rounded-full bg-blue-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 space-y-1 text-sm text-gray-600">
              <p>Transcription complete • 97% accuracy</p>
              <p>Video frames extracted • 1,248 frames</p>
              <p>Evaluating content structure and STAR alignment…</p>
              <p>Assessing filler words and pacing…</p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Session Summary</h3>
            <span className="inline-flex items-center rounded-md bg-blue-50 text-blue-600 px-2 py-1 text-xs">
              PM • Behavioral
            </span>
          </div>

          <p className="text-xs text-gray-500 mt-1">Oct 22, 2025 • 11 minutes</p>

          <div className="mt-4 h-40 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
            Transcript preview will appear here
          </div>

          <p className="mt-3 text-xs text-gray-500">
            You’ll be able to download the full transcript and highlights once processing completes.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              className="rounded-xl border px-3 py-2 text-sm"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button
              className="rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold hover:bg-blue-700"
              onClick={() => navigate("/feedback")}
            >
              Go to Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
