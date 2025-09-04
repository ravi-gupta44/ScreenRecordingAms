// src/api.js
import axios from "axios";

const API_BASE = "https://screenrecordingbackend.onrender.com";

// Upload recording to backend (Cloudinary)
export async function uploadRecording(blob, filename) {
  if (!blob) throw new Error("No file to upload");

  const formData = new FormData();
  formData.append("file", blob, filename); // must match backend's upload.single("file")

  const res = await axios.post(`${API_BASE}/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (res.status !== 200) throw new Error("Upload failed");
  return res.data; // returns object with id, filename, url, etc.
}

// Fetch list of recordings
export async function listRecordings() {
  const res = await axios.get(`${API_BASE}/recordings`);
  if (res.status !== 200) throw new Error("Failed to fetch recordings");
  return res.data; // array of recordings
}

// Delete a recording
export async function deleteRecording(id) {
  if (!id) throw new Error("No id provided");
  const res = await axios.delete(`${API_BASE}/recordings/${id}`);
  if (res.status !== 200) throw new Error("Delete failed");
  return res.data; // { success: true }
}

// Get streaming URL of a recording
export function streamUrl(id) {
  if (!id) return "#";
  return `${API_BASE}/recordings/${id}/stream`; 
}
