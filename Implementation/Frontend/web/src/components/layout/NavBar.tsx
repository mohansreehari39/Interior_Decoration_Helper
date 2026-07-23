import { useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../types/project";

interface NavBarProps {
  project?: Project | null;
  onUploadFloorPlan?: (file: File) => void;
}

export function NavBar({ project, onUploadFloorPlan }: NavBarProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        Interior Decoration Helper
      </Link>
      {project && <span className="navbar__project">{project.name}</span>}

      {project && onUploadFloorPlan && (
        <div className="navbar__floorplan">
          {project.floorPlanImageDataUrl && (
            <button
              className="navbar__thumb"
              onClick={() => setPreviewOpen((open) => !open)}
              aria-label="Toggle floor plan preview"
            >
              <img src={project.floorPlanImageDataUrl} alt="Uploaded floor plan" />
            </button>
          )}

          <label className="navbar__upload">
            {project.floorPlanFileName
              ? `Floor plan: ${project.floorPlanFileName}`
              : "Upload floor plan"}
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadFloorPlan(file);
                e.target.value = "";
              }}
            />
          </label>

          {previewOpen && project.floorPlanImageDataUrl && (
            <div className="navbar__preview">
              <img src={project.floorPlanImageDataUrl} alt="Uploaded floor plan preview" />
            </div>
          )}
        </div>
      )}
    </header>
  );
}
