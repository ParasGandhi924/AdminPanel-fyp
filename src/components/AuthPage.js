import React, { useEffect, useRef, useState } from "react";
import "../styles/AuthPage.css";

function AuthPage({ onBack }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedImg, setCapturedImg] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
      }
    }
    startCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setCapturedImg(imageData);

    // Random spoof logic
    const isSpoof = Math.random() < 0.5; // 50% chance
    if (isSpoof) {
      setStatus("❌ Spoof Detected");
    } else {
      setStatus("✅ Real (Approved)");
    }
  };

  return (
    <div className="auth-container">
      <h2>Authentication Window</h2>
      <video ref={videoRef} autoPlay playsInline className="auth-video"></video>

      <div className="btn-row">
        <button className="btn" onClick={handleCapture}>Capture</button>
        <button className="btn" onClick={onBack}>Back to Admin Panel</button>
      </div>

      {/* Hidden canvas for processing */}
      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

      {capturedImg && (
        <div className="snapshot">
          <h3>Captured Snapshot:</h3>
          <img src={capturedImg} alt="Captured" />
          <p className="status-text">{status}</p>
        </div>
      )}
    </div>
  );
}

export default AuthPage;
