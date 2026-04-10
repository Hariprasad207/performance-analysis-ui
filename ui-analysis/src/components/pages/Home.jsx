import Upload from "../Upload";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">Upload Company Data</h1>
          <p className="text-gray-600 mt-3">Supports only CSV or JSON file</p>
        </div>
        <Upload />
      </div>
    </div>
  );
}