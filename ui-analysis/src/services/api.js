import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';  

export const api = {
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_BASE}/upload/`, formData);
  },

  runAnalysis: async () => {
    return axios.post(`${API_BASE}/analyze/`);
  },

  getDashboard: async () => {
    return axios.get(`${API_BASE}/dashboard/`);
  },

  downloadCSV: async () => {
    const response = await axios.get(`${API_BASE}/report/csv`, {
      responseType: 'blob'
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `analysis_report_${new Date().toISOString().slice(0,19)}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
};