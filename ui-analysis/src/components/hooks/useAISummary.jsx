import { useState } from 'react';
import { api } from '../../services/api';

export const useAISummary = () => {
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState(null);

    const fetchAISummary = async () => {
        setLoading(true);
        setError(null);
        setSummary(null);

        try {
            const res = await api.getAISummary();
            setSummary(res.data.summary);
        } catch (err) {
            if (err.response?.status === 404) {
                setError("No file uploaded yet. Please upload and analyze data first.");
            } else if (err.response?.status === 400) {
                setError("Analysis not ready. Please run analysis first.");
            } else {
                setError("AI summary failed. Try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        summary,
        error,
        fetchAISummary
    };
};