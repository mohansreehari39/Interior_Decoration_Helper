import { useCallback, useRef, useState } from "react";

/**
 * Screenshot + video capture for the 3D viewport canvas. Both work directly
 * against the WebGL canvas element (Canvas must be created with
 * `gl={{ preserveDrawingBuffer: true }}` so a frame is still readable after
 * the render loop clears it).
 */
export function useCanvasCapture(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const takeScreenshot = useCallback(
    (fileName = "interior-walkthrough") => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${fileName}.png`;
        link.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    },
    [canvasRef],
  );

  const startRecording = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRecording) return;

    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType });
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunksRef.current.push(event.data);
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
  }, [canvasRef, isRecording]);

  const stopRecording = useCallback(
    (fileName = "interior-walkthrough") => {
      const recorder = mediaRecorderRef.current;
      if (!recorder) return;

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${fileName}.webm`;
        link.click();
        URL.revokeObjectURL(url);
        chunksRef.current = [];
      };

      recorder.stop();
      mediaRecorderRef.current = null;
      setIsRecording(false);
    },
    [],
  );

  return { isRecording, takeScreenshot, startRecording, stopRecording };
}
