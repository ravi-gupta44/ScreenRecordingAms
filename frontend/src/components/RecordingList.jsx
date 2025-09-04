import React, { useEffect, useState } from "react";
import { listRecordings, deleteRecording } from "../api";
import "../styles.css";

export default function RecordingList({ onDeleted, refreshKey }) {
  const [list, setList] = useState([]);
  const [playing, setPlaying] = useState(null);

  // Fetch recordings from backend
  async function fetchList() {
    try {
      const data = await listRecordings();
      setList(data);
    } catch (err) {
      console.error("Failed to fetch recordings", err);
    }
  }

  useEffect(() => {
    fetchList();
  }, [refreshKey]);

  // Delete a recording
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this recording?")) return;

    try {
      await deleteRecording(id);
      setList((prev) => prev.filter((r) => r.id !== id));
      if (onDeleted) onDeleted();
    } catch (err) {
      console.error("Delete failed", err);
      alert("❌ Failed to delete");
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-bold mb-3">Uploaded Recordings</h3>

      <div className="flex flex-col gap-4">
        {list.length === 0 && (
          <div className="text-gray-500 dark:text-gray-400">
            No recordings yet
          </div>
        )}

        {list.map((r) => (
          <div key={r.id} className="list-item">
            {/* Metadata + buttons row */}
            <div className="list-row">
              <div className="meta">
                <div className="filename">{r.filename}</div>
                <div className="date">
                  {new Date(r.createdAt).toLocaleString()} •{" "}
                  {(r.filesize / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>

              {/* Controls */}
              <div className="controls-right">
                {/* Play / Close toggle */}
                <button
                  className="play-btn"
                  onClick={() => setPlaying(playing === r.id ? null : r.id)}
                >
                  {playing === r.id ? "Close" : "▶ Play"}
                </button>

                {/* Open in new tab */}
                <button
                  className="open-btn"
                  onClick={() => window.open(r.url, "_blank")}
                >
                  Open
                </button>

                {/* Delete */}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Video preview */}
            {playing === r.id && (
              <div className="mt-4">
                <video
                  src={r.url} // Direct Cloudinary URL
                  controls
                  className="w-full rounded-md border"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
