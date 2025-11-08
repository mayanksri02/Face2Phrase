import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-semibold">
        Your practice space for confident interviews
      </h2>

      <p className="text-gray-600">
        Face2Phrase helps you refine verbal clarity, vocal tone, and non-verbal presence with AI feedback.
      </p>

      <div className="flex flex-wrap gap-4">
        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2" 
        onClick={() => navigate("/mock")}>
          🎤 Start Mock Interview
        </button>
        <button className="bg-white border px-5 py-3 rounded-lg flex items-center gap-2" 
        onClick={() => navigate("/reports")}>
          📄 View Previous Reports
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="text-lg font-semibold flex justify-between">
            Practice progress <span className="text-sm font-normal text-gray-500">Last 7 sessions</span>
          </h3>
          <div className="h-32 mt-4 rounded-lg bg-gradient-to-r from-blue-200 to-blue-100"></div>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <h3 className="text-lg font-semibold">Quick tips</h3>
          <ul className="mt-3 text-gray-600 space-y-2 text-sm">
            <li>✅ Keep answers between 1–2 minutes.</li>
            <li>✅ Speak clearly and maintain eye contact.</li>
            <li>✅ Pause to reduce filler words.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
