import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <input
        type="text"
        className="w-1/2 px-4 py-2 border rounded-lg text-sm focus:outline-none"
        placeholder="Search sessions, reports..."
      />

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        onClick={() => navigate("/mock")}
      >
        New Session
      </button>
    </header>
  );
};

export default Header;
