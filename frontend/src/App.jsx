import { useState } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleDownload = async () => {
    setLoading(true);
    setError("");
    setMessage("");

    if (!url.trim()) {
      setError("Please enter a YouTube URL");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/download", { url });

      setMessage(`✅ Downloaded: ${res.data.filename}`);
      setUrl("");
      
      // Optional: Auto-download the file
      setTimeout(() => {
        window.open(res.data.downloadUrl, "_blank");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to download video");
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleDownload();
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-96 space-y-4 bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center">YouTube Downloader</h1>
        <input
          className="border border-gray-300 w-full p-2 rounded focus:outline-none focus:border-blue-500"
          placeholder="Paste YouTube URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <button
          onClick={handleDownload}
          disabled={loading}
          className="bg-blue-600 text-white w-full p-2 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "⏳ Processing..." : "⬇️ Download"}
        </button>
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        {message && <p className="text-green-600 text-sm text-center font-semibold">{message}</p>}
      </div>
    </div>
  );
}

export default App;
