import { useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { NavBar } from "../components/layout/NavBar";
import { Sidebar } from "../components/layout/Sidebar";
import { Toolbar } from "../components/layout/Toolbar";
import { SceneCanvas, type CameraMode } from "../components/viewer/SceneCanvas";
import { useCanvasCapture } from "../hooks/useCanvasCapture";
import { downloadProjectJson } from "../lib/projectFile";
import { useProjectStore } from "../store/projectStore";

export function ViewerPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = useProjectStore((s) =>
    projectId ? s.projects[projectId] : undefined,
  );
  const setFloorPlanFileName = useProjectStore((s) => s.setFloorPlanFileName);

  const [mode, setMode] = useState<CameraMode>("walk");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isRecording, takeScreenshot, startRecording, stopRecording } =
    useCanvasCapture(canvasRef);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const fileBaseName = project.name.replace(/\s+/g, "-").toLowerCase();

  return (
    <div className="page page--viewer">
      <NavBar
        project={project}
        onUploadFloorPlan={(file) =>
          setFloorPlanFileName(project.id, file.name)
        }
      />
      <div className="viewer">
        <Sidebar project={project} />
        <div className="viewer__stage">
          <SceneCanvas mode={mode} canvasRef={canvasRef} />
          <Toolbar
            mode={mode}
            onModeChange={setMode}
            isRecording={isRecording}
            onScreenshot={() => takeScreenshot(fileBaseName)}
            onToggleRecording={() =>
              isRecording ? stopRecording(fileBaseName) : startRecording()
            }
            onExportProject={() => downloadProjectJson(project)}
          />
          {mode === "walk" && (
            <div className="viewer__hint">
              Click to look around · WASD / arrow keys to move
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
