import { useState } from "react";
import { DimensionPanel } from "../panels/DimensionPanel";
import { LibraryPanel } from "../panels/LibraryPanel";
import type { Project } from "../../types/project";

interface SidebarProps {
  project: Project;
}

type Tab = "dimensions" | "library";

export function Sidebar({ project }: SidebarProps) {
  const [tab, setTab] = useState<Tab>("dimensions");

  return (
    <aside className="sidebar">
      <div className="sidebar__tabs">
        <button
          className={tab === "dimensions" ? "sidebar__tab sidebar__tab--active" : "sidebar__tab"}
          onClick={() => setTab("dimensions")}
        >
          Dimensions
        </button>
        <button
          className={tab === "library" ? "sidebar__tab sidebar__tab--active" : "sidebar__tab"}
          onClick={() => setTab("library")}
        >
          Library
        </button>
      </div>
      <div className="sidebar__content">
        {tab === "dimensions" ? (
          <DimensionPanel project={project} />
        ) : (
          <LibraryPanel />
        )}
      </div>
    </aside>
  );
}
