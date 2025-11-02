
import React, { useRef, useEffect, useCallback } from 'react';

interface WebcamCaptureProps {
  onCapture: (dataUrl: string) => void;
  onClose: () => void;
}

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream;
    const enableWebcam = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing webcam: ", err);
        alert("Không thể truy cập webcam. Vui lòng kiểm tra quyền truy cập.");
        onClose();
      }
    };
    enableWebcam();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  }, [onCapture]);

  return (
    <div className="absolute inset-0 bg-slate-900 bg-opacity-90 flex flex-col items-center justify-center p-4 z-20">
      <video ref={videoRef} autoPlay playsInline className="rounded-lg max-w-full max-h-[70%] mb-4"></video>
      <canvas ref={canvasRef} className="hidden"></canvas>
      <div className="flex space-x-4">
        <button onClick={handleCapture} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-lg">
          Chụp ảnh
        </button>
        <button onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg">
          Đóng
        </button>
      </div>
    </div>
  );
};

export default WebcamCapture;
