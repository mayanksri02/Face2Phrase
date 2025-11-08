import './App.css'
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./components/Home";
import MockInterview from './components/MockInterview';
import Processing from './components/Processing';
import FeedbackReport from './components/FeedbackReport';
import ReportsHistory from './components/ReportHistory';

function App() {
  return (
    <div className="flex min-h-screen bg-[#f5f7ff]">
      <Sidebar />
      <div className="flex flex-col flex-1 ml-60">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mock" element={<MockInterview />} />
          <Route path="/processing" element={<Processing />} />
          <Route path="/feedback" element={<FeedbackReport />} />
          <Route path="/reports" element={<ReportsHistory />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

