const formatSummary = (text) => {
    const sections = text.split("**").filter(Boolean);

    const result = {
        summary: "",
        insights: [],
        risks: [],
        recommendations: []
    };

    let current = "";

    sections.forEach((part) => {
        const lower = part.toLowerCase();

        if (lower.includes("overall summary")) current = "summary";
        else if (lower.includes("key insights")) current = "insights";
        else if (lower.includes("risks")) current = "risks";
        else if (lower.includes("recommendations")) current = "recommendations";
        else {
            if (current === "summary") result.summary = part.trim();
            else if (current === "insights")
                result.insights = part.split("\n").filter(Boolean);
            else if (current === "risks")
                result.risks = part.split("\n").filter(Boolean);
            else if (current === "recommendations")
                result.recommendations = part.split("\n").filter(Boolean);
        }
    });

    return result;
};

export default function AISummaryModal({
    show,
    onClose,
    loading,
    summary,
    error
}) {
    if (!show) return null;

    const data = summary ? formatSummary(summary) : null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

            <div className="bg-white w-[650px] max-h-[85vh] rounded-2xl shadow-xl p-6 overflow-y-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">AI Insights</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-black text-xl">
                        ✖
                    </button>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-gray-600 text-center py-6">
                        Please wait... AI is analyzing your data...
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg text-center">
                        {error}
                    </div>
                )}

                {/* Formatted Summary */}
                {data && (
                    <div className="space-y-6">

                        {/* Summary */}
                        <div>
                            <h3 className="text-lg font-semibold text-blue-600">Overall Summary</h3>
                            <p className="text-gray-700 mt-2">{data.summary}</p>
                        </div>

                        {/* Insights */}
                        <div>
                            <h3 className="text-lg font-semibold text-green-600">Key Insights</h3>
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                {data.insights.map((i, idx) => (
                                    <li key={idx}>{i}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Risks */}
                        <div>
                            <h3 className="text-lg font-semibold text-red-600">Risks</h3>
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                {data.risks.map((r, idx) => (
                                    <li key={idx}>{r}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Recommendations */}
                        <div>
                            <h3 className="text-lg font-semibold text-purple-600">Recommendations</h3>
                            <ul className="list-disc pl-5 mt-2 space-y-1">
                                {data.recommendations.map((r, idx) => (
                                    <li key={idx}>{r}</li>
                                ))}
                            </ul>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
}