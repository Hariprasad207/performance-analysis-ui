import { Link } from 'react-router-dom';
import { useState } from 'react';
import AISummaryModal from '../AISummaryModel';
import { useAISummary } from '../hooks/useAISummary';

export default function Navbar() {
  const [showAI, setShowAI] = useState(false);

  const {
    loading,
    summary,
    error,
    fetchAISummary
  } = useAISummary();

  const handleOpenAI = () => {
    setShowAI(true);
    fetchAISummary();
  };

  return (
    <>
      <nav className="bg-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Company Analysis</h1>
          </div>

          <div className="flex gap-8 text-lg items-center">
            <Link to="/" className="hover:text-blue-200">Upload Data</Link>
            <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>

            <button
              onClick={handleOpenAI}
              className="bg-purple-600 px-4 py-2 rounded-xl hover:bg-purple-700"
            >
              AI Summary
            </button>
          </div>

        </div>
      </nav>

      <AISummaryModal
        show={showAI}
        onClose={() => setShowAI(false)}
        loading={loading}
        summary={summary}
        error={error}
      />
    </>
  );
}