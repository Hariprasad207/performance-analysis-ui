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
      const res = await api.uploadFile(file);
      await api.runAnalysis();

      setMessage(` ${res.data.filename} uploaded successfully! (${res.data.rows_inserted} rows). Analysis generated.`);

      // Auto redirect to Dashboard after 1.2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);

    } catch (error) {
      console.error('Upload or analysis failed:', error);
      const detail = error?.response?.data?.detail;
      setMessage(detail ? ` ${detail}` : ' Upload/analysis failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-8">Upload Company Data</h2>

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
        {uploading ? 'Uploading...' : 'Upload & Go to Dashboard'}
      </button>

      {message && (
        <p className="mt-6 text-center text-lg font-medium text-green-600">
          {message}
        </p>
      )}
    </div>
  );
}