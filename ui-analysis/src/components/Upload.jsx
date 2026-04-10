import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setMessage('');

    try {
      // 🔹 Step 1: Upload file
      const res = await api.uploadFile(file);

      const upload_log_id = res.data.upload_log_id;

      // 🔥 IMPORTANT: store ID
      localStorage.setItem("upload_log_id", upload_log_id);

      setMessage(`File uploaded successfully. Running analysis...`);

      // 🔹 Step 2: Run analysis
      await api.runAnalysis(upload_log_id);

      setMessage(`Analysis completed. Redirecting to dashboard...`);

      // 🔹 Step 3: Navigate
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);

    } catch (error) {
      console.error(error);
      alert("Upload or Analysis failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-8">
        Upload Company Data
      </h2>

      <input
        type="file"
        accept=".csv,.json"
        onChange={(e) => setFile(e.target.files[0])}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-4 file:px-8 file:rounded-2xl file:border-0 file:text-base file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
      />

      <button
        onClick={handleUpload}
        disabled={uploading || !file}
        className="mt-8 w-full py-5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-xl font-semibold rounded-2xl transition-all"
      >
        {uploading ? 'Processing...' : 'Upload & Run Analysis'}
      </button>

      {message && (
        <p className="mt-6 text-center text-lg font-medium text-green-600">
          {message}
        </p>
      )}
    </div>
  );
}