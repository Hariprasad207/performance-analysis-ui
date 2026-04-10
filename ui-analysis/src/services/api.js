import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';

export const api = {

  // 🔹 Upload file
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    return axios.post(`${API_BASE}/upload/`, formData);
  },

  // 🔹 Run analysis with upload_log_id (FIXED)
  runAnalysis: async (upload_log_id) => {
    return axios.post(`${API_BASE}/analyze/?upload_log_id=${upload_log_id}`);
  },

  // 🔹 Get dashboard (latest)
  getDashboard: async () => {
    return axios.get(`${API_BASE}/dashboard/`);
  },

  // 🔹 NEW: AI Summary API
  getAISummary: async () => {
    return axios.get(`${API_BASE}/ai-summary/`);
  },

  // 🔹 Download CSV
  downloadCSV: async (upload_log_id) => {
    if (!upload_log_id) {
      throw new Error("upload_log_id is missing");
    }

    const response = await axios.get(
      `${API_BASE}/report/csv`,
      {
        params: { upload_log_id },   // 🔥 THIS IS IMPORTANT
        responseType: 'blob'
      }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');

    link.href = url;
    link.setAttribute(
      'download',
      `analysis_report_${new Date().toISOString().slice(0, 19)}.csv`
    );

    document.body.appendChild(link);
    link.click();
    link.remove();
  }
};