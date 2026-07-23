import type { CameraMode } from "../viewer/SceneCanvas";

interface ToolbarProps {
  mode: CameraMode;
  onModeChange: (mode: CameraMode) => void;
  isRecording: boolean;
  onScreenshot: () => void;
  onToggleRecording: () => void;
  onExportProject: () => void;
}

export function Toolbar({
  mode,
  onModeChange,
  isRecording,
  onScreenshot,
  onToggleRecording,
  onExportProject,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar__group">
        <button
          className={mode === "walk" ? "toolbar__btn toolbar__btn--active" : "toolbar__btn"}
          onClick={() => onModeChange("walk")}
        >
          Walk
        </button>
        <button
          className={mode === "orbit" ? "toolbar__btn toolbar__btn--active" : "toolbar__btn"}
          onClick={() => onModeChange("orbit")}
        >
          Orbit
        </button>
      </div>

      <div className="toolbar__group">
        <button className="toolbar__btn" onClick={onScreenshot}>
          📷 Screenshot
        </button>
        <button
          className={isRecording ? "toolbar__btn toolbar__btn--recording" : "toolbar__btn"}
          onClick={onToggleRecording}
        >
          {isRecording ? "⏹ Stop recording" : "⏺ Record walkthrough"}
        </button>
      </div>

      <div className="toolbar__group">
        <button className="toolbar__btn" onClick={onExportProject}>
          ⬇ Export project (.json)
        </button>
      </div>
    </div>
  );
}
