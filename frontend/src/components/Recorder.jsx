import React, { useEffect, useRef, useState } from "react";
import { uploadRecording } from "../api";

export default function Recorder({ onUploaded }) {
  const mediaRecorderRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [chunks, setChunks] = useState([]);
  const [timer, setTimer] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const timerRef = useRef(null);

  // Cleanup preview URL when component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Timer functions
  function startTimer() {
    setTimer(0);
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t >= 179) { // Max 3 minutes
          stopRecording();
          return t;
        }
        return t + 1;
      });
    }, 1000);
  }

  function stopTimer() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }

  // Start screen recording
  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      // Optional microphone
      try {
        const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        mic.getAudioTracks().forEach((t) => stream.addTrack(t));
      } catch (e) {
        console.warn("Mic not available", e);
      }

      const options = { mimeType: "video/webm;codecs=vp9,opus" };
      const mr = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mr;
      setChunks([]);

      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) setChunks((prev) => [...prev, e.data]);
      };

      mr.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setPreviewUrl(url);
        stopTimer();
        stream.getTracks().forEach((t) => t.stop());
      };

      mr.start(1000); // Collect chunks every second
      setRecording(true);
      startTimer();
    } catch (err) {
      console.error(err);
      alert("Could not start screen capture: " + (err?.message || err));
    }
  }

  // Stop recording
  function stopRecording() {
    setRecording(false);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive")
      mediaRecorderRef.current.stop();
    stopTimer();
  }

  // Download locally
  async function handleDownload() {
    if (chunks.length === 0) return alert("Nothing to download!");
    const blob = new Blob(chunks, { type: "video/webm" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `recording_${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // Upload to backend / Cloudinary
  async function handleUpload() {
    if (chunks.length === 0) return alert("Nothing to upload!");
    const blob = new Blob(chunks, { type: "video/webm" });
    const filename = `recording_${Date.now()}.webm`;

    try {
      const uploaded = await uploadRecording(blob, filename);
      alert("✅ Uploaded! URL: " + uploaded.url);
      if (onUploaded) onUploaded(); // Refresh parent list
    } catch (err) {
      console.error("Upload failed", err);
      alert("❌ Upload failed");
    }
  }

  return (
    <div className="card recorder-card">
      <h2 style={{ fontSize: 18, fontWeight: 700 }}>Record Your Screen</h2>
      <p style={{ color: "var(--muted)" }}>
        Capture the active tab and microphone. Max 3 minutes.
      </p>

      <div className="recorder-controls" style={{ marginTop: 10 }}>
        {!recording ? (
          <button className="btn btn-primary" onClick={startRecording}>
            Start Recording
          </button>
        ) : (
          <button className="btn btn-danger" onClick={stopRecording}>
            Stop Recording
          </button>
        )}
        <div className="timer">
          {String(Math.floor(timer / 60)).padStart(2, "0")}:
          {String(timer % 60).padStart(2, "0")}
        </div>
      </div>

      {previewUrl && (
        <div style={{ width: "100%", marginTop: 14 }}>
          <video className="preview-video" src={previewUrl} controls />
          <div className="preview-actions">
            <button className="btn btn-neutral" onClick={handleDownload}>
              Download
            </button>
            <button className="btn btn-primary" onClick={handleUpload}>
              Upload
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
