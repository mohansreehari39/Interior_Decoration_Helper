import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NavBar } from "../components/layout/NavBar";
import { readFileAsDataUrl, readProjectJsonFile } from "../lib/projectFile";
import { useProjectStore } from "../store/projectStore";

export function HomePage() {
  const navigate = useNavigate();
  const projects = useProjectStore((s) => s.projects);
  const createProject = useProjectStore((s) => s.createProject);
  const deleteProject = useProjectStore((s) => s.deleteProject);
  const setFloorPlan = useProjectStore((s) => s.setFloorPlan);
  const importProject = useProjectStore((s) => s.importProject);

  const [name, setName] = useState("");
  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const projectList = Object.values(projects).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = createProject(name.trim());
    if (floorPlanFile) {
      const imageDataUrl = floorPlanFile.type.startsWith("image/")
        ? await readFileAsDataUrl(floorPlanFile)
        : undefined;
      setFloorPlan(id, floorPlanFile.name, imageDataUrl);
    }
    navigate(`/viewer/${id}`);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const project = await readProjectJsonFile(file);
    importProject(project);
    navigate(`/viewer/${project.id}`);
  };

  return (
    <div className="page">
      <NavBar />
      <main className="home">
        <section className="home__intro">
          <h1>Interior Decoration Helper</h1>
          <p>
            Upload a floor plan, walk through the generated 3D space, and
            record dimensions to hand off to an interior designer.
          </p>
        </section>

        <section className="home__new">
          <h2>New project</h2>
          <form className="new-project-form" onSubmit={handleCreate}>
            <input
              placeholder="Project name (e.g. My Apartment)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label className="file-input">
              {floorPlanFile ? floorPlanFile.name : "Upload floor plan (optional for now)"}
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setFloorPlanFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <p className="home__note">
              Floor-plan parsing isn't wired up yet — for now every new
              project opens a placeholder room so the walkthrough, capture,
              and dimension tools can be used right away.
            </p>
            <button type="submit" disabled={!name.trim()}>
              Create project
            </button>
          </form>
        </section>

        <section className="home__list">
          <div className="home__list-header">
            <h2>Your projects</h2>
            <button
              className="link-btn"
              onClick={() => importInputRef.current?.click()}
            >
              Import project (.json)
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={handleImport}
            />
          </div>

          {projectList.length === 0 && (
            <p className="home__note">No projects yet.</p>
          )}

          <ul className="project-list">
            {projectList.map((project) => (
              <li key={project.id} className="project-list__item">
                <button
                  className="project-list__open"
                  onClick={() => navigate(`/viewer/${project.id}`)}
                >
                  <strong>{project.name}</strong>
                  <span>
                    {project.dimensionItems.length} dimension item(s) ·
                    updated {new Date(project.updatedAt).toLocaleString()}
                  </span>
                </button>
                <button
                  className="project-list__delete"
                  onClick={() => deleteProject(project.id)}
                  aria-label={`Delete ${project.name}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
